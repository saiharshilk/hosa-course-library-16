"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { WalkShell } from "./WalkShell";
import { BTN, SheetHead, Sticker } from "@/components/ui";
import { EVENTS, eventBySlug, type Skill } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import { useCourseCards, type Card } from "@/lib/api";
import { CardFace } from "@/components/app/pages/Course";
import type { Reaction } from "./types";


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

const TYPE_NAME: Record<string, string> = {
  term: "Terms",
  definition: "Definitions",
  fact: "Facts",
  calc: "Calculations",
  abbreviation: "Abbreviations",
  wordpart: "Word parts",
  "word-part": "Word parts",
  application: "Applications",
  spelling: "Spelling",
};

/** The event's course cards. "Again" sends a card to the back of the deck. */
function Terms({ onBack, say }: { onBack: () => void; say: Say }) {
  const { profile } = useProfile();
  const cards = useCourseCards(profile?.event ?? "");
  const [kind, setKind] = useState("all");
  const [deck, setDeck] = useState<{ queue: Card[]; total: number; known: number; shown: boolean } | null>(null);
  const types = cards ? [...new Set(cards.map((c) => c.type))] : [];

  const pick = (k: string) => {
    const list = shuffle((cards ?? []).filter((c) => k === "all" || c.type === k));
    setKind(k);
    setDeck({ queue: list, total: list.length, known: 0, shown: false });
  };
  const next = (got: boolean) => {
    if (!deck) return;
    const [cur, ...rest] = deck.queue;
    if (got && !rest.length) say("That's the whole deck. Pick another filter or run it again.", "yes");
    if (!got) say("Again cards come back at the end.", "no");
    setDeck({ ...deck, queue: got ? rest : [...rest, cur], known: deck.known + (got ? 1 : 0), shown: false });
  };

  if (!cards) {
    return (
      <div>
        <SheetHead title="Term board" onBack={onBack} />
        <p className="text-[14.5px] font-semibold">Loading your course&apos;s cards.</p>
      </div>
    );
  }
  const card = deck?.queue[0];
  return (
    <div>
      <SheetHead title="Term board" sub="Cards from your event's course." onBack={onBack} />
      <div className="mb-3 flex flex-wrap gap-1.5">
        {["all", ...types].map((k) => (
          <button key={k} type="button" className={chip(kind === k && !!deck)} onClick={() => pick(k)}>
            {k === "all" ? `All (${cards.length})` : `${TYPE_NAME[k] ?? k} (${cards.filter((c) => c.type === k).length})`}
          </button>
        ))}
      </div>
      {!deck ? (
        <p className="text-[14.5px] font-semibold">Pick a deck to start.</p>
      ) : card ? (
        <>
          <p className="mb-2 text-[13px] font-semibold text-ink/60">
            {deck.known} of {deck.total} got it. {deck.queue.length} left.
          </p>
          <CardFace card={card} shown={deck.shown} onShow={() => setDeck({ ...deck, shown: true })} n={deck.known + 1} of={deck.total} />
          {deck.shown && (
            <div className="mt-3 flex justify-center gap-3">
              <button type="button" className={BTN.secondary} onClick={() => next(false)}>
                Again
              </button>
              <button type="button" className={BTN.primary} onClick={() => next(true)}>
                Got it
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="py-6 text-center">
          <Sticker color="#a6e3d3">Deck cleared</Sticker>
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
        <p className="text-[14px] font-semibold">This event&apos;s rating sheets aren&apos;t in the app yet, so there are no steps to order.</p>
      </div>
    );
  }

  if (!skill) {
    return (
      <div>
        <SheetHead title="Steps board" sub="Pick a skill. You'll order a run of its checklist steps." onBack={onBack} />
        <label className="mb-3 flex items-center gap-2 text-[13.5px] font-semibold">
          Event
          <select value={ev.slug} onChange={(e) => setEvSlug(e.target.value)} className="rounded-full border border-line bg-white px-3 py-1 font-medium">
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
              <button type="button" onClick={() => start(s)} className="flex w-full items-center justify-between gap-3 rounded-[8px] border border-line bg-white px-3 py-2 text-left text-[14px] font-medium">
                <span>{s.name}</span>
                <span className="shrink-0 text-[12.5px] text-muted">{s.steps.length} steps</span>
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
          <motion.li key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 rounded-[8px] border border-line bg-mint px-3 py-1.5 text-[13.5px] font-medium">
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
              <button key={p.idx} type="button" onClick={() => tap(p)} className={`rounded-[8px] border border-line px-3 py-2 text-left text-[13.5px] font-medium ${flash === p.idx ? "bg-blush" : "bg-white"}`}>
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
