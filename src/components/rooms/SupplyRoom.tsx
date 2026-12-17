"use client";

import { useMemo, useState } from "react";
import { WalkShell } from "./WalkShell";
import { BTN, SheetHead, Sticker, Timer } from "@/components/ui";
import { EQUIPMENT_NAMES, EVENTS, eventBySlug, type Skill } from "@/lib/hosa-config";
import { CardFace } from "@/components/app/pages/Course";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import type { Reaction } from "./types";


const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const norm = (s: string) => s.trim().toLowerCase();
const chip = (on: boolean) => `${BTN.soft} ${on ? "!bg-butter" : ""}`;

type Say = (t: React.ReactNode, r?: "yes" | "no") => void;

export function SupplyRoom() {
  const [says, setSays] = useState<React.ReactNode>("Know your kit. Walk up to the shelves to pick items, or the crash cart for flashcards.");
  const [talking, setTalking] = useState(false);
  const [reaction, setReaction] = useState<Reaction>(null);
  const say: Say = (t, r) => {
    setSays(t);
    setTalking(true);
    setTimeout(() => setTalking(false), 1600);
    if (r) setReaction({ kind: r, at: Date.now() });
  };

  return (
    <WalkShell
      room="supply"
      says={says}
      talking={talking}
      reaction={reaction}
      hint="Shelves: pick every item a skill needs in 60 seconds. Crash cart: equipment flashcards."
      onArrive={(id) => say(id === "shelves" ? "Pick a skill, then grab what it needs and nothing else." : "Crash cart. Name what the skill needs, then flip to check.")}
      onLeave={() => say("Stock check done. See you next shift.")}
    >
      {(at, leave) => (at === "shelves" ? <Shelves onBack={leave} say={say} /> : <Cart onBack={leave} say={say} />)}
    </WalkShell>
  );
}

