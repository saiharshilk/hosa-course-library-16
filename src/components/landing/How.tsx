"use client";

import { useState } from "react";
import { EVENTS, PASS_SHARE } from "@/lib/hosa-config";
import { QUESTIONS } from "@/lib/mock/questions";
import { ScoreBar } from "@/components/ui";

const PICK = ["Medical Assisting", "Occupational Therapy", "Phlebotomy", "Physical Therapy"];

function PickFigure() {
  const rows = PICK.map((n) => EVENTS.find((e) => e.name === n)!);
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
      <p className="border-b border-line bg-paper px-4 py-2 text-[12.5px] text-muted">Your event</p>
      <ul className="divide-y divide-line">
        {rows.map((e) => {
          const on = e.slug === "phlebotomy";
          return (
            <li key={e.slug} className={`flex items-center justify-between gap-4 px-4 py-3 text-[15px] ${on ? "bg-mint" : ""}`}>
              <span className={on ? "font-medium" : ""}>{e.name}</span>
              <span className="num text-[13px] text-muted">{e.skills.length} skills</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function QuestionFigure() {
  const q = QUESTIONS[1];
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="rounded-[10px] border border-line bg-surface p-4 sm:p-5">
      <div className="flex items-center justify-between text-[12.5px] text-muted">
        <span>Question 12 of 50</span>
        <span className="num">42:10 left</span>
      </div>
      <p className="mt-3 text-[16px] font-medium leading-snug">{q.q}</p>
      <div className="mt-3 grid gap-2">
        {q.options.map((o, i) => {
          const state = picked === null ? "hover:border-ink/40" : i === q.answer ? "border-teal bg-mint" : i === picked ? "border-signal bg-[#fbeceb]" : "opacity-55";
          return (
            <button key={o} type="button" disabled={picked !== null} onClick={() => setPicked(i)} className={`flex items-start gap-3 rounded-[6px] border border-line bg-surface px-3 py-2 text-left text-[14.5px] transition-colors disabled:cursor-default ${state}`}>
              <span className="mt-px w-4 shrink-0 text-[13px] font-semibold text-muted">{"ABCD"[i]}</span>
              {o}
            </button>
          );
        })}
      </div>
      <p className="mt-3 min-h-[20px] text-[13.5px] text-ink/80">{picked === null ? "Pick an answer to see the reason." : q.why}</p>
      <p className="mt-2 border-t border-line pt-2 text-[12.5px] text-muted">Practice question written for this app, not an official test item.</p>
    </div>
  );
}

function SheetFigure() {
  const skill = EVENTS.find((e) => e.slug === "phlebotomy")!.skills.find((s) => s.name === "Tourniquet Application")!;
  const rows = skill.steps.slice(0, 3);
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-[14px]">
        <span className="font-medium">{skill.code}: {skill.name}</span>
        <span className="num text-[13px] text-muted">{skill.minutes} min</span>
      </div>
      <ol className="divide-y divide-line">
        {rows.map((s, i) => (
          <li key={i} className={`grid grid-cols-[24px_1fr_auto] gap-x-3 px-4 py-2.5 text-[14px] leading-snug ${i < 2 ? "bg-mint" : ""}`}>
            <span className={`num text-[13px] ${i < 2 ? "text-teal" : "text-muted"}`}>{i + 1}</span>
            <span className="line-clamp-2">{s.text}</span>
            <span className="num text-muted">{s.points}</span>
          </li>
        ))}
      </ol>
      <p className="border-t border-line bg-paper px-4 py-2 text-[12.5px] text-muted">Steps 4 to {skill.steps.length} follow on the full sheet.</p>
    </div>
  );
}

function ScoreFigure() {
  const total = 24;
  const got = 20;
  const share = got / total;
  return (
    <div className="rounded-[10px] border border-line bg-surface p-4 sm:p-5">
      <div className="flex items-baseline gap-3">
        <span className="display num text-[44px] leading-none">{Math.round(share * 100)}%</span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-line px-2.5 py-1 text-[13.5px] font-medium">
          <span className="h-2 w-2 rounded-full bg-amber" aria-hidden />
          Cleared
        </span>
      </div>
      <ScoreBar share={share} className="mt-4" />
      <p className="num mt-3 text-[14.5px] text-ink/80">
        {got} of {total} points. The mark is {Math.ceil(total * PASS_SHARE)}.
      </p>
      <p className="mt-3 border-t border-line pt-3 text-[13.5px] text-muted">Steps to practise: 2 missed steps are listed, critical ones first.</p>
    </div>
  );
}

const STEPS = [
  {
    n: 1,
    title: "Pick your event",
    body: "Choose one of the 16 Health Science events. Each one opens with its own skills, its own rating sheets and its own Round One topics.",
    figure: <PickFigure />,
  },
  {
    n: 2,
    title: "Practise Round One",
    body: "Timed multiple-choice questions, the way the written test runs. Every answer comes with the reason, so a miss teaches you something.",
    figure: <QuestionFigure />,
  },
  {
    n: 3,
    title: "Perform Round Two against the sheet",
    body: "Pick a skill, perform it, and tick each step on its rating sheet as you do it. You see your points, the 70% mark and the steps to practise next.",
    figure: (
      <div className="grid gap-4 xl:grid-cols-2">
        <SheetFigure />
        <ScoreFigure />
      </div>
    ),
  },
];

export function How() {
  return (
    <section id="how" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <h2 className="display max-w-[16ch] text-[40px] md:text-[56px]">How a practice session runs</h2>
        <div className="mt-12 divide-y divide-line border-t border-line">
          {STEPS.map((s, i) => {
            const fig = i % 2 ? "md:order-1 md:col-span-6 md:col-start-1" : s.n === 3 ? "md:col-span-7 md:col-start-6" : "md:col-span-6 md:col-start-7";
            return (
            <div key={s.n} className="grid items-center gap-8 py-12 md:grid-cols-12 md:gap-12">
              <div className={i % 2 ? "md:order-2 md:col-span-5 md:col-start-8" : "md:col-span-5"}>
                <p className="display num text-[28px] text-teal">{s.n}</p>
                <h3 className="display mt-2 text-[28px] md:text-[32px]">{s.title}</h3>
                <p className="mt-3 max-w-[46ch] text-[16px] text-ink/75">{s.body}</p>
              </div>
              <div className={fig}>{s.figure}</div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
