"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { bandOf, PASS_SHARE, type Skill } from "@/lib/hosa-config";
import { Odometer } from "./app/Odometer";

/* Shared UI in the professional look (.claude/design/pro-style.md).
   Names are kept from the first version so every screen picks the new look up. */

const base = "inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:opacity-45 disabled:pointer-events-none select-none";

export const BTN = {
  primary: `${base} h-10 rounded-[6px] bg-ink px-4 text-[15px] text-paper hover:bg-teal-deep`,
  secondary: `${base} h-10 rounded-[6px] border border-line bg-surface px-4 text-[15px] text-ink hover:border-ink/40`,
  soft: `${base} h-8 rounded-[6px] border border-line bg-surface px-3 text-[13.5px] text-ink hover:border-ink/40`,
  quiet: `${base} h-8 rounded-[6px] px-2 text-[14px] text-teal hover:bg-mint`,
  /** on the deep field-teal header band: sun fill, ink text */
  sun: `${base} h-11 rounded-[6px] bg-sun px-5 text-[15.5px] text-ink hover:bg-[#f6cf6e]`,
  /** on the field band: outlined in linen */
  onField: `${base} h-11 rounded-[6px] border border-linen/35 px-5 text-[15.5px] text-linen hover:border-linen/70 hover:bg-linen/5`,
};

export const CARD = "rounded-[10px] border border-line bg-surface";

/** A quiet status label (was a tilted sticker). `color` tints the dot. */
export function Sticker({ children, color = "#e8b04a", className = "" }: { children: React.ReactNode; color?: string; tilt?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-[6px] border border-line bg-surface px-2.5 py-1 text-[14px] font-medium ${className}`}>
      <span className="h-2 w-2 rounded-full" style={{ background: color }} aria-hidden />
      {children}
    </span>
  );
}

export function StepBack({ onClick, label = "Step back" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} className={BTN.soft}>
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M13.5 8H3M7 3.5 2.5 8 7 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  );
}

export function SheetHead({ title, sub, onBack }: { title: React.ReactNode; sub?: React.ReactNode; onBack?: () => void }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4 border-b border-line pb-3">
      <div className="min-w-0">
        <h2 className="display text-[24px]">{title}</h2>
        {sub && <p className="mt-1 text-[14px] text-muted">{sub}</p>}
      </div>
      {onBack && <StepBack onClick={onBack} />}
    </div>
  );
}

/** Counts down from `seconds`; calls onDone at zero. */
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
  const low = left <= 60;
  const share = seconds ? left / seconds : 0;
  const R = 9;
  const C = 2 * Math.PI * R;
  return (
    <span role="timer" aria-label={`${m} minutes ${s} seconds left`} className={`inline-flex items-center gap-2 text-[15px] font-medium num ${low ? "text-signal" : "text-ink"} ${className}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
        <circle cx="11" cy="11" r={R} fill="none" stroke="var(--line)" strokeWidth="2" />
        <circle cx="11" cy="11" r={R} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - share)} transform="rotate(-90 11 11)" strokeLinecap="round" />
      </svg>
      {m}:{String(s).padStart(2, "0")}
    </span>
  );
}

/** A card that flips between front and back. */
export function Flashcard({ front, back }: { front: React.ReactNode; back: React.ReactNode; color?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setFlipped((f) => !f)} aria-label={flipped ? "Show the front" : "Show the answer"} className="relative block h-64 w-full [perspective:1000px] md:h-72">
        <motion.div className="relative h-full w-full [transform-style:preserve-3d]" animate={{ rotateY: flipped ? 180 : 0 }} transition={{ type: "spring", stiffness: 240, damping: 26 }}>
          <div className={`${CARD} absolute inset-0 flex items-center justify-center p-6 text-center [backface-visibility:hidden]`}>
            <span className="absolute left-14 top-3 text-[12.5px] text-muted">Term</span>
            <span className="absolute inset-x-0 top-10 h-px bg-line" aria-hidden />
            <span className="absolute inset-y-0 left-10 w-px bg-coral-r2/40" aria-hidden />
            <div className="display text-[44px] md:text-[60px]" style={{ fontWeight: 800 }}>{front}</div>
            <span className="absolute bottom-3 right-4 text-[12.5px] text-muted">Flip for the meaning</span>
          </div>
          <div className={`${CARD} absolute inset-0 flex items-center justify-center bg-mint p-6 text-center text-[19px] leading-relaxed [backface-visibility:hidden] [transform:rotateY(180deg)]`}>
            <span className="absolute left-4 top-3 text-[12.5px] text-teal-deep/70">Meaning</span>
            {back}
          </div>
        </motion.div>
      </button>
      <p className="mt-2 text-[13px] text-muted">Click the card or press Space to flip it.</p>
    </div>
  );
}

