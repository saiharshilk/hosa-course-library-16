"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "../AppShell";
import { BTN, CARD, ChecklistForm, ScoreCard, Timer } from "@/components/ui";
import { saveAttempt } from "@/lib/progress";
import type { Skill } from "@/lib/hosa-config";
import { Loading, PlaceholderNote, useEvent } from "./studyShared";
import { FormPanel } from "../parts";

type Mode = "practise" | "study";
type Result = { got: number; missed: number[] };

function Brief({ skill }: { skill: Skill }) {
  return (
    <div className="grid gap-5 text-[14.5px]">
      <div>
        <h2 className="text-[14px] font-semibold">Scenario</h2>
        <p className="mt-1 text-ink/80">{skill.scenario || "No scenario text is in the data for this skill."}</p>
      </div>
      <div>
        <h2 className="text-[14px] font-semibold">Equipment</h2>
        {skill.equipment.length ? (
          <ul className="mt-1 list-disc space-y-0.5 pl-5 text-ink/80">
            {skill.equipment.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-ink/80">None listed.</p>
        )}
      </div>
    </div>
  );
}

export function SkillRun({ skillId }: { skillId: string }) {
  const { event } = useEvent();
  const [mode, setMode] = useState<Mode>("practise");
  const [started, setStarted] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [run, setRun] = useState(0);

  if (!event) return <AppShell title="Skill"><Loading /></AppShell>;
  const idx = event.skills.findIndex((s) => s.id === skillId);
  const skill = event.skills[idx];

  if (!skill) {
    return (
      <AppShell title="Skill not found">
        {event.placeholder ? (
          <PlaceholderNote event={event} />
        ) : (
          <p className="text-[15px] text-ink/80">
            That skill is not part of {event.name}. <Link href="/app/skills" className="text-teal underline underline-offset-2">Choose one from the list.</Link>
          </p>
        )}
      </AppShell>
    );
  }

  const next = event.skills[idx + 1];
  const minutes = skill.minutes ?? 5;

  const reset = () => {
    setStarted(false);
    setTimeUp(false);
    setResult(null);
    setRun((r) => r + 1);
  };
  const score = (got: number, missed: number[]) => {
    saveAttempt({ kind: "skill", event: event.slug, label: `${skill.code} ${skill.name}`, got, of: skill.totalPoints });
    setResult({ got, missed });
    setStarted(false);
  };

  return (
    <AppShell
      room={started ? undefined : "skills"}
      kicker={`${event.name}, ${skill.code}`}
      title={skill.name}
      intro={started ? <span className="num">{minutes} minutes, {skill.totalPoints} points, {skill.steps.length} steps</span> : skill.scenario ? skill.scenario.split(/(?<=\.)\s/)[0] : "Read the sheet, then run it against the clock."}
      figures={[
        { label: "Minutes", value: minutes },
        { label: "Steps", value: skill.steps.length },
        { label: "Points", value: skill.totalPoints, accent: "sun" },
        { label: "Critical steps", value: skill.steps.filter((x) => x.critical).length, accent: skill.steps.some((x) => x.critical) ? "coral" : undefined },
      ]}
      actions={
        <Link href="/app/skills" className={started ? BTN.soft : BTN.onField}>
          All skills
        </Link>
      }
    >
      <div role="tablist" aria-label="Mode" className="mb-6 inline-flex rounded-[6px] border border-line bg-surface p-0.5">
        {(
          [
            ["practise", "Practise"],
            ["study", "Study the steps"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`h-8 rounded-[4px] px-3 text-[14px] font-medium transition-colors ${mode === m ? "bg-ink text-paper" : "text-ink/75 hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <details className={`${CARD} mb-6 px-4 py-3 lg:hidden`}>
        <summary className="cursor-pointer text-[14.5px] font-medium">Scenario and equipment</summary>
        <div className="mt-3">
          <Brief skill={skill} />
        </div>
      </details>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          {mode === "study" ? (
            <div>
              <p className="mb-3 max-w-[60ch] text-[14.5px] text-ink/75">Read the sheet the way a judge will. Critical steps are marked; judge notes show what counts.</p>
              <ol className={`${CARD} divide-y divide-line overflow-hidden`}>
                {skill.steps.map((s, i) => (
                  <li key={i} className="relative grid grid-cols-[28px_1fr_auto] gap-x-3 px-4 py-3 text-[14.5px]">
                    {s.critical && <span className="absolute inset-y-0 left-0 w-[3px] bg-signal" aria-hidden />}
                    <span className="num pt-px text-[13px] text-muted">{i + 1}</span>
                    <span>
                      {s.text}
                      {s.critical && <span className="ml-2 text-[12px] font-medium text-signal">critical</span>}
                      {s.judgeNote && <span className="mt-1 block text-[13px] italic text-muted">{s.judgeNote}</span>}
                    </span>
                    <span className="num pt-px text-right text-muted">{s.points}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-5">
                <button type="button" className={BTN.primary} onClick={() => setMode("practise")}>
                  Practise this skill
                </button>
              </div>
            </div>
          ) : result ? (
            <div>
              <ScoreCard skill={skill} got={result.got} missed={result.missed} />
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" className={BTN.primary} onClick={reset}>
                  Try again
                </button>
                {next ? (
                  <Link href={`/app/skills/${next.id}`} onClick={reset} className={BTN.secondary}>
                    Next skill: {next.code}
                  </Link>
                ) : (
                  <Link href="/app/skills" className={BTN.secondary}>
                    Back to skills
                  </Link>
                )}
                <button type="button" className={BTN.quiet} onClick={() => { reset(); setMode("study"); }}>
                  Study the steps
                </button>
              </div>
            </div>
          ) : !started ? (
            <div className={`${CARD} p-6`}>
              <h2 className="display text-[24px]">Ready when you are</h2>
              <p className="mt-2 max-w-[56ch] text-[15px] text-ink/80">
                Read the scenario and check the equipment, then start the clock. Tick each step as you perform it. A partner can hold the sheet and score you instead if you would rather keep your hands free.
              </p>
              <div className="mt-5 flex items-center gap-4">
                <button type="button" className={BTN.primary} onClick={() => setStarted(true)}>
                  Start the clock
                </button>
                <span className="num text-[14px] text-muted">{minutes} minutes</span>
              </div>
            </div>
          ) : (
            <div>
              <div className="sticky top-0 z-10 -mx-5 mb-4 flex items-center justify-between border-b border-line bg-paper/95 px-5 py-2 md:mx-0 md:px-0">
                <Timer key={run} seconds={minutes * 60} onDone={() => setTimeUp(true)} />
                {timeUp && <span className="text-[14px] font-medium text-signal">Time is up. Finish and score the sheet.</span>}
              </div>
              <ChecklistForm key={run} skill={skill} onScore={score} />
            </div>
          )}
        </div>

        <aside className="hidden lg:block" aria-label="Scenario and equipment">
          <FormPanel tab="Scenario and kit" tone="ink" clip className="sticky top-6" bodyClass="p-5 pt-6">
            <Brief skill={skill} />
          </FormPanel>
        </aside>
      </div>
    </AppShell>
  );
}
