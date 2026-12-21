/* Loads the finished courses from events/<slug>/curriculum/ into memory.
   A course is served when curriculum_status.csv marks it "done". Shapes returned to clients
   match the frontend's types (src/lib/mock/types.ts on the frontend branch) where one exists. */

import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

/** Same shape as the frontend's Question, plus where it came from. `topic` is an objective id of the event. */
export interface Question {
  id: string;
  topic: string;
  event: string;
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
  unit: string;
  level: number;
  source: { file: string; heading: string } | null;
}

export interface Card {
  id: string;
  front: string;
  back: string;
  type: string; // fact | term | calc | abbreviation | wordpart
  topic: string;
  unit: string;
  level: number;
}

export interface Topic { id: string; name: string; weight: number }
export interface Unit { id: string; title: string; level: number; topics: string[]; lessons: string[] }
export interface Mock { id: string; title: string; minutes: number; questionIds: string[] }

export interface PlanDay {
  week: number;
  day: number;
  kind: "lesson" | "review" | "weak-area-review" | "mock-test";
  minutes: number;
  unit: string | null;
  cardIds: string[];
  questionIds: string[];
  mock: string | null;
  note: string | null;
}

export interface Course {
  slug: string;
  name: string;
  topics: Topic[];
  units: Unit[];
  mocks: Mock[];
  plan: PlanDay[];
  questions: Map<string, Question>;
  cards: Map<string, Card>;
  openFlags: number;
  dir: string;
}

const readJson = (p: string) => JSON.parse(readFileSync(p, "utf8"));

/** Slugs marked done in curriculum_status.csv (first column event, second column state). */
function doneSlugs(root: string): string[] {
  const rows = readFileSync(join(root, "curriculum_status.csv"), "utf8").trim().split("\n").slice(1);
  return rows.map((r) => r.split(",")).filter((c) => c[1] === "done").map((c) => c[0]);
}

function loadCourse(root: string, slug: string, name: string): Course {
  const dir = join(root, "events", slug, "curriculum");
  const objectives = readJson(join(dir, "objectives.json")).objectives as { id: string; title: string; weight_percent: number }[];
  const rawUnits = readJson(join(dir, "units.json")) as { id: string; title: string; level: number; objective_ids: string[]; lesson?: string; lessons?: string[] }[];
  const units: Unit[] = rawUnits.map((u) => ({
    id: u.id,
    title: u.title,
    level: u.level,
    topics: u.objective_ids,
    // Lessons are file paths ("lessons/u1.md"), or in the older layout bare ids ("lesson-word-parts").
    lessons: (u.lessons ?? (u.lesson ? [u.lesson] : [])).map((l) => (l.endsWith(".md") ? l : `lessons/${l}.md`)),
  }));
  const topicOfUnit = new Map(units.map((u) => [u.id, u.topics[0] ?? ""]));

  const questions = new Map<string, Question>();
  const addQuestion = (q: any) =>
    questions.set(q.id, {
      id: q.id,
      topic: q.objective_id ?? topicOfUnit.get(q.unit_id) ?? "",
      event: slug,
      q: q.stem,
      options: q.choices,
      answer: q.correct_index,
      why: q.explanation,
      unit: q.unit_id,
      level: q.level,
      source: q.source ?? null,
    });
  readJson(join(dir, "questions.json")).forEach(addQuestion);

  const cards = new Map<string, Card>();
  for (const c of readJson(join(dir, "flashcards.json"))) {
    cards.set(c.id, {
      id: c.id,
      front: c.front,
      back: c.back,
      type: c.type,
      topic: c.objective_id ?? topicOfUnit.get(c.unit_id) ?? "",
      unit: c.unit_id,
      level: c.level,
    });
  }

  // mock_tests.json is a list of tests, or in the older layout { questions, tests } with the mocks' own questions.
  const rawMocks = readJson(join(dir, "mock_tests.json"));
  const testList = (Array.isArray(rawMocks) ? rawMocks : rawMocks.tests) as { id: string; title: string; time_limit_minutes?: number; question_ids: string[] }[];
  if (!Array.isArray(rawMocks)) rawMocks.questions.forEach(addQuestion);
  const mocks: Mock[] = testList.map((m) => ({
    id: m.id,
    title: m.title,
    minutes: m.time_limit_minutes ?? DEFAULT_MOCK_MINUTES,
    questionIds: m.question_ids,
  }));

  const rawPlan = readJson(join(dir, "plan.json"));
  const plan: PlanDay[] = [];
  let unitNow: string | null = null;
  for (const w of rawPlan.weeks) {
    for (const d of w.days) {
      if (!d.kind) {
        plan.push(olderPlanDay(w.week, d, units, cards, questions, unitNow));
        unitNow = plan[plan.length - 1].unit ?? unitNow;
        continue;
      }
      plan.push({
        week: w.week,
        day: d.day,
        kind: d.kind,
        minutes: d.minutes,
        unit: d.unit_id ?? null,
        cardIds: d.new_card_ids ?? [],
        questionIds: d.quiz_question_ids ?? [],
        mock: d.mock_id ?? null,
        note: d.note ?? null,
      });
    }
  }

  // The older layout lists its mock tests on the plan without scheduling them: they go in a final week.
  if (rawPlan.mock_test_ids && !plan.some((d) => d.kind === "mock-test")) {
    const week = Math.max(...plan.map((d) => d.week)) + 1;
    (rawPlan.mock_test_ids as string[]).forEach((id, i) => {
      const m = mocks.find((x) => x.id === id);
      if (m) plan.push({ week, day: i + 1, kind: "mock-test", minutes: m.minutes, unit: null, cardIds: [], questionIds: [], mock: id, note: null });
    });
  }

  const flags = readJson(join(dir, "review_flags.json")) as { status?: string }[];
  const openFlags = flags.filter((f) => f.status === "open").length;

  return {
    slug,
    name,
    topics: objectives.map((o) => ({ id: o.id, name: o.title, weight: o.weight_percent })),
    units,
    mocks,
    plan,
    questions,
    cards,
    openFlags,
    dir,
  };
}

