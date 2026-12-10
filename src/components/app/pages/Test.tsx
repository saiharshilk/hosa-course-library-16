"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "../AppShell";
import { BTN, CARD, Choice, ScoreBar, Timer } from "@/components/ui";
import { PASS_SHARE, type HosaEvent } from "@/lib/hosa-config";
import { QUESTIONS, shuffle } from "@/lib/mock/questions";
import type { Question } from "@/lib/mock/types";
import { saveAttempt } from "@/lib/progress";
import { Loading, PRACTICE_NOTE, pct, useEvent } from "./studyShared";

type Phase =
  | { kind: "setup" }
  | { kind: "quick"; qs: Question[]; i: number; right: number; done: boolean }
  | { kind: "full"; qs: Question[]; min: number }
  | { kind: "results"; label: string; qs: Question[]; answers: (number | null)[] };

export function Test() {
  const { event } = useEvent();
  if (!event) return <AppShell title="Written test"><Loading /></AppShell>;
  return <TestFor key={event.slug} event={event} />;
}

function TestFor({ event }: { event: HosaEvent }) {
  const [phase, setPhase] = useState<Phase>({ kind: "setup" });
  const pool = useMemo(() => QUESTIONS.filter((q) => !q.event || q.event === event.slug), [event.slug]);

  const noTest = !event.placeholder && event.roundOne.questions === null;
  const general = event.placeholder || noTest;
  const wanted = general ? 50 : (event.roundOne.questions ?? 50);
  const minutes = general ? 60 : (event.roundOne.minutes ?? 60);
  const fullCount = Math.min(wanted, pool.length);

  const startQuick = () => setPhase({ kind: "quick", qs: shuffle(pool).slice(0, 10), i: 0, right: 0, done: false });
  const startFull = () => setPhase({ kind: "full", qs: shuffle(pool).slice(0, fullCount), min: minutes });

  const finishFull = (qs: Question[], answers: (number | null)[]) => {
    const got = qs.reduce((a, q, i) => a + (answers[i] === q.answer ? 1 : 0), 0);
    saveAttempt({ kind: "test", event: event.slug, label: "Full exam", got, of: qs.length });
    setPhase({ kind: "results", label: "Full exam", qs, answers });
  };

  const title = "Written test";

  if (phase.kind === "setup") {
    return (
      <AppShell title={title} intro={noTest ? "This event has no written test. Use a general health science set to warm up, then spend your time on the skills." : "Round One for your event, as close to the real format as practice questions allow."}>
        {pool.length === 0 ? (
          <p className="text-[15px] text-ink/80">No practice questions are loaded yet.</p>
        ) : (
          <>
            {noTest && (
              <p className="mb-6 rounded-[10px] border border-line border-l-[3px] border-l-amber bg-surface px-4 py-3 text-[14.5px] text-ink/80">
                {event.name} has no Round One test. These are general practice sets. For the part that is scored, head to{" "}
                <Link href="/app/skills" className="text-teal underline underline-offset-2">skills</Link>.
              </p>
            )}
            {event.placeholder && (
              <p className="mb-6 rounded-[10px] border border-line border-l-[3px] border-l-amber bg-surface px-4 py-3 text-[14.5px] text-ink/80">
                The format for {event.name} is not converted yet, so the full test uses a placeholder 50 questions in 60 minutes.
              </p>
            )}
            <ul className="divide-y divide-line border-y border-line">
              <li className="grid items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[1fr_auto]">
                <div>
                  <h2 className="display text-[24px]">Quick test</h2>
                  <p className="mt-1 text-[14.5px] text-ink/75">
                    <span className="num">10</span> questions, no clock. The answer and the reason show after each one.
                  </p>
                </div>
                <button type="button" className={BTN.secondary} onClick={startQuick}>
                  Start quick test
                </button>
              </li>
              <li className="grid items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[1fr_auto]">
                <div>
                  <h2 className="display text-[24px]">Full test{general ? ", general practice" : ""}</h2>
                  <p className="mt-1 text-[14.5px] text-ink/75">
                    <span className="num">{fullCount}</span> questions in <span className="num">{minutes}</span> minutes. Answers stay hidden until you submit, then you review each one.
                    {fullCount < wanted && <> The bank has {pool.length} questions for now, so this set is shorter than the real {wanted}.</>}
                  </p>
                </div>
                <button type="button" className={BTN.primary} onClick={startFull}>
                  Start full test
                </button>
              </li>
            </ul>
          </>
        )}
        <p className="mt-6 text-[13.5px] text-muted">{PRACTICE_NOTE}</p>
      </AppShell>
    );
  }

  if (phase.kind === "quick") {
    const { qs, i, right, done } = phase;
    const total = qs.length;
    if (done) {
      return (
        <AppShell title={title}>
          <Result label="Quick test" got={right} of={total} />
          <div className="mt-6 flex gap-2">
            <button type="button" className={BTN.primary} onClick={startQuick}>
              Another quick test
            </button>
            <button type="button" className={BTN.secondary} onClick={() => setPhase({ kind: "setup" })}>
              Choose a test
            </button>
          </div>
        </AppShell>
      );
    }
    const q = qs[i];
    return (
      <AppShell title="Quick test" intro={<span className="num">Question {i + 1} of {total}</span>}>
        <div className={`${CARD} max-w-[720px] p-5 md:p-6`}>
          <Choice
            key={q.id}
            q={q.q}
            options={q.options}
            answer={q.answer}
            why={q.why}
            onDone={(ok) => {
              const r = right + (ok ? 1 : 0);
              const last = i + 1 >= total;
              if (last) saveAttempt({ kind: "test", event: event.slug, label: "Quick test", got: r, of: total });
              setPhase({ kind: "quick", qs, i: i + 1, right: r, done: last });
            }}
          />
        </div>
        <p className="mt-4 text-[13.5px] text-muted">{PRACTICE_NOTE}</p>
      </AppShell>
    );
  }

  if (phase.kind === "full") {
    return <FullTest qs={phase.qs} min={phase.min} onSubmit={(a) => finishFull(phase.qs, a)} onLeave={() => setPhase({ kind: "setup" })} />;
  }

  return (
    <Results
      event={event}
      label={phase.label}
      qs={phase.qs}
      answers={phase.answers}
      onAgain={startFull}
      onSetup={() => setPhase({ kind: "setup" })}
    />
  );
}

