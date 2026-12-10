"use client";

import { useState } from "react";
import Link from "next/link";
import { WalkShell } from "./WalkShell";
import { BTN, SheetHead } from "@/components/ui";
import { eventBySlug, PASS_SHARE } from "@/lib/hosa-config";
import { loadAttempts, type Attempt } from "@/lib/progress";

const share = (a: Attempt) => (a.of ? a.got / a.of : 0);
/** best share per event + label within a kind */
function bestOf(all: Attempt[], kind: Attempt["kind"]) {
  const m = new Map<string, Attempt>();
  for (const a of all) {
    if (a.kind !== kind) continue;
    const k = `${a.event}|${a.label}`;
    const p = m.get(k);
    if (!p || share(a) > share(p)) m.set(k, a);
  }
  return [...m.values()];
}

interface Trophy {
  id: string;
  name: string;
  how: string;
  color: string;
  earned: (all: Attempt[]) => boolean;
}
const TROPHIES: Trophy[] = [
  { id: "first", name: "First skill cleared", how: "Score 70% or more on a skill.", color: "#f6a6a6", earned: (a) => bestOf(a, "skill").some((x) => share(x) >= PASS_SHARE) },
  { id: "three", name: "Three skills cleared", how: "Clear three different skills.", color: "#fbe38a", earned: (a) => bestOf(a, "skill").filter((x) => share(x) >= PASS_SHARE).length >= 3 },
  { id: "perfect", name: "Perfect drill", how: "Get every question right in a drill.", color: "#a6e3d3", earned: (a) => a.some((x) => x.kind === "drill" && x.of > 0 && x.got === x.of) },
  { id: "ten", name: "Ten drills", how: "Finish ten drills.", color: "#9fd6e8", earned: (a) => a.filter((x) => x.kind === "drill").length >= 10 },
  { id: "exam", name: "Full exam cleared", how: "Score 70% or more on a full exam.", color: "#c9bff0", earned: (a) => a.some((x) => x.kind === "test" && /full/i.test(x.label) && share(x) >= PASS_SHARE) },
  { id: "buzz", name: "Buzzer win", how: "Score 60% or more in a buzzer game.", color: "#ffb27a", earned: (a) => a.some((x) => x.kind === "buzz" && share(x) >= 0.6) },
  { id: "supply", name: "Full kit", how: "Pick a skill's whole equipment list with no extras.", color: "#8fd0c0", earned: (a) => a.some((x) => x.kind === "supply" && x.of > 0 && x.got === x.of) },
  { id: "steps", name: "In order", how: "Put skill steps in order with no slips.", color: "#8fb8f5", earned: (a) => a.some((x) => x.kind === "steps" && x.of > 0 && x.got === x.of) },
];

const KIND_NAMES: { kind: Attempt["kind"]; name: string }[] = [
  { kind: "skill", name: "Skills" },
  { kind: "test", name: "Tests" },
  { kind: "drill", name: "Drills" },
  { kind: "buzz", name: "Buzzer" },
  { kind: "supply", name: "Supply" },
  { kind: "steps", name: "Steps" },
];

export function TrophyRoom() {
  const [all, setAll] = useState<Attempt[]>([]);
  const [says, setSays] = useState<React.ReactNode>("Welcome to the trophy room. Walk up to anything to see how you're doing.");
  const [talking, setTalking] = useState(false);
  const say = (t: React.ReactNode) => {
    setSays(t);
    setTalking(true);
    setTimeout(() => setTalking(false), 1600);
  };
  const earned = TROPHIES.filter((t) => t.earned(all)).length;

  return (
    <WalkShell
      room="trophy"
      says={says}
      talking={talking}
      hint="Trophy case: what you've earned. Score wall: your best scores. Coach's desk: what to practise next."
      onArrive={(id) => {
        const a = loadAttempts();
        setAll(a);
        const n = TROPHIES.filter((t) => t.earned(a)).length;
        if (id === "case") say(n ? `${n} of ${TROPHIES.length} trophies so far.` : "The case is empty for now. Go earn the first one.");
        else if (id === "wall") say(a.length ? "Your best scores, one line each." : "Nothing on the wall yet. Do a skill or a drill first.");
        else say("Let's pick what to work on next.");
      }}
      onLeave={() => say("Keep going. I'll be here.")}
    >
      {(at, leave) => (at === "case" ? <Case all={all} earned={earned} onBack={leave} /> : at === "wall" ? <Wall all={all} onBack={leave} /> : <Coach all={all} onBack={leave} />)}
    </WalkShell>
  );
}

