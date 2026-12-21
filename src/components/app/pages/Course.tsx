"use client";

import { useEffect, useState } from "react";
import { AppShell } from "../AppShell";
import { BTN, CARD, Choice } from "@/components/ui";
import type { HosaEvent } from "@/lib/hosa-config";
import { api, MODE, useCourse, useCourseProgress, type Card, type CourseDay, type CourseProgress, type DayKind } from "@/lib/api";
import type { Question } from "@/lib/practice";
import { saveAttempt } from "@/lib/progress";
import { Loading, PRACTICE_NOTE, useEvent } from "./studyShared";
import { FormPanel } from "../parts";
import { FullTest, Result } from "./Test";

/* The event's 12-week course from the course API: a lesson, card review, weak-area review or mock test each day. */

const KIND: Record<DayKind, string> = { lesson: "Lesson", review: "Card review", "weak-area-review": "Weak areas", "mock-test": "Mock test" };
const SHORT: Record<DayKind, string> = { lesson: "Lesson", review: "Review", "weak-area-review": "Weak", "mock-test": "Mock" };

export function Course() {
  const { event } = useEvent();
  const { status, progress, reload } = useCourseProgress(event?.slug ?? "");
  if (!event || status === "loading") return <AppShell title="Course" room="library"><Loading /></AppShell>;
  if (!progress) {
    return (
      <AppShell title="Course" room="library" intro="A day-by-day plan of lessons, flashcards, quizzes and mock tests.">
        <p className="max-w-[62ch] text-[15px] text-ink/80">
          {MODE === "server" ? (
            <>
              There is no course for {event.name} yet, or the course server isn&apos;t running. Start it with <code className="num">npm start</code> in the backend folder, then reload.
            </>
          ) : (
            <>There is no course for {event.name} yet.</>
          )}
        </p>
      </AppShell>
    );
  }
  return <CourseFor key={event.slug} event={event} progress={progress} reload={reload} />;
}

