"use client";

import { useEffect, useState } from "react";
import { AppShell } from "../AppShell";
import { BTN, CARD, Choice, ScoreBar } from "@/components/ui";
import type { HosaEvent } from "@/lib/hosa-config";
import { PASS_SHARE } from "@/lib/hosa-config";
import { shuffle, type Question } from "@/lib/practice";
import { bests, loadAttempts, saveAttempt } from "@/lib/progress";
import { Loading, PRACTICE_NOTE, pct, useEvent } from "./studyShared";
import { FormPanel, Meter, SectionLabel, ago } from "../parts";
import { Odometer } from "../Odometer";
import { api, useCourse } from "@/lib/api";

const KEY = "hosa.missed";

function loadMissed(): Question[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
const storeMissed = (m: Question[]) => localStorage.setItem(KEY, JSON.stringify(m.slice(-100)));

type Run = { name: string; qs: Question[]; i: number; right: number; review: boolean };

export function Drills() {
  const { event } = useEvent();
  const course = useCourse(event?.slug ?? "");
  if (!event || course.status === "loading") return <AppShell title="Topic drills" room="ward"><Loading /></AppShell>;
  const fromCourse = course.status === "ready";
  if (!fromCourse) {
    return (
      <AppShell title="Topic drills" room="ward">
        <p className="text-[15px] text-ink/80">The question bank for {event.name} couldn&apos;t be loaded. Check your connection and reload the page.</p>
      </AppShell>
    );
  }
  const topics = course.info!.topics;
  const questionsFor = (topic: string) => course.questions.filter((q) => q.topic === topic);
  return <DrillsFor key={event.slug} event={event} TOPICS={topics} questionsFor={questionsFor} fromCourse={fromCourse} />;
}

function DrillsFor({ event, TOPICS, questionsFor, fromCourse }: { event: HosaEvent; TOPICS: { id: string; name: string }[]; questionsFor: (topic: string, slug?: string) => Question[]; fromCourse: boolean }) {
  const [run, setRun] = useState<Run | null>(null);
  const [missed, setMissed] = useState<Question[]>([]);
  const [best, setBest] = useState(() => new Map(bests("drill", event.slug).map((a) => [a.label, a])));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads localStorage after mount
    setMissed(loadMissed());
  }, []);

  const mine = missed.filter((q) => !q.event || q.event === event.slug);

  const record = (q: Question, ok: boolean) => {
    const rest = loadMissed().filter((m) => m.id !== q.id);
    const next = ok ? rest : [...rest, q];
    if (fromCourse) api.answers(event.slug, [{ id: q.id, correct: ok }]);
    storeMissed(next);
    setMissed(next);
  };

  const start = (name: string, qs: Question[], review = false) => setRun({ name, qs, i: 0, right: 0, review });
  const finish = (r: Run, right: number) => {
    if (!r.review) {
      saveAttempt({ kind: "drill", event: event.slug, label: r.name, got: right, of: r.qs.length });
      setBest(new Map(bests("drill", event.slug).map((a) => [a.label, a])));
    }
  };

  if (run) {
    const { qs, i, right, name, review } = run;
    if (i >= qs.length) {
      const share = qs.length ? right / qs.length : 0;
      return (
        <AppShell title={review ? "Missed questions" : name} intro={review ? "Review finished." : "Drill finished."}>
          <p className="display text-[72px] leading-none" style={{ fontWeight: 800 }}>
            <Odometer value={pct(right, qs.length)} suffix="%" />
          </p>
          <ScoreBar share={share} className="mt-4 max-w-sm" />
          <p className="num mt-3 text-[15px] text-ink/80">
            {right} of {qs.length} correct. {share >= PASS_SHARE ? "That clears the 70% mark." : "Run it again while it is fresh."}
            {" "}
            {review ? "Ones you got right are cleared from your missed list." : "Anything you missed is saved for review."}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {!review && (
              <button type="button" className={BTN.primary} onClick={() => start(name, shuffle(questionsFor(TOPICS.find((t) => t.name === name)?.id ?? "", event.slug)).slice(0, 10))}>
                Another round
              </button>
            )}
            <button type="button" className={review ? BTN.primary : BTN.secondary} onClick={() => setRun(null)}>
              Back to topics
            </button>
          </div>
        </AppShell>
      );
    }
    const q = qs[i];
    return (
      <AppShell title={review ? "Missed questions" : name} intro={<span className="num">Question {i + 1} of {qs.length}</span>} actions={<button type="button" className={BTN.soft} onClick={() => setRun(null)}>Stop and go back</button>}>
        <div className={`${CARD} max-w-[720px] p-5 md:p-6`}>
          <Choice
            key={`${q.id}-${i}`}
            q={q.q}
            options={q.options}
            answer={q.answer}
            why={q.why}
            onDone={(ok) => {
              record(q, ok);
              const next = { ...run, i: i + 1, right: right + (ok ? 1 : 0) };
              if (next.i >= qs.length) finish(run, next.right);
              setRun(next);
            }}
          />
        </div>
        <p className="mt-4 text-[13.5px] text-muted">{PRACTICE_NOTE}</p>
      </AppShell>
    );
  }

  const drillsAll = loadAttempts().filter((a) => a.kind === "drill" && a.event === event.slug);
  const drillCount = drillsAll.length;
  const recent = [...drillsAll].sort((a, b) => b.at - a.at).slice(0, 5);
  const bank = TOPICS.reduce((a, t) => a + questionsFor(t.id, event.slug).length, 0);
  const bestAll = [...best.values()].reduce((m, a) => Math.max(m, a.of ? a.got / a.of : 0), -1);
  const weakest = TOPICS.map((t) => ({ t, b: best.get(t.name), n: questionsFor(t.id, event.slug).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => (a.b ? a.b.got / a.b.of : -1) - (b.b ? b.b.got / b.b.of : -1))[0];

  return (
    <AppShell
      room="ward"
      title="Topic drills"
      intro="Ten questions on one topic, with the reason after each answer. Anything you miss is saved so you can come back to it."
      figures={[
        { label: "Topics", value: TOPICS.length },
        { label: "In the bank", value: bank },
        { label: "Saved misses", value: mine.length, accent: mine.length ? "coral" : undefined },
        { label: "Best drill", value: bestAll < 0 ? "None" : `${Math.round(bestAll * 100)}%`, accent: "sun" },
      ]}
      actions={
        weakest && (
          <button type="button" className={BTN.sun} onClick={() => start(weakest.t.name, shuffle(questionsFor(weakest.t.id, event.slug)).slice(0, 10))}>
            Drill {weakest.t.name.toLowerCase()}
          </button>
        )
      }
    >
      <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <FormPanel tab="Topics" code="10 questions a round" bodyClass="overflow-hidden">
          <ul className="divide-y divide-line">
            {TOPICS.map((t, i) => {
              const pool = questionsFor(t.id, event.slug);
              const b = best.get(t.name);
              const v = b ? b.got / b.of : 0;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    disabled={pool.length === 0}
                    onClick={() => start(t.name, shuffle(pool).slice(0, 10))}
                    className="group grid w-full grid-cols-[28px_1fr_auto] items-center gap-x-3 gap-y-2 px-4 py-4 text-left transition-colors hover:bg-paper disabled:opacity-50 sm:grid-cols-[28px_minmax(0,1fr)_150px_48px] md:px-5"
                  >
                    <span className="num text-[13.5px] text-muted">{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block text-[16px] font-medium group-hover:text-field">{t.name}</span>
                      <span className="num block text-[13.5px] text-muted">{pool.length} questions{b ? `, best ${b.got} of ${b.of}` : ""}</span>
                    </span>
                    <Meter share={v} empty={!b} className="max-sm:col-span-2 max-sm:col-start-2 max-sm:row-start-2" />
                    <span className={`num text-right text-[15px] ${b ? (v >= PASS_SHARE ? "font-semibold text-field" : "font-semibold text-coral-r2") : "text-muted"}`}>{b ? `${pct(b.got, b.of)}%` : "New"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </FormPanel>

        <div className="grid content-start gap-12">
        <FormPanel tab="Missed questions" tone="coral" code={mine.length ? `${mine.length} saved` : undefined} id="missed-h">
          {mine.length === 0 ? (
            <p className="p-5 text-[15px] text-ink/75">Nothing missed yet. Run a drill and the tricky ones collect here, ready to review.</p>
          ) : (
            <>
              <p className="border-b border-line px-4 py-3 text-[14.5px] text-ink/80 md:px-5">Answer one correctly and it leaves the list.</p>
              <ul className="divide-y divide-line text-[14.5px]">
                {mine.slice(-6).reverse().map((q) => (
                  <li key={q.id} className="relative px-4 py-2.5 pl-6 md:px-5 md:pl-7">
                    <span className="absolute left-4 top-[17px] h-1.5 w-1.5 rounded-full bg-coral-r2 md:left-5" aria-hidden />
                    {q.q}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-2 border-t border-line bg-paper px-4 py-3 md:px-5">
                <button type="button" className={BTN.primary} onClick={() => start("Missed questions", shuffle(mine), true)}>
                  Review {mine.length} now
                </button>
                <button
                  type="button"
                  className={BTN.quiet}
                  onClick={() => {
                    const keep = loadMissed().filter((q) => q.event && q.event !== event.slug);
                    storeMissed(keep);
                    setMissed(keep);
                  }}
                >
                  Clear the list
                </button>
              </div>
            </>
          )}
        </FormPanel>
        <section aria-labelledby="d-recent">
          <SectionLabel id="d-recent" tone="ink" aside={recent.length ? `${drillCount} in all` : undefined}>
            Recent drills
          </SectionLabel>
          {recent.length === 0 ? (
            <p className="text-[15px] text-ink/75">Your drill scores line up here. Each one is ten questions, so one round takes about five minutes.</p>
          ) : (
            <ul className="divide-y divide-line">
              {recent.map((a, i) => (
                <li key={`${a.at}-${i}`} className="flex items-baseline justify-between gap-3 py-2.5 text-[14.5px]">
                  <span>
                    {a.label}
                    <span className="block text-[12.5px] text-muted">{ago(a.at)}</span>
                  </span>
                  <span className="num">
                    <span className={`font-semibold ${a.got / a.of >= PASS_SHARE ? "text-field" : ""}`}>{pct(a.got, a.of)}%</span>
                    <span className="ml-2 text-[13px] text-muted">
                      {a.got}/{a.of}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
        </div>
      </div>
      <p className="mt-10 text-[13.5px] text-muted">{PRACTICE_NOTE}</p>
    </AppShell>
  );
}
