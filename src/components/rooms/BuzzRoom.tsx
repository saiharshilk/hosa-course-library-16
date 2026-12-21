"use client";

const stamp = () => Date.now();

import { useEffect, useMemo, useRef, useState } from "react";
import { WalkShell } from "./WalkShell";
import type { Reaction } from "./types";
import { BTN, SheetHead, Sticker } from "@/components/ui";
import { bandOf } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import { shuffle, type Question } from "@/lib/practice";
import { useCourse, useCourseCards, type Card } from "@/lib/api";

/** One round: the host reads `meaning`, and `term` is the right one of `choices`. */
interface Term { term: string; meaning: string; choices: string[] }

/** "What is X?", "Define X?", or "What does X mean / stand for?" (not "What does X do?", which isn't a term). */
const TERM_FRONT = /^(?:what (?:is|are) (?:an? |the )?(.+?)|define (.+?)|what does (?:the )?(?:word part |abbreviation |term |symbol )?(.+?) (?:mean|stand for(?: in this unit)?))\?$/i;
const termOf = (front: string) => {
  const m = TERM_FRONT.exec(front.trim());
  return m ? (m[1] ?? m[2] ?? m[3]) : "";
};
/** Card types that hold one term and its meaning (courses name them differently). */
const TERM_TYPES = new Set(["term", "abbreviation", "wordpart", "word-part", "definition"]);
/** Below this many term cards, a course's buzzer uses its questions instead. */
const MIN_TERMS = 20;

/** Clues from the event's course: its term cards (meaning, then pick the term) when it has enough, else its questions. */
function buildClues(cards: Card[], questions: Question[]): { termMode: boolean; clues: Term[] } {
  const terms = cards
    .filter((c) => TERM_TYPES.has(c.type))
    .map((c) => ({ term: termOf(c.front), meaning: c.back }))
    .filter((t) => t.term && t.term.length <= 40); // longer captures are questions ("What are the four groups ...?"), not terms
  if (terms.length >= MIN_TERMS) {
    return { termMode: true, clues: terms.map((t) => ({ ...t, choices: [t.term, ...shuffle(terms.filter((o) => o.term !== t.term)).slice(0, 3).map((o) => o.term)] })) };
  }
  return { termMode: false, clues: questions.map((q) => ({ term: q.options[q.answer], meaning: q.q, choices: [...q.options] })) };
}

const ROUNDS = 10;
const MS_PER_CHAR = 38;
const GRACE_MS = 5000;
const BOTS = ["Bot Mo", "Bot Ana"] as const;

type Phase = "idle" | "read" | "botbuzz" | "pick" | "reveal" | "done";
type Scores = { you: number; "Bot Mo": number; "Bot Ana": number };
const ZERO: Scores = { you: 0, "Bot Mo": 0, "Bot Ana": 0 };

interface BotPlan {
  name: (typeof BOTS)[number];
  at: number; // ms into the read, Infinity = sits this one out
  correct: boolean;
}

