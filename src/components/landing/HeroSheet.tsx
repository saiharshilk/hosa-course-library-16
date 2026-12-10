"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EVENTS, PASS_SHARE } from "@/lib/hosa-config";
import { ScoreBar } from "@/components/ui";

/* The hero object: a real rating sheet (Phlebotomy, Removing Contaminated Gloves)
   that ticks itself through, one step missed on purpose so the score is honest. */

const EVENT = EVENTS.find((e) => e.slug === "phlebotomy")!;
const SKILL = EVENT.skills.find((s) => s.name === "Removing Contaminated Gloves")!;
const MISSED = 6; // index of the step left unticked
const tidy = (t: string) => t.replace(/,(\S)/g, ", $1").replace(/exteriorglove/g, "exterior glove");
const ORDER = SKILL.steps.map((_, i) => i).filter((i) => i !== MISSED);
const TOTAL = SKILL.totalPoints;
const LIMIT = (SKILL.minutes ?? 3) * 60;

function Clock({ left }: { left: number }) {
  const R = 9;
  const C = 2 * Math.PI * R;
  const m = Math.floor(left / 60);
  const s = left % 60;
  return (
    <span className="inline-flex items-center gap-2 text-[15px] font-medium text-ink num" aria-label={`Time limit ${SKILL.minutes} minutes`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
        <circle cx="11" cy="11" r={R} fill="none" stroke="var(--line)" strokeWidth="2" />
        <circle cx="11" cy="11" r={R} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - left / LIMIT)} transform="rotate(-90 11 11)" strokeLinecap="round" style={{ transition: "stroke-dashoffset .3s linear" }} />
      </svg>
      {m}:{String(s).padStart(2, "0")}
    </span>
  );
}

export function HeroSheet() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      id = setInterval(() => {
        setN((c) => {
          if (c >= ORDER.length) {
            clearInterval(id);
            return c;
          }
          return c + 1;
        });
      }, 350);
    }, 900);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [reduce]);

  const count = reduce ? ORDER.length : n;
  const ticked = new Set(ORDER.slice(0, count));
  const got = SKILL.steps.reduce((a, s, i) => a + (ticked.has(i) ? s.points : 0), 0);
  const share = got / TOTAL;
  const finished = count >= ORDER.length;
  const left = Math.max(0, LIMIT - Math.round((count / ORDER.length) * 104));

  return (
    <figure className="relative w-full rounded-[10px] border border-line bg-surface shadow-[var(--shadow-float)]" aria-label={`Sample rating sheet: ${EVENT.name}, ${SKILL.name}`}>
      {/* clipboard clip: the sheet is the evaluator's */}
      <svg aria-hidden width="132" height="34" viewBox="0 0 132 34" className="pointer-events-none absolute -top-[17px] left-1/2 -translate-x-1/2 drop-shadow-[0_2px_2px_rgba(14,43,47,0.18)]">
        <defs>
          <linearGradient id="clip-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9eeed" />
            <stop offset="0.55" stopColor="#c3cdcb" />
            <stop offset="1" stopColor="#a9b5b3" />
          </linearGradient>
        </defs>
        <path d="M14 33V20c0-3.3 2.7-6 6-6h22l6-9.5c1-1.6 2.8-2.5 4.7-2.5h26.6c1.9 0 3.7 1 4.7 2.5L90 14h22c3.3 0 6 2.7 6 6v13z" fill="url(#clip-steel)" stroke="#8e9c9a" strokeWidth="1" />
        <rect x="56" y="7" width="20" height="5" rx="2.5" fill="#f6f8f7" stroke="#8e9c9a" strokeWidth="0.8" />
        <path d="M20 26h92" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1" />
      </svg>
      <figcaption className="flex items-start justify-between gap-4 border-b border-line px-4 pb-3.5 pt-6 sm:px-5">
        <div className="min-w-0">
          <p className="text-[13px] text-muted">{EVENT.name}</p>
          <p className="mt-0.5 text-[16px] font-semibold leading-snug">
            {SKILL.code}: {SKILL.name}
          </p>
          <p className="mt-0.5 text-[13px] text-muted">Time limit {SKILL.minutes} minutes</p>
        </div>
        <Clock left={left} />
      </figcaption>

      <div className="grid grid-cols-[28px_20px_1fr_auto] gap-x-3 border-b border-line bg-paper px-4 py-2 text-[12.5px] text-muted sm:px-5">
        <span>#</span>
        <span />
        <span>Step</span>
        <span>Points</span>
      </div>
      <ol className="divide-y divide-line">
        {SKILL.steps.map((s, i) => {
          const on = ticked.has(i);
          return (
            <li key={i} className={`grid grid-cols-[28px_20px_1fr_auto] items-start gap-x-3 px-4 py-2.5 text-[14px] leading-snug transition-colors duration-300 sm:px-5 ${on ? "bg-mint" : ""}`}>
              <span className={`num pt-px text-[13px] transition-colors ${on ? "text-teal" : "text-muted"}`}>{i + 1}</span>
              <span className={`mt-[2px] flex h-4 w-4 items-center justify-center rounded-[2px] border transition-colors ${on ? "border-teal bg-teal" : "border-ink/30 bg-surface"}`} aria-hidden>
                {on && (
                  <motion.svg width="10" height="10" viewBox="0 0 10 10" fill="none" initial={reduce ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18 }}>
                    <path d="M1.8 5.2 4 7.4 8.2 2.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                )}
              </span>
              <span className={on ? "text-ink" : "text-ink/80"}>
                {tidy(s.text)}
                <span className="sr-only">{on ? " (performed)" : " (not yet performed)"}</span>
              </span>
              <span className="num pt-px text-right text-muted">{s.points}</span>
            </li>
          );
        })}
      </ol>

      <div className="border-t border-line px-4 py-4 sm:px-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="num text-[15px] font-medium" aria-live="polite">
              {got} <span className="text-muted">of {TOTAL} points</span>
            </p>
          </div>
          <div className="flex h-7 items-center gap-3">
            <span className="display num text-[28px] leading-none">{Math.round(share * 100)}%</span>
            <span className={`inline-flex items-center gap-1.5 rounded-[6px] border border-line px-2.5 py-1 text-[13.5px] font-medium transition-opacity duration-500 ${finished ? "opacity-100" : "opacity-0"}`} aria-hidden={!finished}>
              <span className="h-2 w-2 rounded-full bg-amber" aria-hidden />
              Cleared
            </span>
          </div>
        </div>
        <ScoreBar share={share} className="mt-3" />
        <p className="mt-2.5 text-[12.5px] text-muted">The tick on the bar is the {Math.round(PASS_SHARE * 100)}% mark.</p>
      </div>
    </figure>
  );
}
