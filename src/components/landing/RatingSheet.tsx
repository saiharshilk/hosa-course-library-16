"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { EVENTS, PASS_SHARE } from "@/lib/hosa-config";
import { ScoreBar } from "@/components/ui";
import { Tick } from "./parts";

/* Round Two: a real rating sheet (Phlebotomy, Removing Contaminated Gloves) that ticks itself
   through once it is on screen. One step is missed on purpose, so the score is honest: it passes
   the 70% mark without reaching 100. */

const EVENT = EVENTS.find((e) => e.slug === "phlebotomy")!;
const SKILL = EVENT.skills.find((s) => s.name === "Removing Contaminated Gloves")!;
const MISSED = 6;
const tidy = (t: string) => t.replace(/,(\S)/g, ", $1").replace(/exteriorglove/g, "exterior glove");
const ORDER = SKILL.steps.map((_, i) => i).filter((i) => i !== MISSED);
const TOTAL = SKILL.totalPoints;
const LIMIT = (SKILL.minutes ?? 3) * 60;

function Clock({ left }: { left: number }) {
  const R = 9;
  const C = 2 * Math.PI * R;
  return (
    <span className="num inline-flex items-center gap-2 text-[15px] font-medium text-ink" aria-label={`Time limit ${SKILL.minutes} minutes`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
        <circle cx="11" cy="11" r={R} fill="none" stroke="rgba(14,43,47,.14)" strokeWidth="2" />
        <circle cx="11" cy="11" r={R} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - left / LIMIT)} transform="rotate(-90 11 11)" strokeLinecap="round" style={{ transition: "stroke-dashoffset .3s linear" }} />
      </svg>
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
    </span>
  );
}

export function RatingSheet() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55, once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      id = setInterval(() => setN((c) => (c >= ORDER.length ? c : c + 1)), 420);
    }, 500);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [inView, reduce]);

  const count = reduce ? ORDER.length : n;
  const ticked = new Set(ORDER.slice(0, count));
  const got = SKILL.steps.reduce((a, s, i) => a + (ticked.has(i) ? s.points : 0), 0);
  const share = got / TOTAL;
  const finished = count >= ORDER.length;
  const left = Math.max(0, LIMIT - Math.round((count / ORDER.length) * 104));

  return (
    <div ref={ref} aria-label={`Sample rating sheet: ${EVENT.name}, ${SKILL.name}`} role="figure">
      <div className="flex items-start justify-between gap-4 border-y border-ink/10 px-5 py-3">
        <div className="min-w-0">
          <p className="text-[13px] text-muted">{EVENT.name}</p>
          <p className="mt-0.5 text-[15.5px] font-semibold leading-snug text-ink">
            {SKILL.code}: {SKILL.name}
          </p>
        </div>
        <Clock left={left} />
      </div>
      <ol>
        {SKILL.steps.map((s, i) => {
          const on = ticked.has(i);
          const miss = finished && i === MISSED;
          return (
            <li key={i} className={`grid grid-cols-[22px_18px_1fr_auto] items-start gap-x-3 border-b border-ink/8 px-5 py-[5px] text-[13px] leading-snug transition-colors duration-300 ${on ? "bg-mint" : ""}`}>
              <span className={`num pt-px text-[12.5px] ${on ? "text-teal" : "text-muted"}`}>{i + 1}</span>
              <span className={`mt-[2px] flex h-4 w-4 items-center justify-center rounded-[2px] border transition-colors ${on ? "border-teal bg-teal" : "border-ink/30 bg-white"}`} aria-hidden>
                <Tick on={on} />
              </span>
              <span className={on ? "text-ink" : "text-ink/75"}>
                {tidy(s.text)}
                {miss && <span className="ml-2 text-[12px] font-medium text-signal">missed</span>}
                <span className="sr-only">{on ? " (performed)" : " (not performed)"}</span>
              </span>
              <span className="num pt-px text-right text-muted">{s.points}</span>
            </li>
          );
        })}
      </ol>
      <div className="px-5 pb-4 pt-3">
        <div className="flex items-end justify-between gap-4">
          <p className="num text-[15px] font-medium text-ink" aria-live="polite">
            {got} <span className="text-muted">of {TOTAL} points</span>
          </p>
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-[6px] border border-ink/15 bg-white px-2 py-0.5 text-[13px] font-medium transition-opacity duration-500 ${finished ? "opacity-100" : "opacity-0"}`} aria-hidden={!finished}>
              <span className="h-2 w-2 rounded-full bg-amber" />
              Cleared
            </span>
            <span className="num font-display text-[34px] font-[750] leading-none tracking-[-0.03em] text-ink [font-stretch:85%]">{Math.round(share * 100)}%</span>
          </div>
        </div>
        <ScoreBar share={share} className="mt-3" />
        <p className="mt-2 text-[12.5px] text-muted">The tick on the bar is the {Math.round(PASS_SHARE * 100)}% mark.</p>
      </div>
    </div>
  );
}
