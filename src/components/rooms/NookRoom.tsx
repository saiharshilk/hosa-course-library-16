"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { WalkShell } from "./WalkShell";
import { BTN, Flashcard, SheetHead, Sticker } from "@/components/ui";
import { EVENTS, eventBySlug, type Skill } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import { TERMS } from "@/lib/mock/terms";
import type { Term } from "@/lib/mock/types";
import type { Reaction } from "./types";

const KINDS: { id: Term["kind"] | "all"; name: string }[] = [
  { id: "all", name: "All" },
  { id: "prefix", name: "Prefixes" },
  { id: "suffix", name: "Suffixes" },
  { id: "root", name: "Roots" },
  { id: "word", name: "Words" },
  { id: "abbreviation", name: "Abbreviations" },
];

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const randInt = (n: number) => Math.floor(Math.random() * n);
const chip = (on: boolean) => `${BTN.soft} ${on ? "!bg-butter" : ""}`;

export function NookRoom() {
  const [says, setSays] = useState<React.ReactNode>("Pick a board and I'll quiz you. Say the answer out loud before you flip.");
  const [talking, setTalking] = useState(false);
  const [reaction, setReaction] = useState<Reaction>(null);
  const say = (t: React.ReactNode, r?: "yes" | "no") => {
    setSays(t);
    setTalking(true);
    setTimeout(() => setTalking(false), 1600);
    if (r) setReaction({ kind: r, at: Date.now() });
  };

  return (
    <WalkShell
      room="nook"
      says={says}
      talking={talking}
      reaction={reaction}
      hint="Walk up to the term board for flashcards, or the steps board to put a skill in order."
      onArrive={(id) => say(id === "terms" ? "Term board. Say it, then flip." : "Steps board. Tap the steps in the order you'd do them.")}
      onLeave={() => say("Nice. Come back any time.")}
    >
      {(at, leave) => (at === "terms" ? <Terms onBack={leave} say={say} /> : <Steps onBack={leave} say={say} />)}
    </WalkShell>
  );
}

type Say = (t: React.ReactNode, r?: "yes" | "no") => void;

