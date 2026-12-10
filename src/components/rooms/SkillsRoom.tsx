"use client";

const stamp = () => Date.now();

import { useState } from "react";
import { WalkShell } from "./WalkShell";
import type { Reaction } from "./types";
import { BTN, CARD, ChecklistForm, ScoreCard, SheetHead, Timer } from "@/components/ui";
import { EVENTS, PASS_SHARE, eventBySlug, type Skill } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { bests, saveAttempt } from "@/lib/progress";

type Result = { skill: Skill; got: number; missed: number[] };
type Session = { skillId: string; startedAt: number; runKey: number };

const withSkills = EVENTS.filter((e) => e.skills.length > 0);

export function SkillsRoom() {
  const { profile } = useProfile();
  const [pickedEvent, setPickedEvent] = useState<string | null>(null);
  const slug = pickedEvent ?? profile?.event ?? withSkills[0].slug;
  const event = eventBySlug(slug);
  const [skillId, setSkillId] = useState<string | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [last, setLast] = useState<{ label: string; got: number; of: number } | null>(null);
  const [spot, setSpot] = useState<string | null>(null);
  const [reaction, setReaction] = useState<Reaction>(null);
  const [line, setLine] = useState<string | null>(null);
  const [timeUp, setTimeUp] = useState(false);

  const skill = event.skills.find((s) => s.id === skillId) ?? null;
  const running = !!session && session.skillId === skill?.id;

  const switchEvent = (s: string) => {
    setPickedEvent(s);
    setSkillId(null);
    setSession(null);
    setResult(null);
    setTimeUp(false);
    setLine(null);
  };

  const says = (() => {
    if (line) return line;
    if (!spot) return "Welcome to the skills lab. Ready when you are.";
    if (spot === "cart") return skill ? `${skill.name}. Read the scenario, check the equipment, then start the clock.` : "Pick a skill from the cart. Take your time.";
    if (spot === "table") {
      if (result) return "Here is how that went.";
      if (!skill) return "Pick a skill at the supply cart first.";
      return running ? "Talk me through each step. I will tick them as you go." : "Start the clock when you are ready.";
    }
    return "Here are your past results for this event.";
  })();

  const start = (s: Skill) => {
    setSkillId(s.id);
    setSession({ skillId: s.id, startedAt: stamp(), runKey: (session?.runKey ?? 0) + 1 });
    setResult(null);
    setTimeUp(false);
    setLine(`Clock is running. ${s.minutes ?? 5} minutes. Head to the exam table.`);
  };

  const score = (s: Skill, got: number, missed: number[]) => {
    saveAttempt({ kind: "skill", event: event.slug, label: `${s.code} ${s.name}`, got, of: s.totalPoints });
    setResult({ skill: s, got, missed });
    setLast({ label: `${s.code} ${s.name}`, got, of: s.totalPoints });
    setSession(null);
    const ok = s.totalPoints > 0 && got / s.totalPoints >= PASS_SHARE;
    setReaction({ kind: ok ? "yes" : "no", at: stamp() });
    setLine(ok ? "Nicely done. That clears the mark." : "Not there yet. Look at the steps you missed and go again.");
  };

  const picker = (
    <label className="mt-2 flex flex-wrap items-center gap-2 text-[13.5px] font-[700]">
      Practise another event
      <select value={withSkills.some((e) => e.slug === slug) ? slug : ""} onChange={(e) => switchEvent(e.target.value)} className="rounded-full border-[2.5px] border-ink bg-white px-3 py-1 text-[13.5px] font-[700]">
        <option value="" disabled>
          Choose an event
        </option>
        {withSkills.map((e) => (
          <option key={e.slug} value={e.slug}>
            {e.name}
          </option>
        ))}
      </select>
    </label>
  );

  const noSkills = (leave: () => void) => (
    <div>
      <SheetHead title="Skills lab" onBack={leave} />
      <p className="text-[14.5px] font-semibold">The checklists for {event.name} are not in yet. You can try another event&apos;s skills here without changing your profile.</p>
      {picker}
    </div>
  );

  return (
    <WalkShell
      room="skills"
      says={says}
      talking={!!line && !spot}
      reaction={reaction}
      hint={
        <div>
          <b>{event.name}</b>: walk to the supply cart to pick a skill, then the exam table to perform it.
          {event.skills.length === 0 && " Checklists for this event are not in yet."}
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
        if (event.skills.length === 0) return noSkills(leave);

        if (at === "cart") {
          return (
            <div>
              <SheetHead title="Supply cart" sub={`${event.name}: pick a skill`} onBack={leave} />
              <div className="grid gap-2">
                {event.skills.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSkillId(s.id);
                      setResult(null);
                    }}
                    className={`rounded-[16px] border-[2.5px] border-ink px-3 py-2 text-left text-[14px] font-[700] shadow-[0_3px_0_var(--ink)] ${s.id === skillId ? "bg-butter" : "bg-white"}`}
                  >
                    <span className="text-ink/55">{s.code}</span> {s.name}
                    <span className="block text-[12.5px] font-semibold text-ink/60">
                      {s.minutes ?? 5} min · {s.totalPoints} points
                    </span>
                  </button>
                ))}
              </div>
              {skill && (
                <div className={`${CARD} mt-3 p-3`}>
                  <h3 className="text-[14px] font-[800]">Scenario</h3>
                  <p className="mt-1 text-[13.5px] font-semibold">{skill.scenario || "No scenario text for this skill."}</p>
                  {skill.equipment.length > 0 && (
                    <>
                      <h3 className="mt-2 text-[14px] font-[800]">Equipment</h3>
                      <ul className="mt-1 grid list-disc gap-0.5 pl-5 text-[13.5px] font-semibold">
                        {skill.equipment.map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  <button type="button" className={`${BTN.primary} mt-3`} onClick={() => start(skill)}>
                    Start the clock
                  </button>
                </div>
              )}
              {picker}
            </div>
          );
        }

        if (at === "table") {
          if (!skill) {
            return (
              <div>
                <SheetHead title="Exam table" onBack={leave} />
                <p className="text-[14.5px] font-semibold">Pick a skill at the supply cart first.</p>
              </div>
            );
          }
          if (result) {
            return (
              <div>
                <SheetHead title={`${result.skill.code} ${result.skill.name}`} onBack={leave} />
                <ScoreCard skill={result.skill} got={result.got} missed={result.missed} />
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" className={BTN.primary} onClick={() => start(result.skill)}>
                    Go again
                  </button>
                  <button type="button" className={BTN.secondary} onClick={leave}>
                    Pick another skill
                  </button>
                </div>
              </div>
            );
          }
          return (
            <div>
              <SheetHead title={`${skill.code} ${skill.name}`} sub="Say each step, then tick it." onBack={leave} />
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {running && session ? <RunTimer key={`${skill.id}-${session.runKey}`} skill={skill} startedAt={session.startedAt} onDone={() => setTimeUp(true)} /> : (
                  <button type="button" className={BTN.soft} onClick={() => start(skill)}>
                    Start the clock
                  </button>
                )}
                {timeUp && <span className="text-[13.5px] font-[800]">Time is up. Finish ticking and tap done.</span>}
              </div>
              <ChecklistForm key={`${skill.id}-${session?.runKey ?? 0}`} skill={skill} onScore={(got, missed) => score(skill, got, missed)} />
            </div>
          );
        }

        return <Desk event={event.slug} eventName={event.name} last={last} leave={leave} />;
      }}
    </WalkShell>
  );
}