function Case({ all, earned, onBack }: { all: Attempt[]; earned: number; onBack: () => void }) {
  return (
    <div>
      <SheetHead title="Trophy case" sub={`${earned} of ${TROPHIES.length} earned`} onBack={onBack} />
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {TROPHIES.map((t, i) => {
          const on = t.earned(all);
          return (
            <li key={t.id} className={`flex flex-col items-center rounded-[18px] border-[2.5px] border-ink bg-white p-2.5 text-center shadow-[0_3px_0_var(--ink)] ${on ? "" : "opacity-60 grayscale"}`} style={{ transform: `rotate(${on ? (i % 2 ? 1.5 : -1.5) : 0}deg)` }}>
              <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden>
                <circle cx="23" cy="23" r="19" fill={on ? t.color : "#d9d6cc"} stroke="#1f2a3d" strokeWidth="3" />
                <path d="M23 12v22M12 23h22" stroke="#1f2a3d" strokeWidth="5" strokeLinecap="round" opacity={on ? 1 : 0.4} />
              </svg>
              <span className="mt-1 text-[13px] font-[800] leading-tight">{t.name}</span>
              <span className="mt-0.5 text-[11.5px] font-semibold leading-tight text-ink/60">{on ? "Earned" : `Locked. ${t.how}`}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Wall({ all, onBack }: { all: Attempt[]; onBack: () => void }) {
  const groups = KIND_NAMES.map((k) => ({ ...k, rows: bestOf(all, k.kind).sort((a, b) => share(b) - share(a)) })).filter((g) => g.rows.length);
  return (
    <div>
      <SheetHead title="Score wall" sub="Your best score for each skill, test and drill." onBack={onBack} />
      {groups.length === 0 ? (
        <p className="text-[14px] font-semibold">No scores yet. Finish a skill, test or drill and it shows up here.</p>
      ) : (
        <div className="rounded-[18px] border-[3px] border-ink bg-[#e6f4ee] p-3">
          {groups.map((g) => (
            <section key={g.kind} className="mb-3 last:mb-0">
              <h3 className="mb-1 flex items-center gap-2 text-[12.5px] font-[800] uppercase tracking-wide text-ink/60">
                <svg width="28" height="12" viewBox="0 0 28 12" fill="none" aria-hidden>
                  <path d="M0 6h7l2-5 4 10 3-5h12" stroke="#2f8f7a" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
                {g.name}
              </h3>
              <ul className="grid gap-1.5">
                {g.rows.map((a) => {
                  const p = Math.round(share(a) * 100);
                  return (
                    <li key={`${a.event}${a.label}`} className="text-[13px] font-[650]">
                      <div className="flex justify-between gap-3">
                        <span>
                          {a.label}
                          <span className="ml-1.5 text-[11.5px] text-ink/50">{eventBySlug(a.event).name}</span>
                        </span>
                        <span className="tabular-nums">{p}%</span>
                      </div>
                      <div className="mt-0.5 h-2.5 overflow-hidden rounded-full border-2 border-ink bg-white" role="img" aria-label={`${p} percent`}>
                        <div className="h-full" style={{ width: `${p}%`, background: p >= PASS_SHARE * 100 ? "#2f8f7a" : "#f6a6a6" }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function Coach({ all, onBack }: { all: Attempt[]; onBack: () => void }) {
  const low = (kind: Attempt["kind"]) =>
    bestOf(all, kind)
      .filter((a) => share(a) < 0.9)
      .sort((a, b) => share(a) - share(b))
      .slice(0, 3);
  const skills = low("skill");
  const drills = low("drill");
  const tests = low("test");
  const empty = !all.length;
  return (
    <div>
      <SheetHead title="Coach's desk" sub="Practise next" onBack={onBack} />
      {empty && <p className="mb-3 text-[14px] font-semibold">Nothing to go on yet. Start with a skill in the Skills Lab, or a quick drill on the ward.</p>}
      <Block title="Skills to work on" rows={skills} href="/skills" cta="Go to the Skills Lab" />
      <Block title="Topics to work on" rows={drills} href="/ward" cta="Go to the Rounds Ward" />
      <Block title="Tests to retake" rows={tests} href="/exam" cta="Go to the Exam Hall" />
      {empty && (
        <div className="flex flex-wrap gap-2">
          <Link href="/skills" className={BTN.secondary}>Skills Lab</Link>
          <Link href="/ward" className={BTN.secondary}>Rounds Ward</Link>
          <Link href="/exam" className={BTN.secondary}>Exam Hall</Link>
        </div>
      )}
    </div>
  );
}

function Block({ title, rows, href, cta }: { title: string; rows: Attempt[]; href: string; cta: string }) {
  if (!rows.length) return null;
  return (
    <div className="mb-3">
      <h3 className="text-[14px] font-[800]">{title}</h3>
      <ul className="mt-1 grid gap-1 text-[13.5px] font-[620]">
        {rows.map((a) => (
          <li key={`${a.event}${a.label}`} className="flex justify-between gap-3">
            <span>{a.label}</span>
            <span className="tabular-nums text-ink/60">{Math.round(share(a) * 100)}%</span>
          </li>
        ))}
      </ul>
      <Link href={href} className={`${BTN.soft} mt-2`}>
        {cta}
      </Link>
    </div>
  );
}
