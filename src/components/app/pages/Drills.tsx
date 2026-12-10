"use client";

import { useEffect, useState } from "react";
import { AppShell } from "../AppShell";
import { BTN, CARD, Choice, ScoreBar } from "@/components/ui";
import type { HosaEvent } from "@/lib/hosa-config";
import { PASS_SHARE } from "@/lib/hosa-config";
import { questionsFor, shuffle } from "@/lib/mock/questions";
import { TOPICS, type Question } from "@/lib/mock/types";
import { bests, saveAttempt } from "@/lib/progress";
import { Loading, PRACTICE_NOTE, pct, useEvent } from "./studyShared";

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
  if (!event) return <AppShell title="Topic drills"><Loading /></AppShell>;
  return <DrillsFor key={event.slug} event={event} />;
}

function DrillsFor({ event }: { event: HosaEvent }) {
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
          <p className="display num text-[56px] leading-none">{pct(right, qs.length)}%</p>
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

  return (
    <AppShell title="Topic drills" intro="Ten questions on one topic, with the reason after each answer. Misses are saved so you can come back to them.">
      <ul className="divide-y divide-line border-y border-line">
        {TOPICS.map((t) => {
          const pool = questionsFor(t.id, event.slug);
          const b = best.get(t.name);
          return (
            <li key={t.id}>
              <button
                type="button"
                disabled={pool.length === 0}
                onClick={() => start(t.name, shuffle(pool).slice(0, 10))}
                className="grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-1 py-4 text-left hover:bg-surface disabled:opacity-50 md:grid-cols-[1fr_90px_190px] md:px-3"
              >
                <span>
                  <span className="block text-[16px] font-medium">{t.name}</span>
                  <span className="num block text-[13.5px] text-muted">{pool.length} questions</span>
                </span>
                <span className="num text-right text-[15px] font-medium md:text-left">{b ? `${pct(b.got, b.of)}%` : <span className="font-normal text-muted">Not tried</span>}</span>
                <span className="col-span-2 md:col-span-1">{b ? <ScoreBar share={b.got / b.of} /> : <span className="block h-1.5 rounded-full bg-line" aria-hidden />}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <section className="mt-12" aria-labelledby="missed-h">
        <h2 id="missed-h" className="display text-[24px]">
          Review missed questions
        </h2>
        {mine.length === 0 ? (
          <p className="mt-3 max-w-[56ch] text-[15px] text-ink/75">Nothing missed yet. Run a drill above and the tricky ones collect here.</p>
        ) : (
          <>
            <p className="num mt-3 text-[15px] text-ink/80">{mine.length} saved. Answer one correctly and it leaves the list.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={BTN.primary} onClick={() => start("Missed questions", shuffle(mine), true)}>
                Review now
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
            <ul className="mt-4 divide-y divide-line border-y border-line text-[14.5px]">
              {mine.slice(-8).reverse().map((q) => (
                <li key={q.id} className="py-2.5">
                  {q.q}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
      <p className="mt-8 text-[13.5px] text-muted">{PRACTICE_NOTE}</p>
    </AppShell>
  );
}