/** Mock tests that don't state a time limit get this many minutes. */
const DEFAULT_MOCK_MINUTES = 60;

/** A day from the older plan layout ({ review, lesson_ids, new_flashcard_ids, quiz }), which has no kind or unit. */
function olderPlanDay(week: number, d: any, units: Unit[], cards: Map<string, Card>, questions: Map<string, Question>, unitNow: string | null): PlanDay {
  const cardIds: string[] = d.new_flashcard_ids ?? [];
  const questionIds: string[] = d.quiz ?? [];
  if (d.review) return { week, day: d.day, kind: "review", minutes: d.minutes, unit: null, cardIds: [], questionIds, mock: null, note: null };
  const lessonPath = d.lesson_ids?.[0] ? `lessons/${d.lesson_ids[0]}.md` : null;
  const unit =
    units.find((u) => lessonPath && u.lessons.includes(lessonPath))?.id ??
    cards.get(cardIds[0])?.unit ??
    questions.get(questionIds[0])?.unit ??
    unitNow;
  return { week, day: d.day, kind: "lesson", minutes: d.minutes, unit, cardIds, questionIds, mock: null, note: null };
}

/** Loads every done course under the library root (the folder holding events/ and curriculum_status.csv). */
export function loadLibrary(root: string): Map<string, Course> {
  const names = new Map<string, string>(
    (readJson(join(root, "events.json")) as { slug: string; event_name: string }[]).map((e) => [e.slug, e.event_name]),
  );
  const out = new Map<string, Course>();
  for (const slug of doneSlugs(root)) {
    if (!existsSync(join(root, "events", slug, "curriculum"))) continue;
    out.set(slug, loadCourse(root, slug, names.get(slug) ?? slug));
  }
  return out;
}

/** One line per course, as GET /events returns it. */
export const eventSummary = (c: Course) => ({ slug: c.slug, name: c.name, units: c.units.length, cards: c.cards.size, questions: c.questions.size, mocks: c.mocks.length });

/** The course outline, as GET /events/:slug returns it. */
export const eventInfo = (c: Course) => ({
  slug: c.slug,
  name: c.name,
  topics: c.topics,
  units: c.units.map(({ id, title, level, topics }) => ({ id, title, level, topics })),
  mocks: c.mocks.map((m) => ({ id: m.id, title: m.title, minutes: m.minutes, questions: m.questionIds.length })),
  counts: { cards: c.cards.size, questions: c.questions.size, days: c.plan.length },
  openFlags: c.openFlags,
});

/** The unit's lesson Markdown, lessons joined in order. Paths in units.json are relative to curriculum/. */
export function lessonMarkdown(course: Course, unit: Unit): string {
  return unit.lessons
    .map((rel) => join(course.dir, rel))
    .filter((p) => dirname(p).startsWith(course.dir) && existsSync(p))
    .map((p) => readFileSync(p, "utf8"))
    .join("\n\n");
}