function Shelves({ onBack, say }: { onBack: () => void; say: Say }) {
  const { profile } = useProfile();
  const [skill, setSkill] = useState<{ skill: Skill; event: string } | null>(null);
  const [items, setItems] = useState<string[]>([]);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [phase, setPhase] = useState<"pick" | "play" | "result">("pick");
  const [run, setRun] = useState(0);
  const [result, setResult] = useState({ right: 0, wrong: 0, missed: [] as string[] });

  const list = useMemo(() => {
    const own = profile?.event;
    const all = EVENTS.flatMap((e) => e.skills.map((s) => ({ skill: s, event: e.slug, eventName: e.name })));
    return all.sort((a, b) => Number(b.event === own) - Number(a.event === own));
  }, [profile?.event]);
  const withGear = list.filter((x) => x.skill.equipment.length > 0);
  const ownEmpty = !!profile && !list.some((x) => x.event === profile.event && x.skill.equipment.length > 0);

  const start = (s: { skill: Skill; event: string }) => {
    const need = s.skill.equipment;
    const needSet = new Set(need.map(norm));
    const pool = EQUIPMENT_NAMES.filter((n) => !needSet.has(norm(n)));
    const extra = shuffle(pool).slice(0, Math.min(Math.max(4, need.length), 8));
    setSkill(s);
    setItems(shuffle([...need, ...extra]));
    setPicked(new Set());
    setPhase("play");
    setRun((r) => r + 1);
    say(`Go. Pick what ${s.skill.name.toLowerCase()} needs.`);
  };
  const finish = () => {
    if (!skill) return;
    const need = new Set(skill.skill.equipment.map(norm));
    let right = 0;
    let wrong = 0;
    picked.forEach((p) => (need.has(norm(p)) ? right++ : wrong++));
    const missed = skill.skill.equipment.filter((n) => !picked.has(n));
    setResult({ right, wrong, missed });
    const got = Math.max(0, right - wrong);
    saveAttempt({ kind: "supply", event: skill.event, label: skill.skill.name, got, of: need.size });
    setPhase("result");
    say(wrong === 0 && !missed.length ? "Full kit, nothing extra." : "Check what you missed on the sheet.", wrong === 0 && !missed.length ? "yes" : "no");
  };
  const toggle = (n: string) =>
    setPicked((p) => {
      const q = new Set(p);
      if (q.has(n)) q.delete(n);
      else q.add(n);
      return q;
    });

  if (phase === "pick" || !skill) {
    return (
      <div>
        <SheetHead title="Supply shelves" sub="Pick a skill. Your event comes first." onBack={onBack} />
        {ownEmpty && (
          <p className="mb-3 rounded-[8px] border border-line bg-butter px-3 py-2 text-[13.5px] font-medium">
            The equipment list for your event&apos;s skills isn&apos;t in yet. These skills have one.
          </p>
        )}
        {withGear.length === 0 ? (
          <p className="text-[14px] font-semibold">No skill has an equipment list yet. Try the crash cart for flashcards.</p>
        ) : (
          <ul className="grid gap-2">
            {withGear.map((x) => (
              <li key={`${x.event}-${x.skill.id}`}>
                <button type="button" onClick={() => start(x)} className="flex w-full items-center justify-between gap-3 rounded-[8px] border border-line bg-white px-3 py-2 text-left text-[14px] font-medium">
                  <span>
                    {x.skill.name}
                    <span className="block text-[12px] font-semibold text-muted">{x.eventName}</span>
                  </span>
                  <span className="shrink-0 text-[12.5px] text-muted">{x.skill.equipment.length} items</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  const need = new Set(skill.skill.equipment.map(norm));
  return (
    <div>
      <SheetHead title={skill.skill.name} sub={phase === "play" ? `${picked.size} picked. Pick every item it needs.` : `${eventBySlug(skill.event).name}`} onBack={onBack} />
      {phase === "play" && (
        <div className="mb-3 flex items-center justify-between gap-3">
          <Timer key={run} seconds={60} onDone={finish} />
          <button type="button" className={BTN.primary} onClick={finish}>
            Check my picks
          </button>
        </div>
      )}
      {phase === "result" && (
        <div className="mb-3">
          <Sticker color={result.wrong === 0 && !result.missed.length ? "#a6e3d3" : "#fbe38a"}>
            {result.right} right, {result.wrong} wrong
          </Sticker>
          {result.missed.length > 0 && <p className="mt-2 text-[13.5px] font-medium">You missed: {result.missed.join(", ")}.</p>}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        {items.map((n) => {
          const on = picked.has(n);
          const state = phase === "result" ? (need.has(norm(n)) ? (on ? "bg-mint" : "bg-butter") : on ? "bg-blush" : "opacity-50") : on ? "bg-sky" : "bg-white";
          return (
            <button key={n} type="button" disabled={phase === "result"} aria-pressed={on} onClick={() => toggle(n)} className={`rounded-[8px] border border-line px-3 py-2 text-left text-[13.5px] font-medium disabled:cursor-default ${state}`}>
              {n}
            </button>
          );
        })}
      </div>
      {phase === "result" && (
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" className={BTN.secondary} onClick={() => setPhase("pick")}>
            Pick another
          </button>
          <button type="button" className={BTN.primary} onClick={() => start(skill)}>
            Go again
          </button>
        </div>
      )}
    </div>
  );
}

/** Equipment flashcards from the rating sheets: a skill on the front, the equipment it needs on the back. */
function Cart({ onBack, say }: { onBack: () => void; say: Say }) {
  const { profile } = useProfile();
  const own = profile?.event;
  const all = EVENTS.flatMap((e) =>
    e.skills
      .filter((s) => s.equipment.length > 0)
      .map((s) => ({ id: `${e.slug}-${s.id}`, event: e.slug, front: `${s.code} ${s.name} (${e.name})`, back: s.equipment.join(", "), type: "equipment", topic: "", unit: "", level: 0 })),
  );
  const ownHas = all.some((c) => c.event === own);
  const [mine, setMine] = useState(ownHas);
  const [deck, setDeck] = useState(() => shuffle(all.filter((c) => !ownHas || c.event === own)));
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const pick = (onlyMine: boolean) => {
    setMine(onlyMine);
    setDeck(shuffle(all.filter((c) => !onlyMine || c.event === own)));
    setI(0);
    setShown(false);
  };
  const card = deck[i];
  const step = (d: number) => {
    setI((x) => (x + d + deck.length) % deck.length);
    setShown(false);
    if (d > 0) say("Next skill.");
  };
  return (
    <div>
      <SheetHead title="Crash cart" sub="What each skill needs, from its rating sheet." onBack={onBack} />
      <div className="mb-3 flex flex-wrap gap-1.5">
        {ownHas && (
          <button type="button" className={chip(mine)} onClick={() => pick(true)}>
            Your event
          </button>
        )}
        <button type="button" className={chip(!mine)} onClick={() => pick(false)}>
          All events
        </button>
      </div>
      {!ownHas && own && <p className="mb-2 text-[13px] font-semibold text-ink/60">Your event&apos;s rating sheets don&apos;t list equipment, so these are other events&apos; skills.</p>}
      {card ? (
        <>
          <CardFace card={card} shown={shown} onShow={() => setShown(true)} n={i + 1} of={deck.length} />
          <div className="mt-3 flex justify-center gap-3">
            <button type="button" className={BTN.secondary} onClick={() => step(-1)}>
              Back
            </button>
            <button type="button" className={BTN.primary} onClick={() => step(1)}>
              Next
            </button>
          </div>
        </>
      ) : (
        <p className="text-[14px] font-semibold">No rating sheet lists equipment yet.</p>
      )}
    </div>
  );
}
