"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "../AppShell";
import { BTN, CARD, Choice, ScoreBar, Timer } from "@/components/ui";
import { PASS_SHARE, type HosaEvent } from "@/lib/hosa-config";
import { QUESTIONS, shuffle } from "@/lib/mock/questions";
import type { Question } from "@/lib/mock/types";
import { saveAttempt } from "@/lib/progress";
import { api, useCourse } from "@/lib/api";
import { Loading, PRACTICE_NOTE, pct, useAttempts, useEvent } from "./studyShared";
import { FormPanel, ScoreLine, SectionLabel, TopicWeights, ago } from "../parts";
import { Odometer } from "../Odometer";

type Phase =
  | { kind: "setup" }
  | { kind: "quick"; qs: Question[]; i: number; right: number; done: boolean }
  | { kind: "full"; qs: Question[]; min: number }
  | { kind: "results"; label: string; qs: Question[]; answers: (number | null)[] };

export function Test() {
  const { event } = useEvent();
  if (!event) return <AppShell title="Written test" room="exam"><Loading /></AppShell>;
  return <TestFor key={event.slug} event={event} />;
}

function TestFor({ event }: { event: HosaEvent }) {
  const [phase, setPhase] = useState<Phase>({ kind: "setup" });
  const attempts = useAttempts();
  const course = useCourse(event.slug);
  const mockPool = useMemo(() => QUESTIONS.filter((q) => !q.event || q.event === event.slug), [event.slug]);
  const pool = course.status === "ready" ? course.questions : course.status === "none" ? mockPool : [];
  const fromCourse = course.status === "ready";

  const noTest = !event.placeholder && event.roundOne.questions === null;
  const general = event.placeholder || noTest;
  const wanted = general ? 50 : (event.roundOne.questions ?? 50);
  const minutes = general ? 60 : (event.roundOne.minutes ?? 60);
  const fullCount = Math.min(wanted, pool.length);

  const startQuick = () => setPhase({ kind: "quick", qs: shuffle(pool).slice(0, 10), i: 0, right: 0, done: false });
  const startFull = () => setPhase({ kind: "full", qs: shuffle(pool).slice(0, fullCount), min: minutes });

  const finishFull = (qs: Question[], answers: (number | null)[]) => {
    const got = qs.reduce((a, q, i) => a + (answers[i] === q.answer ? 1 : 0), 0);
    if (fromCourse) api.answers(event.slug, qs.map((q, i) => ({ id: q.id, correct: answers[i] === q.answer })));
    saveAttempt({ kind: "test", event: event.slug, label: "Full exam", got, of: qs.length });
    setPhase({ kind: "results", label: "Full exam", qs, answers });
  };

  const title = "Written test";

  if (phase.kind === "setup") {
    const history = attempts.filter((a) => a.kind === "test" && a.event === event.slug).sort((a, b) => a.at - b.at);
    const best = history.length ? Math.max(...history.map((a) => (a.of ? a.got / a.of : 0))) : null;
    const pace = Math.round((minutes * 60) / wanted);
    return (
      <AppShell
        room="exam"
        title={title}
        intro={noTest ? "This event has no written test. Use a general health science set to warm up, then spend your time on the skills." : "Round One for your event, as close to the real format as practice questions allow."}
        figures={[
          { label: "Questions", value: wanted },
          { label: "Minutes", value: minutes },
          { label: "Pace", value: pace, unit: "s each" },
          { label: "Your best", value: best === null ? "None" : `${Math.round(best * 100)}%`, accent: "sun" },
        ]}
        actions={
          pool.length > 0 && (
            <>
              <button type="button" className={BTN.sun} onClick={startFull}>
                Start the full test
              </button>
              <button type="button" className={BTN.onField} onClick={startQuick}>
                Quick test of 10
              </button>
            </>
          )
        }
      >
        {pool.length === 0 ? (
          <p className="text-[15px] text-ink/80">{course.status === "loading" ? "Loading the question bank." : "No practice questions are loaded yet."}</p>
        ) : (
          <>
            {noTest && (
              <p className="mb-8 rounded-[10px] border border-line border-l-[3px] border-l-sun bg-surface px-4 py-3 text-[15px] text-ink/80">
                {event.name} has no Round One test. These are general practice sets. For the part that is scored, head to{" "}
                <Link href="/app/skills" className="text-teal underline underline-offset-2">skills</Link>.
              </p>
            )}
            {event.placeholder && (
              <p className="mb-8 rounded-[10px] border border-line border-l-[3px] border-l-sun bg-surface px-4 py-3 text-[15px] text-ink/80">
                The official test format for {event.name} isn&apos;t in the app yet, so the full test uses 50 questions in 60 minutes. Check the event guidelines for the real format.
              </p>
            )}

            <FormPanel tab="Choose a format" code={`${pool.length} questions in the bank`} bodyClass="overflow-hidden">
              <table className="w-full text-left">
                <thead className="hidden border-b border-line bg-paper text-[12.5px] text-muted sm:table-header-group">
                  <tr>
                    <th scope="col" className="py-2.5 pl-5 pr-3 font-normal">Format</th>
                    <th scope="col" className="w-[96px] py-2.5 pr-3 text-right font-normal">Questions</th>
                    <th scope="col" className="w-[96px] py-2.5 pr-3 text-right font-normal">Clock</th>
                    <th scope="col" className="hidden w-[30%] py-2.5 pr-3 font-normal lg:table-cell">Answers</th>
                    <th scope="col" className="w-[180px] py-2.5 pr-5 font-normal"><span className="sr-only">Start</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    { name: `Full test${general ? ", general practice" : ""}`, sub: fullCount < wanted ? `The bank has ${pool.length} questions for now, so this set is shorter than the real ${wanted}.` : "The real length and time limit.", n: fullCount, clock: `${minutes} min`, ans: "Hidden until you submit, then you review each one", go: startFull, label: "Start full test", primary: true },
                    { name: "Quick test", sub: "A short warm-up.", n: 10, clock: "None", ans: "The answer and the reason after each question", go: startQuick, label: "Start quick test", primary: false },
                  ].map((r) => (
                    <tr key={r.name} className="block sm:table-row">
                      <td className="block px-4 pt-4 sm:table-cell sm:py-5 sm:pl-5 sm:pr-3">
                        <span className="display block text-[22px] leading-tight" style={{ fontWeight: 700 }}>{r.name}</span>
                        <span className="mt-1 block text-[14px] text-muted">{r.sub}</span>
                        <span className="num mt-1 block text-[14px] text-ink/75 sm:hidden">{r.n} questions, clock {r.clock.toLowerCase()}</span>
                      </td>
                      <td className="num hidden py-5 pr-3 text-right text-[17px] font-medium sm:table-cell">{r.n}</td>
                      <td className="num hidden py-5 pr-3 text-right text-[17px] font-medium sm:table-cell">{r.clock}</td>
                      <td className="hidden py-5 pr-3 text-[14.5px] text-ink/75 lg:table-cell">{r.ans}</td>
                      <td className="block px-4 pb-4 pt-3 sm:table-cell sm:py-5 sm:pr-5 sm:text-right">
                        <button type="button" className={r.primary ? BTN.primary : BTN.secondary} onClick={r.go}>
                          {r.label}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </FormPanel>

            <div className="mt-14 grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <section aria-labelledby="t-topics">
                <SectionLabel id="t-topics" aside={event.testTopics.length ? `${event.testTopics.length} sections` : undefined}>
                  What the test covers
                </SectionLabel>
                {event.testTopics.length ? (
                  <TopicWeights topics={event.testTopics} />
                ) : (
                  <p className="text-[15px] text-ink/75">No sections are listed for this event in the converted guidelines.</p>
                )}
                {event.roundOne.notes && <p className="mt-5 max-w-[64ch] text-[14.5px] text-ink/70">{event.roundOne.notes}</p>}
              </section>

              <FormPanel tab="Your history" tone="ink" code={history.length ? `${history.length} ${history.length === 1 ? "test" : "tests"}` : undefined} id="t-hist">
                {history.length === 0 ? (
                  <p className="p-5 text-[15px] text-ink/75">No tests yet. Your scores draw a line here, with the 70% mark across it.</p>
                ) : (
                  <>
                    <div className="border-b border-line px-4 pb-2 pt-4 md:px-5">
                      <ScoreLine attempts={history} />
                    </div>
                    <ul className="divide-y divide-line">
                      {[...history].reverse().slice(0, 5).map((a, i) => (
                        <li key={`${a.at}-${i}`} className="flex items-baseline justify-between gap-3 px-4 py-2.5 text-[14.5px] md:px-5">
                          <span>
                            {a.label}
                            <span className="block text-[12.5px] text-muted">{ago(a.at)}</span>
                          </span>
                          <span className="num">
                            <span className={`font-semibold ${a.got / a.of >= PASS_SHARE ? "text-field" : ""}`}>{pct(a.got, a.of)}%</span>
                            <span className="ml-2 text-[13px] text-muted">{a.got}/{a.of}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </FormPanel>
            </div>
          </>
        )}
        <p className="mt-10 text-[13.5px] text-muted">{PRACTICE_NOTE}</p>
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
              if (fromCourse) api.answers(event.slug, [{ id: q.id, correct: ok }]);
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

export function Result({ label, got, of }: { label: string; got: number; of: number }) {
  const share = of ? got / of : 0;
  return (
    <div>
      <p className="text-[14px] text-muted">{label}</p>
      <p className="display mt-1 text-[72px] leading-none" style={{ fontWeight: 800 }}>
        <Odometer value={pct(got, of)} suffix="%" />
      </p>
      <ScoreBar share={share} className="mt-4 max-w-sm" />
      <p className="num mt-3 text-[15px] text-ink/80">
        {got} of {of} correct. {share >= PASS_SHARE ? "That clears the 70% mark." : `You need ${Math.ceil(of * PASS_SHARE)} to clear 70%.`}
      </p>
    </div>
  );
}

export function FullTest({ qs, min, onSubmit, onLeave }: { qs: Question[]; min: number; onSubmit: (a: (number | null)[]) => void; onLeave: () => void }) {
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