/** Multiple choice with the reason after you answer. */
export function Choice({ q, options, answer, why, onDone }: { q: string; options: string[]; answer: number; why?: string; onDone: (right: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div>
      <p className="text-[17px] font-medium leading-snug">{q}</p>
      <div className="mt-4 grid gap-2">
        {options.map((o, i) => {
          const isAns = i === answer;
          const state =
            picked === null ? "hover:border-ink/40" : isAns ? "border-teal bg-mint" : i === picked ? "border-signal bg-[#fbeceb]" : "opacity-55";
          return (
            <button
              key={i}
              type="button"
              disabled={picked !== null}
              onClick={() => setPicked(i)}
              className={`flex items-start gap-3 rounded-[6px] border border-line bg-surface px-3.5 py-2.5 text-left text-[15px] transition-colors disabled:cursor-default ${state}`}
            >
              <span className="mt-px w-4 shrink-0 text-[13px] font-semibold text-muted">{"ABCD"[i]}</span>
              <span>{o}</span>
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {picked !== null && (
          <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-end justify-between gap-4 border-t border-line pt-3">
            <p className="text-[14.5px] text-ink/80">
              <span className={`font-semibold ${picked === answer ? "text-teal" : "text-signal"}`}>{picked === answer ? "Correct." : "Not quite."}</span> {why}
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

/** One row of a rating sheet. */
export function StepRow({ n, text, points, critical, note, ticked, onToggle }: { n: number; text: string; points: number; critical?: boolean; note?: string; ticked: boolean; onToggle?: () => void }) {
  return (
    <label className={`relative grid cursor-pointer grid-cols-[28px_20px_1fr_auto] items-start gap-x-3 px-4 py-2.5 text-[14.5px] transition-colors ${ticked ? "bg-mint" : "hover:bg-paper"}`}>
      {critical && <span className="absolute inset-y-0 left-0 w-[3px] bg-signal" aria-hidden />}
      <span className={`num pt-px text-[13px] ${ticked ? "text-teal" : "text-muted"}`}>{n}</span>
      <input type="checkbox" checked={ticked} onChange={onToggle} className="mt-[3px] h-4 w-4 rounded-[2px] accent-[#1e6b66]" />
      <span>
        {text}
        {critical && <span className="ml-2 text-[12px] font-medium text-signal">critical</span>}
        {note && <span className="mt-0.5 block text-[13px] italic text-muted">{note}</span>}
      </span>
      <span className="num pt-px text-right text-muted">{points}</span>
    </label>
  );
}

/** The 70% mark on a thin bar. */
export function ScoreBar({ share, className = "" }: { share: number; className?: string }) {
  return (
    <div className={`relative h-1.5 rounded-full bg-line ${className}`} role="img" aria-label={`${Math.round(share * 100)} percent`}>
      <motion.div className="h-full rounded-full bg-teal" initial={false} animate={{ width: `${Math.min(100, share * 100)}%` }} />
      <span className="absolute -top-1 h-3.5 w-px bg-ink" style={{ left: `${PASS_SHARE * 100}%` }} aria-hidden />
    </div>
  );
}

/** The rating sheet: tick each step as you perform it, then see the score. */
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
    <div className={`${CARD} overflow-hidden`}>
      <div className="grid grid-cols-[28px_20px_1fr_auto] gap-x-3 border-b border-line bg-paper px-4 py-2 text-[12.5px] text-muted">
        <span>#</span>
        <span />
        <span>Step</span>
        <span>Points</span>
      </div>
      <div className="divide-y divide-line">
        {skill.steps.map((s, i) => (
          <StepRow key={i} n={i + 1} text={s.text} points={s.points} critical={s.critical} note={s.judgeNote} ticked={ticked.has(i)} onToggle={() => toggle(i)} />
        ))}
      </div>
      <div className="sticky bottom-0 flex items-center gap-4 border-t border-line bg-surface px-4 py-3">
        <div className="min-w-0 flex-1">
          <div className="num text-[15px] font-medium">
            {got} <span className="text-muted">/ {skill.totalPoints} points</span>
          </div>
          <ScoreBar share={skill.totalPoints ? got / skill.totalPoints : 0} className="mt-2" />
        </div>
        <button type="button" className={BTN.primary} onClick={() => onScore(got, skill.steps.map((_, i) => i).filter((i) => !ticked.has(i)))}>
          Score this attempt
        </button>
      </div>
    </div>
  );
}

/** The result after a rating sheet. */
export function ScoreCard({ skill, got, missed }: { skill: Skill; got: number; missed: number[] }) {
  const share = skill.totalPoints ? got / skill.totalPoints : 0;
  const band = bandOf(share);
  const need = Math.ceil(skill.totalPoints * PASS_SHARE);
  const missedCritical = missed.filter((i) => skill.steps[i]?.critical);
  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="display text-[64px] leading-none" style={{ fontWeight: 800 }}>
          <Odometer value={Math.round(share * 100)} suffix="%" />
        </span>
        <Sticker color={band.color}>{band.label}</Sticker>
      </div>
      <ScoreBar share={share} className="mt-4 max-w-sm" />
      <p className="mt-3 text-[15px] text-ink/80">
        {got} of {skill.totalPoints} points. {share >= PASS_SHARE ? "That clears the 70% mark." : `You need ${need} to clear 70%.`}
        {missedCritical.length > 0 && " You missed a critical step: practise that one first."}
      </p>
      {missed.length > 0 && (
        <>
          <h3 className="mt-5 text-[14px] font-semibold">Steps to practise</h3>
          <ol className="mt-2 divide-y divide-line rounded-[10px] border border-line bg-surface text-[14px]">
            {missed.slice(0, 10).map((i) => (
              <li key={i} className="grid grid-cols-[28px_1fr_auto] gap-x-3 px-4 py-2">
                <span className="num text-muted">{i + 1}</span>
                <span>{skill.steps[i].text}</span>
                <span className="num text-muted">{skill.steps[i].points}</span>
              </li>
            ))}
            {missed.length > 10 && <li className="px-4 py-2 text-muted">and {missed.length - 10} more</li>}
          </ol>
        </>
      )}
    </div>
  );
}

export const NOT_AFFILIATED = "An independent study tool, not affiliated with or endorsed by HOSA-Future Health Professionals.";
