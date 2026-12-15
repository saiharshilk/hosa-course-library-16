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
    lessons: u.lessons ?? (u.lesson ? [u.lesson] : []),
  }));
  const topicOfUnit = new Map(units.map((u) => [u.id, u.topics[0] ?? ""]));

  const questions = new Map<string, Question>();
  for (const q of readJson(join(dir, "questions.json"))) {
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
  }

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

  const mocks: Mock[] = (readJson(join(dir, "mock_tests.json")) as { id: string; title: string; time_limit_minutes: number; question_ids: string[] }[]).map((m) => ({
    id: m.id,
    title: m.title,
    minutes: m.time_limit_minutes,
    questionIds: m.question_ids,
  }));

  const plan: PlanDay[] = [];
  for (const w of readJson(join(dir, "plan.json")).weeks) {
    for (const d of w.days) {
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
