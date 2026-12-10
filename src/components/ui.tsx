"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { bandOf, PASS_SHARE, type Skill } from "@/lib/hosa-config";

/* Shared drawn-on-paper UI: buttons, cards, sticker headline, timer, flashcard, checklist. */

const press = "transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50 disabled:pointer-events-none";

export const BTN = {
  primary: `inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-coral px-5 py-2.5 text-[15px] font-[800] text-cream shadow-[0_4px_0_var(--ink)] ${press}`,
  secondary: `inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-cream px-5 py-2.5 text-[15px] font-[780] text-ink shadow-[0_4px_0_var(--ink)] ${press}`,
  soft: `inline-flex items-center justify-center gap-2 rounded-full border-[2.5px] border-ink bg-white px-3.5 py-1.5 text-[13.5px] font-[750] text-ink shadow-[0_3px_0_var(--ink)] ${press}`,
};

export const CARD = "rounded-[22px] border-[3px] border-ink bg-cream shadow-[0_5px_0_var(--ink)]";

/** A tilted sticker headline. */
export function Sticker({ children, color = "#fbe38a", tilt = -2, className = "" }: { children: React.ReactNode; color?: string; tilt?: number; className?: string }) {
  return (
    <span className={`display inline-block rounded-[14px] border-[3px] border-ink px-3 py-1 shadow-[0_4px_0_var(--ink)] ${className}`} style={{ background: color, transform: `rotate(${tilt}deg)` }}>
      {children}
    </span>
  );
}

/** Step back from a spot: always available in a bottom sheet. */
export function StepBack({ onClick, label = "Step back" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} className={BTN.soft}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M14 8H3M7 3.5 2.5 8 7 12.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  );
}

/** Sheet header: title on the left, step back on the right. */
export function SheetHead({ title, sub, onBack }: { title: React.ReactNode; sub?: React.ReactNode; onBack: () => void }) {
  return (
    <div className="mb-3 flex items-start justify-between gap-3">
      <div>
        <h2 className="display text-[19px] leading-tight">{title}</h2>
        {sub && <p className="mt-0.5 text-[13.5px] font-semibold text-ink/60">{sub}</p>}
      </div>
      <StepBack onClick={onBack} />
    </div>
  );
}