function Terms({ onBack, say }: { onBack: () => void; say: Say }) {
  const [kind, setKind] = useState<Term["kind"] | "all">("all");
  const [queue, setQueue] = useState<Term[]>(() => [...TERMS]);
  const [total, setTotal] = useState(TERMS.length);
  const [known, setKnown] = useState(0);
  const [round, setRound] = useState(0);

  const pick = (k: Term["kind"] | "all") => {
    const list = shuffle(TERMS.filter((t) => k === "all" || t.kind === k));
    setKind(k);
    setQueue(list);
    setTotal(list.length);
    setKnown(0);
    setRound((r) => r + 1);
  };
  const next = (got: boolean) => {
    const [cur, ...rest] = queue;
    if (got) {
      setKnown((k) => k + 1);
      setQueue(rest);
      if (!rest.length) say("That's the whole deck. Pick another filter or run it again.", "yes");
    } else {
      setQueue([...rest, cur]);
      say("Again cards come back at the end.", "no");
    }
    setRound((r) => r + 1);
  };
  const card = queue[0];

  return (
    <div>
      <SheetHead title="Term board" sub="Placeholder practice terms, not an official list." onBack={onBack} />
      <div className="mb-3 flex flex-wrap gap-1.5">
        {KINDS.map((k) => (
          <button key={k.id} type="button" className={chip(kind === k.id)} onClick={() => pick(k.id)}>
            {k.name}
          </button>
        ))}
      </div>
      {card ? (
        <>
          <p className="mb-2 text-[13px] font-[750] text-ink/60">
            {known} of {total} got it. {queue.length} left.
          </p>
          <Flashcard key={`${card.term}-${round}`} front={card.term} back={<span>{card.meaning}<span className="mt-2 block text-[12px] font-[800] uppercase text-ink/45">{card.kind}</span></span>} color="#c9bff0" />
          <div className="mt-3 flex justify-center gap-3">
            <button type="button" className={BTN.secondary} onClick={() => next(false)}>
              Again
            </button>
            <button type="button" className={BTN.primary} onClick={() => next(true)}>
              Got it
            </button>
          </div>
        </>
      ) : (
        <div className="py-6 text-center">
          <Sticker color="#a6e3d3">{total ? "Deck cleared" : "No cards here yet"}</Sticker>
          <div className="mt-4">
            <button type="button" className={BTN.primary} onClick={() => pick(kind)}>
              Go again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface Piece {
  idx: number;
  text: string;
}

function Steps({ onBack, say }: { onBack: () => void; say: Say }) {
  const { profile } = useProfile();
  const withSkills = useMemo(() => EVENTS.filter((e) => e.skills.some((s) => s.steps.length >= 3)), []);
  const [evSlug, setEvSlug] = useState<string | null>(null);
  const slug = evSlug ?? (withSkills.some((e) => e.slug === profile?.event) ? profile!.event : withSkills[0]?.slug);
  const ev = slug ? eventBySlug(slug) : null;
  const skills = ev ? ev.skills.filter((s) => s.steps.length >= 3) : [];

  const [skill, setSkill] = useState<Skill | null>(null);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const [flash, setFlash] = useState<number | null>(null);

  const start = (s: Skill) => {
    const n = Math.min(s.steps.length, 5 + randInt(4));
    const from = randInt(s.steps.length - n + 1);
    const list = s.steps.slice(from, from + n).map((st, i) => ({ idx: from + i, text: st.text }));
    setSkill(s);
    setPieces(shuffle(list));
    setPlaced([]);
    setSlips(0);
    say("Which step comes first? Tap them in order.");
  };
  const order = pieces.map((p) => p.idx).sort((a, b) => a - b);
  const done = skill && placed.length === pieces.length && pieces.length > 0;

  const tap = (p: Piece) => {
    if (placed.includes(p.idx) || done) return;
    if (p.idx === order[placed.length]) {
      const np = [...placed, p.idx];
      setPlaced(np);
      if (np.length === pieces.length && skill && ev) {
        const got = Math.max(0, pieces.length - slips);
        saveAttempt({ kind: "steps", event: ev.slug, label: skill.name, got, of: pieces.length });
        say(slips === 0 ? "Perfect order, no slips." : `All in order, with ${slips} slip${slips === 1 ? "" : "s"}.`, slips === 0 ? "yes" : undefined);
      }
    } else {
      setSlips((s) => s + 1);
      setFlash(p.idx);
      setTimeout(() => setFlash(null), 500);
      say("Not that one yet. What happens first?", "no");
    }
  };

  if (!ev || !skills.length) {
    return (
      <div>
        <SheetHead title="Steps board" onBack={onBack} />
        <p className="text-[14px] font-semibold">No skill checklists are converted yet, so there are no steps to order.</p>
      </div>
    );
  }

  if (!skill) {
    return (
      <div>
        <SheetHead title="Steps board" sub="Pick a skill. You'll order a run of its checklist steps." onBack={onBack} />
        <label className="mb-3 flex items-center gap-2 text-[13.5px] font-[750]">
          Event
          <select value={ev.slug} onChange={(e) => setEvSlug(e.target.value)} className="rounded-full border-[2.5px] border-ink bg-white px-3 py-1 font-[700]">
            {withSkills.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name}
              </option>
            ))}
          </select>
        </label>
        <ul className="grid gap-2">
          {skills.map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => start(s)} className="flex w-full items-center justify-between gap-3 rounded-[16px] border-[2.5px] border-ink bg-white px-3 py-2 text-left text-[14px] font-[700] shadow-[0_3px_0_var(--ink)] active:translate-y-0.5 active:shadow-none">
                <span>{s.name}</span>
                <span className="shrink-0 text-[12.5px] text-ink/55">{s.steps.length} steps</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div>
      <SheetHead title={skill.name} sub={`Step ${Math.min(placed.length + 1, pieces.length)} of ${pieces.length}. Slips: ${slips}`} onBack={onBack} />
      <ol className="mb-3 grid gap-1.5">
        {placed.map((i, n) => (
          <motion.li key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 rounded-[14px] border-2 border-ink bg-mint px-3 py-1.5 text-[13.5px] font-[650]">
            <span className="text-ink/50">{n + 1}.</span>
            {skill.steps[i].text}
          </motion.li>
        ))}
      </ol>
      {!done && (
        <div className="grid gap-1.5">
          {pieces
            .filter((p) => !placed.includes(p.idx))
            .map((p) => (
              <button key={p.idx} type="button" onClick={() => tap(p)} className={`rounded-[14px] border-[2.5px] border-ink px-3 py-2 text-left text-[13.5px] font-[650] shadow-[0_3px_0_var(--ink)] active:translate-y-0.5 active:shadow-none ${flash === p.idx ? "bg-blush" : "bg-white"}`}>
                {p.text}
              </button>
            ))}
        </div>
      )}
      {done && (
        <div className="mt-2 flex items-center justify-between gap-3">
          <Sticker color={slips === 0 ? "#a6e3d3" : "#fbe38a"}>
            {Math.max(0, pieces.length - slips)} / {pieces.length} first try
          </Sticker>
          <div className="flex gap-2">
            <button type="button" className={BTN.secondary} onClick={() => setSkill(null)}>
              Pick another
            </button>
            <button type="button" className={BTN.primary} onClick={() => start(skill)}>
              Go again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