function CourseFor({ event, progress, reload }: { event: HosaEvent; progress: CourseProgress; reload: () => void }) {
  const [open, setOpen] = useState<{ week: number; day: number } | null>(null);
  const { info } = useCourse(event.slug);
  const { next, finished, total, days } = progress;
  const unitTitle = (id: string | null) => info?.units.find((u) => u.id === id)?.title;

  if (open) {
    return (
      <DayRun
        event={event}
        at={open}
        firstOfUnit={firstOfUnit(days, open)}
        preloaded={next && next.week === open.week && next.day === open.day ? next : null}
        onLeave={(done) => {
          setOpen(null);
          if (done) reload();
        }}
      />
    );
  }

  const weeks = [...new Set(days.map((d) => d.week))];
  return (
    <AppShell
      room="library"
      title="Course"
      intro={`${event.name} in ${weeks.length} weeks: a short lesson most days, flashcards that come back when they are due, and three timed mock tests at the end.`}
      figures={[
        { label: "Days done", value: finished, unit: `of ${total}` },
        { label: "Week", value: next?.week ?? weeks.length },
        { label: "Today", value: next ? KIND[next.kind] : "Finished", accent: "sun" },
        { label: "Minutes", value: next?.minutes ?? 0 },
      ]}
      actions={
        next && (
          <button type="button" className={BTN.sun} onClick={() => setOpen({ week: next.week, day: next.day })}>
            Start week {next.week}, day {next.day}
          </button>
        )
      }
    >
      <FormPanel tab="Your plan" code={`${finished} of ${total} days`} bodyClass="overflow-hidden">
        <ol className="divide-y divide-line">
          {weeks.map((w) => (
            <li key={w} className="grid items-center gap-2 px-4 py-3 sm:grid-cols-[72px_1fr] sm:gap-3 md:px-5">
              <span className="text-[14px] text-muted">Week {w}</span>
              <div className="grid grid-cols-5 gap-1.5">
                {days.filter((d) => d.week === w).map((d) => {
                  const isNext = next?.week === d.week && next?.day === d.day;
                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setOpen({ week: d.week, day: d.day })}
                      title={unitTitle(d.unit)}
                      aria-label={`Week ${d.week}, day ${d.day}: ${unitTitle(d.unit) ?? KIND[d.kind]}${d.done ? ", done" : ""}`}
                      className={`rounded-[6px] border px-2 py-1.5 text-left text-[12.5px] leading-tight transition-colors ${
                        d.done ? "border-teal/40 bg-mint text-teal-deep" : isNext ? "border-ink bg-surface font-semibold" : "border-line bg-surface text-ink/75 hover:border-ink/40"
                      }`}
                    >
                      <span className="num block text-muted">Day {d.day}</span>
                      <span className="block truncate sm:hidden">{SHORT[d.kind]}</span>
                      <span className="hidden truncate sm:block">{(d.kind === "lesson" && unitTitle(d.unit)) || KIND[d.kind]}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      </FormPanel>
      <p className="mt-6 text-[13.5px] text-muted">{PRACTICE_NOTE} Some items are still flagged for review.</p>
    </AppShell>
  );
}

type Step = "read" | "cards" | "quiz" | "finish";

/** For a lesson day that isn't its unit's first, the unit's first lesson day; else null. */
function firstOfUnit(days: CourseProgress["days"], at: { week: number; day: number }) {
  const me = days.find((d) => d.week === at.week && d.day === at.day);
  if (!me || me.kind !== "lesson") return null;
  const first = days.find((d) => d.kind === "lesson" && d.unit === me.unit)!;
  return first === me ? null : { week: first.week, day: first.day };
}

function DayRun({ event, at, firstOfUnit, preloaded, onLeave }: { event: HosaEvent; at: { week: number; day: number }; firstOfUnit: { week: number; day: number } | null; preloaded: CourseDay | null; onLeave: (done: boolean) => void }) {
  const [day, setDay] = useState<CourseDay | null>(preloaded);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (preloaded) return;
    api.day(event.slug, at.week, at.day).then(setDay, () => setFailed(true));
  }, [event.slug, at.week, at.day, preloaded]);

  const title = `Week ${at.week}, day ${at.day}`;
  const back = (
    <button type="button" className={BTN.soft} onClick={() => onLeave(false)}>
      Back to the plan
    </button>
  );
  if (failed) return <AppShell title={title} actions={back}><p className="text-[15px]">This day couldn&apos;t be loaded. Check your connection and try again.</p></AppShell>;
  if (!day) return <AppShell title={title}><Loading /></AppShell>;

  const finish = async () => {
    await api.finishDay(event.slug, day.week, day.day).catch(() => {});
    onLeave(true);
  };

  if (day.kind === "mock-test") return <MockDay event={event} day={day} onFinish={finish} onLeave={() => onLeave(false)} />;
  return (
    <AppShell title={`${title}: ${day.unit?.title ?? KIND[day.kind]}`} intro={`${KIND[day.kind]}, about ${day.minutes} minutes`} actions={back}>
      {day.kind === "lesson" && <LessonDay event={event} day={day} firstOfUnit={firstOfUnit} onFinish={finish} />}
      {day.kind === "review" && (
        <>
          {day.early && (day.cards ?? []).length > 0 && (
            <p className="mb-6 max-w-[62ch] text-[15px] text-ink/80">You&apos;re ahead of the calendar, so nothing is due yet. These are the cards you&apos;ve learned so far, the soonest due first.</p>
          )}
          <ReviewDay event={event} cards={day.cards ?? []} onFinish={finish} />
        </>
      )}
      {day.kind === "weak-area-review" && (
        <>
          <p className="mb-6 max-w-[62ch] text-[15px] text-ink/80">
            {day.missed ? `${day.missed} questions you missed before, then more from the units you have studied.` : "No missed questions yet, so these come from the units you have studied."}
          </p>
          <Quiz event={event} qs={day.questions ?? []} doneLabel="Finish the day" onDone={finish} />
        </>
      )}
    </AppShell>
  );
}

function LessonDay({ event, day, firstOfUnit, onFinish }: { event: HosaEvent; day: CourseDay; firstOfUnit: { week: number; day: number } | null; onFinish: () => void }) {
  const [step, setStep] = useState<Step>("read");
  const [reread, setReread] = useState(false);
  const cards = day.cards ?? [];
  const quiz = day.quiz ?? [];
  const steps: { id: Step; name: string }[] = [
    { id: "read", name: firstOfUnit ? "Recap" : "Read" },
    { id: "cards", name: `${cards.length} new cards` },
    ...(quiz.length ? [{ id: "quiz" as const, name: `Quiz of ${quiz.length}` }] : []),
  ];
  return (
    <>
      <ol className="mb-8 flex flex-wrap gap-2 text-[14px]" aria-label="Steps">
        {steps.map((s, i) => (
          <li key={s.id} className={`rounded-[6px] border px-3 py-1.5 ${s.id === step ? "border-ink font-semibold" : "border-line text-muted"}`}>
            <span className="num mr-1.5">{i + 1}</span>
            {s.name}
          </li>
        ))}
      </ol>
      {step === "read" && firstOfUnit && (
        <>
          <p className="max-w-[62ch] text-[16px] text-ink/85">
            You started this unit on week {firstOfUnit.week}, day {firstOfUnit.day}. Today adds {cards.length} new cards{quiz.length ? ` and a quiz of ${quiz.length}` : ""} on the same lesson.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className={BTN.primary} onClick={() => setStep("cards")}>
              Go to today&apos;s cards
            </button>
            <button type="button" className={BTN.secondary} onClick={() => setReread(!reread)} aria-expanded={reread}>
              {reread ? "Hide the lesson" : "Read the lesson again"}
            </button>
          </div>
          {reread && (
            <div className="mt-8">
              <Markdown text={day.lesson ?? ""} />
            </div>
          )}
        </>
      )}
      {step === "read" && !firstOfUnit && (
        <>
          <Markdown text={day.lesson ?? ""} />
          <button type="button" className={`${BTN.primary} mt-8`} onClick={() => setStep("cards")}>
            I&apos;ve read it
          </button>
        </>
      )}
      {step === "cards" && (quiz.length ? <CardRun cards={cards} doneLabel="On to the quiz" onDone={() => setStep("quiz")} /> : <CardRun cards={cards} doneLabel="Finish the day" onDone={onFinish} />)}
      {step === "quiz" && <Quiz event={event} qs={quiz} doneLabel="Finish the day" onDone={onFinish} />}
    </>
  );
}

/** New cards: flip each one. They come back for review from tomorrow. */
function CardRun({ cards, doneLabel, onDone }: { cards: Card[]; doneLabel: string; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  if (i >= cards.length) {
    return (
      <div>
        <p className="text-[15px] text-ink/80">These cards come back for review from tomorrow.</p>
        <button type="button" className={`${BTN.primary} mt-4`} onClick={onDone}>
          {doneLabel}
        </button>
      </div>
    );
  }
  const c = cards[i];
  return (
    <div className="max-w-[720px]">
      <CardFace card={c} shown={shown} onShow={() => setShown(true)} n={i + 1} of={cards.length} />
      {shown && (
        <button
          type="button"
          className={`${BTN.primary} mt-4`}
          onClick={() => {
            setShown(false);
            setI(i + 1);
          }}
          autoFocus
        >
          Next card
        </button>
      )}
    </div>
  );
}

export function CardFace({ card, shown, onShow, n, of }: { card: Card; shown: boolean; onShow: () => void; n: number; of: number }) {
  return (
    <div className={`${CARD} p-5 md:p-6`}>
      <p className="num text-[13px] text-muted">
        Card {n} of {of}
      </p>
      <p className="mt-2 text-[19px] font-medium leading-snug">{card.front}</p>
      {shown ? (
        <p className="mt-4 rounded-[6px] bg-mint px-4 py-3 text-[16px] leading-relaxed">{card.back}</p>
      ) : (
        <button type="button" className={`${BTN.secondary} mt-4`} onClick={onShow} autoFocus>
          Show the answer
        </button>
      )}
    </div>
  );
}

/** Due cards: grade each one so it comes back at the right time. */
function ReviewDay({ event, cards, onFinish }: { event: HosaEvent; cards: Card[]; onFinish: () => void }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  if (i >= cards.length) {
    return (
      <div>
        <p className="text-[15px] text-ink/80">{cards.length ? `All ${cards.length} due cards reviewed.` : "You haven't learned any cards yet. Finish a lesson day first, and its cards come back here."}</p>
        <button type="button" className={`${BTN.primary} mt-4`} onClick={onFinish}>
          Finish the day
        </button>
      </div>
    );
  }
  const grade = (g: "again" | "good" | "easy") => {
    api.review(event.slug, cards[i].id, g).catch(() => {});
    setShown(false);
    setI(i + 1);
  };
  return (
    <div className="max-w-[720px]">
      <CardFace card={cards[i]} shown={shown} onShow={() => setShown(true)} n={i + 1} of={cards.length} />
      {shown && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[14px] text-muted">How did you do?</span>
          <button type="button" className={BTN.secondary} onClick={() => grade("again")}>Missed it</button>
          <button type="button" className={BTN.primary} onClick={() => grade("good")} autoFocus>Got it</button>
          <button type="button" className={BTN.secondary} onClick={() => grade("easy")}>Easy</button>
        </div>
      )}
    </div>
  );
}

function Quiz({ event, qs, doneLabel, onDone }: { event: HosaEvent; qs: Question[]; doneLabel: string; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  if (i >= qs.length) {
    return (
      <div>
        {qs.length > 0 && <Result label="Quiz" got={right} of={qs.length} />}
        <button type="button" className={`${BTN.primary} mt-6`} onClick={onDone}>
          {doneLabel}
        </button>
      </div>
    );
  }
  const q = qs[i];
  return (
    <div className={`${CARD} max-w-[720px] p-5 md:p-6`}>
      <p className="num mb-3 text-[13px] text-muted">
        Question {i + 1} of {qs.length}
      </p>
      <Choice
        key={q.id}
        q={q.q}
        options={q.options}
        answer={q.answer}
        why={q.why}
        onDone={(ok) => {
          api.answers(event.slug, [{ id: q.id, correct: ok }]);
          setRight(right + (ok ? 1 : 0));
          setI(i + 1);
        }}
      />
    </div>
  );
}

function MockDay({ event, day, onFinish, onLeave }: { event: HosaEvent; day: CourseDay; onFinish: () => void; onLeave: () => void }) {
  const [answers, setAnswers] = useState<(number | null)[] | null>(null);
  const qs = day.questions ?? [];
  const mock = day.mock!;
  if (!answers) {
    return (
      <FullTest
        qs={qs}
        min={mock.minutes}
        onLeave={onLeave}
        onSubmit={(a) => {
          const got = qs.reduce((n, q, i) => n + (a[i] === q.answer ? 1 : 0), 0);
          api.answers(event.slug, qs.map((q, i) => ({ id: q.id, correct: a[i] === q.answer })));
          saveAttempt({ kind: "test", event: event.slug, label: mock.title, got, of: qs.length });
          setAnswers(a);
        }}
      />
    );
  }
  const got = qs.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  return (
    <AppShell title={mock.title} intro={`Week ${day.week}, day ${day.day}`}>
      <Result label={mock.title} got={got} of={qs.length} />
      <p className="mt-4 max-w-[62ch] text-[15px] text-ink/80">Questions you missed are saved for the weak-area days that follow.</p>
      <button type="button" className={`${BTN.primary} mt-6`} onClick={onFinish}>
        Finish the day
      </button>
    </AppShell>
  );
}

/** The lessons use headings, bullet and numbered lists, and **bold**. Nothing else is rendered specially. */
function Markdown({ text }: { text: string }) {
  const inline = (s: string) => s.split(/(\*\*[^*]+\*\*)/).map((part, i) => (part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part));
  const blocks: React.ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? "ol" : "ul";
    blocks.push(
      <Tag key={blocks.length} className={`my-3 grid gap-1.5 pl-5 ${list.ordered ? "list-decimal" : "list-disc"} marker:text-muted`}>
        {list.items.map((it, i) => <li key={i}>{inline(it)}</li>)}
      </Tag>,
    );
    list = null;
  };
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    const bullet = /^[-*] (.*)/.exec(line);
    const num = /^\d+\. (.*)/.exec(line);
    if (bullet || num) {
      const ordered = !!num;
      if (list && list.ordered !== ordered) flush();
      list ??= { ordered, items: [] };
      list.items.push((bullet ?? num)![1]);
      continue;
    }
    flush();
    if (!line) continue;
    const h = /^(#{1,3}) (.*)/.exec(line);
    if (h) {
      const size = h[1].length === 1 ? "text-[28px] mt-2" : "text-[21px] mt-8";
      blocks.push(<h2 key={blocks.length} className={`display leading-tight ${size}`}>{inline(h[2])}</h2>);
    } else {
      blocks.push(<p key={blocks.length} className="my-3">{inline(line)}</p>);
    }
  }
  flush();
  return <article className="max-w-[70ch] text-[16px] leading-[1.6] text-ink/90">{blocks}</article>;
}
