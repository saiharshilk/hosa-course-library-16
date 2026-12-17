"use client";

const stamp = () => Date.now();

import { useState } from "react";
import Link from "next/link";
import { WalkShell } from "./WalkShell";
import type { Reaction } from "./types";
import { BTN, CARD, Choice, Sticker, SheetHead, Timer } from "@/components/ui";
import { bandOf, eventBySlug } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { bests, saveAttempt } from "@/lib/progress";
import { shuffle, type Question } from "@/lib/practice";
import { useCourse } from "@/lib/api";

const NOTE = "Questions from your event's course, not official HOSA test items.";

export function ExamRoom() {
  const { profile } = useProfile();
  const event = eventBySlug(profile?.event ?? "cpr-first-aid");
  const course = useCourse(event.slug);
  const pool = course.questions;
  const [spot, setSpot] = useState<string | null>(null);
  const [line, setLine] = useState<string | null>(null);
  const [reaction, setReaction] = useState<Reaction>(null);

  const noTest = !event.placeholder && event.roundOne.questions === null;
  const format = event.placeholder || noTest ? { n: 50, min: 60 } : { n: event.roundOne.questions ?? 50, min: event.roundOne.minutes ?? 60 };
  const formatLabel = event.placeholder ? "placeholder format" : noTest ? "general practice" : null;

  const react = (ok: boolean) => setReaction({ kind: ok ? "yes" : "no", at: stamp() });

  const says =
    line ??
    (spot === "quick"
      ? "Ten questions, no clock. Take your time."
      : spot === "full"
        ? "Pencils ready. Read each question twice."
        : spot === "proctor"
          ? "Here are your past scores."
          : "Welcome to the exam hall. Pick a desk and settle in.");

  return (
    <WalkShell
      room="exam"
      says={says}
      reaction={reaction}
      hint={
        <div>
          Quick desk for ten questions, full desk for a timed round one, proctor&apos;s desk for your scores. <span className="text-ink/60">{NOTE}</span>
        </div>
      }
      onArrive={(id) => {
        setSpot(id);
        setLine(null);
      }}
      onLeave={() => {
        setSpot(null);
        setLine(null);
      }}
    >
      {(at, leave) => {
        if (at !== "proctor" && pool.length === 0)
          return (
            <div>
              <SheetHead title="Exam desk" onBack={leave} />
              <p className="text-[14.5px] font-semibold">{course.status === "loading" ? "Loading the question bank." : "The question bank couldn't be loaded. Check your connection and reload the page."}</p>
            </div>
          );
        if (at === "quick") return <Quick pool={pool} event={event.slug} leave={leave} say={setLine} react={react} />;
        if (at === "full")
          return <Full pool={pool} event={event.slug} name={event.name} format={format} formatLabel={formatLabel} noTest={noTest} leave={leave} say={setLine} react={react} />;
        return <Proctor event={event.slug} name={event.name} leave={leave} />;
      }}
    </WalkShell>
  );
}

type Say = (s: string | null) => void;

function Quick({ pool, event, leave, say, react }: { pool: Question[]; event: string; leave: () => void; say: Say; react: (ok: boolean) => void }) {
  const [qs, setQs] = useState(() => shuffle(pool).slice(0, 10));
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const done = i >= qs.length;

  if (qs.length === 0)
    return (
      <div>
        <SheetHead title="Quick test" onBack={leave} />
        <p className="text-[14.5px] font-semibold">No practice questions are loaded yet. {NOTE}</p>
      </div>
    );

  if (done) {
    const band = bandOf(right / qs.length);
    return (
      <div>
        <SheetHead title="Quick test" onBack={leave} />
        <Sticker color={band.color}>
          {right} of {qs.length}
        </Sticker>
        <p className="mt-3 text-[14.5px] font-semibold">{band.label}. Run another set whenever you like.</p>
        <button
          type="button"
          className={`${BTN.primary} mt-3`}
          onClick={() => {
            setQs(shuffle(pool).slice(0, 10));
            setI(0);
            setRight(0);
            say(null);
          }}
        >
          Another ten
        </button>
      </div>
    );
  }

  const q = qs[i];
  return (
    <div>
      <SheetHead title="Quick test" sub={`Question ${i + 1} of ${qs.length}. ${NOTE}`} onBack={leave} />
      <Choice
        key={q.id + i}
        q={q.q}
        options={q.options}
        answer={q.answer}
        why={q.why}
        onDone={(ok) => {
          const total = right + (ok ? 1 : 0);
          react(ok);
          setRight(total);
          setI(i + 1);
          if (i + 1 >= qs.length) {
            saveAttempt({ kind: "test", event, label: "Quick test", got: total, of: qs.length });
            say(`That is ${total} of ${qs.length}.`);
          }
        }}
      />
    </div>
  );
}