export function BuzzRoom() {
  const { profile } = useProfile();
  const course = useCourse(profile?.event ?? "");
  const cards = useCourseCards(profile?.event ?? "");
  const ready = course.status === "ready";
  const { termMode, clues } = useMemo(() => (ready && cards ? buildClues(cards, course.questions) : { termMode: false, clues: [] }), [ready, cards, course.questions]);
  const [spot, setSpot] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [deck, setDeck] = useState<Term[]>([]);
  const [round, setRound] = useState(0);
  const [chars, setChars] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [blocked, setBlocked] = useState<string | null>(null); // a bot's wrong guess, not offered on a steal
  const [scores, setScores] = useState<Scores>(ZERO);
  const [note, setNote] = useState("");
  const [reaction, setReaction] = useState<Reaction>(null);
  const [buzzAt, setBuzzAt] = useState(0);
  const plans = useRef<BotPlan[]>([]);
  const elapsed = useRef(0);

  const term = deck[round];
  const meaning = term?.meaning ?? "";

  const makeOptions = (t: Term) => shuffle(t.choices);

  const startRound = (d: Term[], r: number) => {
    const t = d[r];
    const span = t.meaning.length * MS_PER_CHAR;
    plans.current = BOTS.map((name) => ({
      name,
      at: Math.random() < 0.25 ? Infinity : span * (0.4 + Math.random() * 1.1),
      correct: Math.random() < 0.6,
    }));
    elapsed.current = 0;
    setRound(r);
    setChars(0);
    setBlocked(null);
    setOptions(makeOptions(t));
    setNote("");
    setPhase("read");
  };

  const begin = () => {
    const d = shuffle(clues).slice(0, ROUNDS);
    if (d.length === 0) return;
    setDeck(d);
    setScores(ZERO);
    startRound(d, 0);
  };

  const finishRound = (who: keyof Scores | null, text: string) => {
    if (who) setScores((s) => ({ ...s, [who]: s[who] + 1 }));
    setNote(text);
    setPhase("reveal");
  };

  const next = () => {
    if (round + 1 >= deck.length) {
      const got = scores.you;
      saveAttempt({ kind: "buzz", event: profile?.event ?? "general", label: "Terminology buzzer", got, of: deck.length });
      setPhase("done");
    } else startRound(deck, round + 1);
  };

  // reading clock: types the meaning out, lets the bots buzz, ends the round if nobody does
  useEffect(() => {
    if (phase !== "read" || !term) return;
    const id = setInterval(() => {
      elapsed.current += 40;
      const ms = elapsed.current;
      setChars(Math.min(term.meaning.length, Math.floor(ms / MS_PER_CHAR)));
      const bot = plans.current.find((b) => ms >= b.at);
      if (bot) {
        plans.current = plans.current.filter((b) => b !== bot);
        clearInterval(id);
        setChars(term.meaning.length);
        setNote(`${bot.name} buzzed in.`);
        setPhase("botbuzz");
        setTimeout(() => {
          if (bot.correct) {
            setReaction({ kind: "no", at: stamp() });
            finishRound(bot.name, `${bot.name} got it: ${term.term}.`);
          } else {
            const wrong = makeOptions(term).find((o) => o !== term.term) ?? null;
            setBlocked(wrong);
            setNote(`${bot.name} missed. Steal it.`);
            setPhase("pick");
          }
        }, 1100);
        return;
      }
      if (ms > term.meaning.length * MS_PER_CHAR + GRACE_MS) {
        clearInterval(id);
        finishRound(null, `Nobody buzzed. It was ${term.term}.`);
      }
    }, 40);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, round]);

  const buzz = () => {
    if (phase !== "read") return;
    setBuzzAt(performance.now());
    setChars(meaning.length);
    setNote("You buzzed.");
    setPhase("pick");
  };
  const buzzRef = useRef(buzz);
  useEffect(() => {
    buzzRef.current = buzz;
  });

  useEffect(() => {
    if (spot !== "podium") return;
    const f = (e: KeyboardEvent) => {
      if (e.code === "Space" && !(e.target instanceof HTMLElement && e.target.closest("button, input, select"))) {
        e.preventDefault();
        buzzRef.current();
      }
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [spot]);

  const choose = (o: string) => {
    if (phase !== "pick" || !term) return;
    const ok = o === term.term;
    setReaction({ kind: ok ? "yes" : "no", at: stamp() });
    finishRound(ok ? "you" : null, ok ? `Yes, ${term.term}.` : `Not quite. It was ${term.term}.`);
  };

  const says = (() => {
    if (phase === "read") return meaning.slice(0, chars) || "...";
    if (phase === "botbuzz") return note;
    if (phase === "pick") return termMode ? "Which term is it?" : "Which answer is it?";
    if (phase === "reveal") return note;
    if (phase === "done") return `That is ${scores.you} of ${deck.length}. Well played.`;
    return spot === "podium" ? `Ten ${termMode ? "terms" : "questions"}. Buzz when you know it. Ready when you are.` : "Step up to the podium when you are ready.";
  })();

  const reset = () => {
    setPhase("idle");
    setSpot(null);
  };

  return (
    <WalkShell
      room="buzz"
      says={says}
      talking={phase === "read" && chars < meaning.length}
      reaction={reaction}
      buzzAt={buzzAt}
      hint={<div>Walk up to the buzzer podium. Press Space or the big red button when you know the term.</div>}
      onArrive={(id) => {
        setSpot(id);
        setPhase("idle");
      }}
      onLeave={reset}
    >
      {(_, leave) => (
        <div>
          <SheetHead title="Buzzer podium" sub={phase === "idle" || phase === "done" ? (termMode ? "Key terms from your event's course" : "Questions from your event's course") : `Round ${round + 1} of ${deck.length}`} onBack={leave} />
          <Board scores={scores} />
          {phase === "idle" && (
            <div className="mt-3">
              <p className="text-[14px] font-semibold">
                {clues.length === 0
                  ? course.status === "none" ? "Your course couldn't be loaded. Check your connection and reload the page." : "Loading your course."
                  : termMode
                    ? "The host reads a meaning. Buzz first, then pick the term from four. Bot Mo and Bot Ana will try to beat you."
                    : "The host reads a question. Buzz first, then pick the answer from four. Bot Mo and Bot Ana will try to beat you."}
              </p>
              <button type="button" className={`${BTN.primary} mt-3`} onClick={begin} disabled={clues.length === 0}>
                Start the game
              </button>
            </div>
          )}
          {phase === "read" && (
            <button type="button" onClick={buzz} aria-label="Buzz" className="mx-auto mt-4 grid h-24 w-24 place-items-center rounded-full border border-line bg-coral text-[16px] font-semibold text-cream active:translate-y-1">
              Buzz
            </button>
          )}
          {phase === "read" && <p className="mt-2 text-center text-[12.5px] font-semibold text-muted">Or press Space</p>}
          {phase === "botbuzz" && <p className="mt-3 text-[14.5px] font-semibold">{note}</p>}
          {phase === "pick" && (
            <div className="mt-3">
              <p className="text-[14px] font-semibold">{note}</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {options.map((o) => (
                  <button key={o} type="button" disabled={o === blocked} onClick={() => choose(o)} className="rounded-[8px] border border-line bg-white px-3 py-2 text-left text-[14.5px] font-medium disabled:opacity-40">
                    {o}
                  </button>
                ))}
              </div>
            </div>
          )}
          {phase === "reveal" && (
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-[14.5px] font-semibold">{note}</p>
              <button type="button" className={BTN.primary} onClick={next} autoFocus>
                {round + 1 >= deck.length ? "See results" : "Next"}
              </button>
            </div>
          )}
          {phase === "done" && (
            <div className="mt-3">
              <Sticker color={bandOf(scores.you / Math.max(1, deck.length)).color}>
                You: {scores.you} of {deck.length}
              </Sticker>
              <p className="mt-3 text-[14px] font-semibold">
                {scores.you >= scores["Bot Mo"] && scores.you >= scores["Bot Ana"] ? "You led the board." : "A bot edged you out. Go again."}
              </p>
              <button type="button" className={`${BTN.primary} mt-3`} onClick={begin}>
                Play again
              </button>
            </div>
          )}
        </div>
      )}
    </WalkShell>
  );
}

function Board({ scores }: { scores: Scores }) {
  const rows: [string, number][] = [
    ["You", scores.you],
    ["Bot Mo", scores["Bot Mo"]],
    ["Bot Ana", scores["Bot Ana"]],
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {rows.map(([n, s]) => (
        <span key={n} className="rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold tabular-nums">
          {n} {s}
        </span>
      ))}
    </div>
  );
}