function Result({ label, got, of }: { label: string; got: number; of: number }) {
  const share = of ? got / of : 0;
  return (
    <div>
      <p className="text-[14px] text-muted">{label}</p>
      <p className="display num mt-1 text-[56px] leading-none">{pct(got, of)}%</p>
      <ScoreBar share={share} className="mt-4 max-w-sm" />
      <p className="num mt-3 text-[15px] text-ink/80">
        {got} of {of} correct. {share >= PASS_SHARE ? "That clears the 70% mark." : `You need ${Math.ceil(of * PASS_SHARE)} to clear 70%.`}
      </p>
    </div>
  );
}

function FullTest({ qs, min, onSubmit, onLeave }: { qs: Question[]; min: number; onSubmit: (a: (number | null)[]) => void; onLeave: () => void }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => qs.map(() => null));
  const [flags, setFlags] = useState<Set<number>>(new Set());
  const [i, setI] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const q = qs[i];
  const unanswered = answers.filter((a) => a === null).length;

  const pick = (o: number) => setAnswers((a) => a.map((v, k) => (k === i ? o : v)));
  const toggleFlag = () =>
    setFlags((f) => {
      const n = new Set(f);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <AppShell
      title="Full test"
      intro={<span className="num">{qs.length} questions</span>}
      actions={
        <>
          <Timer seconds={min * 60} onDone={() => onSubmit(answers)} className="mr-2" />
          <button type="button" className={BTN.primary} onClick={() => setConfirm(true)}>
            Submit test
          </button>
        </>
      }
    >
      {confirm && (
        <div role="alertdialog" aria-labelledby="confirm-h" className={`${CARD} mb-6 flex flex-wrap items-center justify-between gap-3 border-ink px-4 py-3`}>
          <p id="confirm-h" className="text-[15px]">
            {unanswered > 0 ? <>You have <span className="num font-medium">{unanswered}</span> unanswered. Submit anyway?</> : "Submit your answers? You cannot change them afterwards."}
          </p>
          <div className="flex gap-2">
            <button type="button" className={BTN.secondary} onClick={() => setConfirm(false)} autoFocus>
              Keep working
            </button>
            <button type="button" className={BTN.primary} onClick={() => onSubmit(answers)}>
              Submit
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
        <section aria-labelledby="q-h" className="min-w-0">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="q-h" className="num text-[14px] text-muted">
              Question {i + 1} of {qs.length}
            </h2>
            <label className="flex cursor-pointer items-center gap-2 text-[14px]">
              <input type="checkbox" checked={flags.has(i)} onChange={toggleFlag} className="h-4 w-4 rounded-[2px] accent-[#1e6b66]" />
              Flag for review
            </label>
          </div>
          <fieldset className={`${CARD} p-5 md:p-6`}>
            <legend className="sr-only">{q.q}</legend>
            <p className="text-[18px] font-medium leading-snug">{q.q}</p>
            <div className="mt-4 grid gap-2">
              {q.options.map((o, k) => {
                const on = answers[i] === k;
                return (
                  <label key={k} className={`flex cursor-pointer items-start gap-3 rounded-[6px] border px-3.5 py-2.5 text-[15px] transition-colors ${on ? "border-teal bg-mint" : "border-line bg-surface hover:border-ink/40"}`}>
                    <input type="radio" name={`q-${q.id}`} checked={on} onChange={() => pick(k)} className="mt-[5px] h-4 w-4 accent-[#1e6b66]" />
                    <span className="mt-px w-4 shrink-0 text-[13px] font-semibold text-muted">{"ABCD"[k]}</span>
                    <span>{o}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="mt-4 flex items-center justify-between">
            <button type="button" className={BTN.secondary} disabled={i === 0} onClick={() => setI(i - 1)}>
              Previous
            </button>
            {i < qs.length - 1 ? (
              <button type="button" className={BTN.primary} onClick={() => setI(i + 1)}>
                Next
              </button>
            ) : (
              <button type="button" className={BTN.primary} onClick={() => setConfirm(true)}>
                Review and submit
              </button>
            )}
          </div>
          <p className="mt-6 text-[13.5px] text-muted">{PRACTICE_NOTE}</p>
          <button type="button" className={`${BTN.quiet} mt-2`} onClick={onLeave}>
            Leave without scoring
          </button>
        </section>

        <nav aria-label="Question navigator" className="lg:sticky lg:top-6 lg:self-start">
          <h2 className="mb-2 text-[14px] font-semibold">Questions</h2>
          <ol className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 lg:grid-cols-5">
            {qs.map((_, k) => {
              const answered = answers[k] !== null;
              const cur = k === i;
              return (
                <li key={k}>
                  <button
                    type="button"
                    onClick={() => setI(k)}
                    aria-current={cur ? "step" : undefined}
                    aria-label={`Question ${k + 1}${answered ? ", answered" : ", not answered"}${flags.has(k) ? ", flagged" : ""}`}
                    className={`num relative h-9 w-full rounded-[6px] border text-[13px] transition-colors ${cur ? "border-ink font-semibold" : "border-line"} ${answered ? "bg-mint text-teal-deep" : "bg-surface text-ink/80"}`}
                  >
                    {k + 1}
                    {flags.has(k) && <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-amber" aria-hidden />}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="num mt-3 text-[13px] text-muted">
            {qs.length - unanswered} answered, {flags.size} flagged
          </p>
        </nav>
      </div>
    </AppShell>
  );
}

function Results({ event, label, qs, answers, onAgain, onSetup }: { event: HosaEvent; label: string; qs: Question[]; answers: (number | null)[]; onAgain: () => void; onSetup: () => void }) {
  const [onlyMissed, setOnlyMissed] = useState(false);
  const got = qs.reduce((a, q, i) => a + (answers[i] === q.answer ? 1 : 0), 0);
  const rows = qs.map((q, i) => ({ q, i, a: answers[i] })).filter((r) => !onlyMissed || r.a !== r.q.answer);
  return (
    <AppShell title="Test results" intro={event.name}>
      <Result label={label} got={got} of={qs.length} />
      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" className={BTN.primary} onClick={onAgain}>
          Take another full test
        </button>
        <button type="button" className={BTN.secondary} onClick={onSetup}>
          Choose a test
        </button>
      </div>

      <div className="mb-3 mt-10 flex items-end justify-between gap-4 border-b border-line pb-2">
        <h2 className="display text-[24px]">Review</h2>
        <label className="flex cursor-pointer items-center gap-2 text-[14px]">
          <input type="checkbox" checked={onlyMissed} onChange={(e) => setOnlyMissed(e.target.checked)} className="h-4 w-4 rounded-[2px] accent-[#1e6b66]" />
          Only questions I missed
        </label>
      </div>
      {rows.length === 0 ? (
        <p className="text-[15px] text-ink/75">Nothing missed. Clean sheet.</p>
      ) : (
        <ol className="divide-y divide-line border-b border-line">
          {rows.map(({ q, i, a }) => {
            const ok = a === q.answer;
            return (
              <li key={q.id} className="grid grid-cols-[32px_1fr] gap-x-3 py-4 text-[14.5px]">
                <span className="num pt-px text-muted">{i + 1}</span>
                <div>
                  <p className="text-[15.5px] font-medium">{q.q}</p>
                  <p className="mt-2">
                    <span className="text-muted">Your answer: </span>
                    <span className={ok ? "text-teal" : "text-signal"}>{a === null ? "Not answered" : q.options[a]}</span>
                    <span className="sr-only">{ok ? " (correct)" : " (incorrect)"}</span>
                  </p>
                  {!ok && (
                    <p className="mt-0.5">
                      <span className="text-muted">Correct answer: </span>
                      {q.options[q.answer]}
                    </p>
                  )}
                  <p className="mt-1 text-ink/75">{q.why}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </AppShell>
  );
}