function Full({
  pool,
  event,
  name,
  format,
  formatLabel,
  noTest,
  leave,
  say,
  react,
}: {
  pool: Question[];
  event: string;
  name: string;
  format: { n: number; min: number };
  formatLabel: string | null;
  noTest: boolean;
  leave: () => void;
  say: Say;
  react: (ok: boolean) => void;
}) {
  const [qs, setQs] = useState<Question[] | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [flags, setFlags] = useState<Set<number>>(new Set());
  const [i, setI] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const count = Math.min(format.n, pool.length);

  const begin = () => {
    const set = shuffle(pool).slice(0, count);
    setQs(set);
    setAnswers(set.map(() => null));
    setFlags(new Set());
    setI(0);
    setSubmitted(false);
    say("Time starts now. Good luck.");
  };

  const submit = () => {
    if (!qs || submitted) return;
    const got = qs.reduce((a, q, k) => a + (answers[k] === q.answer ? 1 : 0), 0);
    saveAttempt({ kind: "test", event, label: "Full exam", got, of: qs.length });
    setSubmitted(true);
    react(got / qs.length >= 0.7);
    say(`Pencils down. ${got} of ${qs.length}.`);
  };

  if (!qs) {
    return (
      <div>
        <SheetHead title="Full exam" sub={name} onBack={leave} />
        {noTest && (
          <div className={`${CARD} mb-3 p-3 text-[14px] font-semibold`}>
            {name} has no written test. Its Round One is the skills assessment, so head to the{" "}
            <Link href="/skills" className="underline">
              Skills Lab
            </Link>
            . You can still run a general health science practice set here.
          </div>
        )}
        {pool.length === 0 ? (
          <p className="text-[14.5px] font-semibold">No practice questions are loaded yet. {NOTE}</p>
        ) : (
          <>
            <p className="text-[14.5px] font-semibold">
              {count < format.n ? `Practice set: ${count} questions` : `${count} questions`}, {format.min} minutes{formatLabel ? ` (${formatLabel})` : ""}. {NOTE}
            </p>
            <button type="button" className={`${BTN.primary} mt-3`} onClick={begin}>
              Start the exam
            </button>
          </>
        )}
      </div>
    );
  }

  if (submitted) {
    const got = qs.reduce((a, q, k) => a + (answers[k] === q.answer ? 1 : 0), 0);
    const band = bandOf(got / qs.length);
    return (
      <div>
        <SheetHead title="Results" onBack={leave} />
        <Sticker color={band.color}>
          {got} of {qs.length} · {band.label.toLowerCase()}
        </Sticker>
        <h3 className="mt-3 text-[14px] font-semibold">Review</h3>
        <ol className="mt-1 grid gap-2">
          {qs.map((q, k) => {
            const ok = answers[k] === q.answer;
            return (
              <li key={q.id} className={`rounded-[8px] border border-line px-3 py-2 text-[13.5px] font-medium ${ok ? "bg-mint" : "bg-white"}`}>
                <b>
                  {k + 1}. {q.q}
                </b>
                <div className="mt-0.5">
                  {ok ? "Right: " : `You said ${answers[k] === null ? "nothing" : q.options[answers[k]!]}. Answer: `}
                  {q.options[q.answer]}
                </div>
                <div className="text-ink/65">{q.why}</div>
              </li>
            );
          })}
        </ol>
        <button type="button" className={`${BTN.primary} mt-3`} onClick={() => setQs(null)}>
          Set up another
        </button>
      </div>
    );
  }

  const q = qs[i];
  const blank = answers.filter((a) => a === null).length;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <Timer seconds={format.min * 60} onDone={submit} />
        <button type="button" className={BTN.soft} onClick={leave}>
          Step back
        </button>
      </div>
      <div className="mb-3 flex flex-wrap gap-1" aria-label="Question grid">
        {qs.map((_, k) => (
          <button
            key={k}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Question ${k + 1}${flags.has(k) ? ", flagged" : ""}${answers[k] !== null ? ", answered" : ""}`}
            className={`relative h-7 w-7 rounded-lg border border-line text-[12px] font-semibold ${k === i ? "bg-butter" : answers[k] !== null ? "bg-mint" : "bg-white"}`}
          >
            {k + 1}
            {flags.has(k) && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-line bg-coral" />}
          </button>
        ))}
      </div>
      <p className="text-[16px] font-semibold leading-snug">
        {i + 1}. {q.q}
      </p>
      <div className="mt-2 grid gap-2">
        {q.options.map((o, k) => (
          <button
            key={k}
            type="button"
            onClick={() => setAnswers((a) => a.map((v, j) => (j === i ? k : v)))}
            className={`flex items-center gap-3 rounded-[8px] border border-line px-3 py-2 text-left text-[14.5px] font-medium ${answers[i] === k ? "bg-butter" : "bg-white"}`}
          >
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-[12px] font-semibold">{"ABCD"[k]}</span>
            {o}
          </button>
        ))}
      </div>
      <div className="sticky bottom-0 mt-3 flex flex-wrap items-center justify-between gap-2 bg-surface pt-2">
        <div className="flex gap-2">
          <button type="button" className={BTN.soft} disabled={i === 0} onClick={() => setI(i - 1)}>
            Prev
          </button>
          <button type="button" className={BTN.soft} disabled={i === qs.length - 1} onClick={() => setI(i + 1)}>
            Next
          </button>
          <button
            type="button"
            className={BTN.soft}
            onClick={() =>
              setFlags((f) => {
                const n = new Set(f);
                if (n.has(i)) n.delete(i);
                else n.add(i);
                return n;
              })
            }
          >
            {flags.has(i) ? "Unflag" : "Flag"}
          </button>
        </div>
        <button type="button" className={BTN.primary} onClick={submit}>
          Submit{blank ? ` (${blank} blank)` : ""}
        </button>
      </div>
    </div>
  );
}

function Proctor({ event, name, leave }: { event: string; name: string; leave: () => void }) {
  const [list] = useState(() => bests("test", event));
  return (
    <div>
      <SheetHead title="Proctor's desk" sub={name} onBack={leave} />
      {list.length === 0 ? (
        <p className="text-[14px] font-semibold text-ink/70">No scores yet. Sit a quick or full test and they land here.</p>
      ) : (
        <ul className="grid gap-1.5">
          {list.map((a) => (
            <li key={a.label} className="flex justify-between gap-3 rounded-[8px] border border-line bg-white px-3 py-1.5 text-[13.5px] font-medium">
              <span>Best {a.label.toLowerCase()}</span>
              <span className="tabular-nums">
                {a.got}/{a.of} · {Math.round((a.got / a.of) * 100)}%
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-[12.5px] font-semibold text-muted">{NOTE}</p>
    </div>
  );
}