function RunTimer({ skill, startedAt, onDone }: { skill: Skill; startedAt: number; onDone: () => void }) {
  const [left] = useState(() => Math.max(1, (skill.minutes ?? 5) * 60 - Math.floor((stamp() - startedAt) / 1000)));
  return <Timer seconds={left} onDone={onDone} />;
}

function Desk({ event, eventName, last, leave }: { event: string; eventName: string; last: { label: string; got: number; of: number } | null; leave: () => void }) {
  const [list] = useState(() => bests("skill", event));
  return (
    <div>
      <SheetHead title="Evaluator's desk" sub={eventName} onBack={leave} />
      {last && (
        <p className="mb-3 text-[14px] font-[700]">
          Last result: {last.label}, {last.got} of {last.of} ({Math.round((last.got / Math.max(1, last.of)) * 100)}%).
        </p>
      )}
      {list.length === 0 ? (
        <p className="text-[14px] font-semibold text-ink/70">Nothing here yet. Perform a skill at the exam table and your score lands on this desk.</p>
      ) : (
        <>
          <h3 className="text-[14px] font-[800]">Your best scores</h3>
          <ul className="mt-1 grid gap-1.5">
            {list.map((a) => (
              <li key={a.label} className="flex justify-between gap-3 rounded-[14px] border-2 border-ink/80 bg-white px-3 py-1.5 text-[13.5px] font-[650]">
                <span>{a.label}</span>
                <span className="tabular-nums">
                  {a.got}/{a.of} · {Math.round((a.got / a.of) * 100)}%{a.got / a.of >= PASS_SHARE ? " cleared" : ""}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