/** Counts down from `seconds`; calls onDone at zero. Drawn like a monitor readout. */
export function Timer({ seconds, running = true, onDone, className = "" }: { seconds: number; running?: boolean; onDone?: () => void; className?: string }) {
  const [left, setLeft] = useState(seconds);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);
  useEffect(() => {
    if (!running) return;
    const end = Date.now() + left * 1000;
    const id = setInterval(() => {
      const l = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) {
        clearInterval(id);
        done.current?.();
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  const m = Math.floor(left / 60);
  const s = left % 60;
  const low = left <= Math.min(60, seconds * 0.15);
  return (
    <span
      role="timer"
      aria-label={`${m} minutes ${s} seconds left`}
      className={`inline-flex items-center gap-1.5 rounded-full border-[2.5px] border-ink px-3 py-1 font-[800] tabular-nums shadow-[0_3px_0_var(--ink)] ${low ? "bg-blush" : "bg-mint"} ${className}`}
    >
      <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden fill="none">
        <path d="M0 6h4l2-4 3 8 2-4h5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      {m}:{String(s).padStart(2, "0")}
    </span>
  );
}

/** A card that flips: front, then back. Space or Enter flips it. */
export function Flashcard({ front, back, color = "#a6e3d3" }: { front: React.ReactNode; back: React.ReactNode; color?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label={flipped ? "Show the term" : "Show the answer"}
      className="relative block h-48 w-full [perspective:900px]"
    >
      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" animate={{ rotateY: flipped ? 180 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
        <div className={`${CARD} absolute inset-0 flex items-center justify-center p-5 text-center [backface-visibility:hidden]`} style={{ background: color }}>
          <div className="display text-[22px] leading-tight">{front}</div>
        </div>
        <div className={`${CARD} absolute inset-0 flex items-center justify-center p-5 text-center text-[15.5px] font-semibold [backface-visibility:hidden] [transform:rotateY(180deg)]`}>{back}</div>
      </motion.div>
      <span className="mt-2 block text-[12px] font-semibold text-ink/50">Tap to flip</span>
    </button>
  );
}

/** Multiple choice: four answers, the reason after you pick. */
export function Choice({ q, options, answer, why, onDone }: { q: string; options: string[]; answer: number; why?: string; onDone: (right: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div>
      <p className="text-[16.5px] font-[750] leading-snug">{q}</p>
      <div className="mt-3 grid gap-2">
        {options.map((o, i) => {
          const state = picked === null ? "" : i === answer ? "bg-mint" : i === picked ? "bg-blush" : "opacity-60";
          return (
            <button
              key={i}
              type="button"
              disabled={picked !== null}
              onClick={() => setPicked(i)}
              className={`flex items-center gap-3 rounded-[16px] border-[2.5px] border-ink bg-white px-3 py-2 text-left text-[14.5px] font-[650] shadow-[0_3px_0_var(--ink)] disabled:cursor-default ${state}`}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink text-[12px] font-[800]">{"ABCD"[i]}</span>
              {o}
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {picked !== null && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex items-end justify-between gap-3">
            <p className="text-[14px] font-semibold text-ink/75">
              <b>{picked === answer ? "Right." : "Not quite."}</b> {why}
            </p>
            <button type="button" className={BTN.primary} onClick={() => onDone(picked === answer)} autoFocus>
              Next
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The checklist rating sheet: tick each step as you perform it, then see the score. */
export function ChecklistForm({ skill, onScore }: { skill: Skill; onScore: (got: number, missed: number[]) => void }) {
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const got = skill.steps.reduce((a, s, i) => a + (ticked.has(i) ? s.points : 0), 0);
  const toggle = (i: number) =>
    setTicked((t) => {
      const n = new Set(t);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  return (
    <div>
      <ol className="grid gap-1.5">
        {skill.steps.map((s, i) => (
          <li key={i}>
            <label className={`flex cursor-pointer items-start gap-3 rounded-[14px] border-2 border-ink/80 px-3 py-2 text-[14px] font-[620] ${ticked.has(i) ? "bg-mint" : "bg-white"}`}>
              <input type="checkbox" checked={ticked.has(i)} onChange={() => toggle(i)} className="mt-0.5 h-4 w-4 accent-[#1f2a3d]" />
              <span className="flex-1">
                {s.text}
                {s.critical && <span className="ml-2 rounded-full bg-blush px-2 text-[11px] font-[800]">critical</span>}
                {s.judgeNote && <span className="mt-0.5 block text-[12.5px] italic text-ink/55">{s.judgeNote}</span>}
              </span>
              <span className="shrink-0 tabular-nums text-ink/60">{s.points}</span>
            </label>
          </li>
        ))}
      </ol>
      <div className="sticky bottom-0 mt-3 flex items-center justify-between gap-3 bg-cream pt-2">
        <span className="font-[800] tabular-nums">
          {got} / {skill.totalPoints} points
        </span>
        <button
          type="button"
          className={BTN.primary}
          onClick={() =>
            onScore(
              got,
              skill.steps.map((_, i) => i).filter((i) => !ticked.has(i)),
            )
          }
        >
          I&apos;m done
        </button>
      </div>
    </div>
  );
}

/** The score card after a checklist: band, cleared or not, missed steps. */
export function ScoreCard({ skill, got, missed }: { skill: Skill; got: number; missed: number[] }) {
  const share = skill.totalPoints ? got / skill.totalPoints : 0;
  const band = bandOf(share);
  const missedCritical = missed.filter((i) => skill.steps[i]?.critical);
  return (
    <div>
      <motion.div initial={{ scale: 0.8, rotate: -4, opacity: 0 }} animate={{ scale: 1, rotate: -2, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="inline-block">
        <Sticker color={band.color}>
          {Math.round(share * 100)}% {band.label.toLowerCase()}
        </Sticker>
      </motion.div>
      <p className="mt-3 text-[14.5px] font-semibold">
        {got} of {skill.totalPoints} points. {share >= PASS_SHARE ? "That clears the 70% mark." : `You need ${Math.ceil(skill.totalPoints * PASS_SHARE)} to clear 70%.`}
        {missedCritical.length > 0 && " You missed a critical step, so work on that first."}
      </p>
      {missed.length > 0 && (
        <>
          <h3 className="mt-3 text-[14px] font-[800]">Steps to practise</h3>
          <ul className="mt-1 grid gap-1 text-[13.5px] font-[600] text-ink/80">
            {missed.slice(0, 8).map((i) => (
              <li key={i} className="flex gap-2">
                <span className="text-ink/45">{i + 1}.</span>
                {skill.steps[i].text}
              </li>
            ))}
            {missed.length > 8 && <li className="text-ink/50">and {missed.length - 8} more</li>}
          </ul>
        </>
      )}
    </div>
  );
}

/** The footer line every page carries. */
export const NOT_AFFILIATED = "An independent study tool, not affiliated with or endorsed by HOSA-Future Health Professionals.";
