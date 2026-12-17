"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/* Small pieces shared by the landing: the panel with its name tab, the odometer, focus styles. */

/** Focus ring that shows on the teal field as well as on linen. */
export const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-field";
export const FOCUS_LIGHT = "outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-linen";

export const TABS = {
  sun: "bg-sun text-ink",
  coral: "bg-coral-r2 text-white",
  mint: "bg-[#bfe6da] text-ink",
  linen: "bg-linen text-ink",
} as const;

/** A clinical form on the clipboard: linen card, fine rule, a coloured name tab on the top edge. */
export function Panel({
  tab,
  tone = "sun",
  children,
  className = "",
  clip = false,
  id,
}: {
  tab: string;
  tone?: keyof typeof TABS;
  children: React.ReactNode;
  className?: string;
  clip?: boolean;
  id?: string;
}) {
  return (
    <div id={id} className={`relative pt-[26px] ${className}`}>
      <span className={`absolute left-5 top-0 inline-flex h-[27px] items-center rounded-t-[7px] px-3 text-[13.5px] font-semibold tracking-[-0.005em] ${TABS[tone]}`}>{tab}</span>
      <div className="relative rounded-[10px] rounded-tl-[3px] border border-ink/12 bg-linen text-ink shadow-[0_1px_2px_rgba(6,40,38,0.12),0_24px_48px_-20px_rgba(6,40,38,0.55)]">
        {clip && <Clip />}
        {children}
      </div>
    </div>
  );
}

/** Steel clipboard clip, drawn flat with one highlight. */
export function Clip() {
  return (
    <svg aria-hidden width="112" height="30" viewBox="0 0 112 30" className="pointer-events-none absolute -top-[15px] right-8">
      <path d="M8 29V17c0-2.8 2.2-5 5-5h19l5-8.2C38 2.7 39.5 2 41 2h30c1.5 0 3 .7 4 1.8l5 8.2h19c2.8 0 5 2.2 5 5v12z" fill="#c9d1cf" stroke="#7f8e8c" strokeWidth="1" />
      <rect x="46" y="6" width="20" height="4.5" rx="2.25" fill="#f5f2ea" stroke="#7f8e8c" strokeWidth="0.8" />
      <path d="M13 23h86" stroke="#ffffff" strokeOpacity="0.6" />
    </svg>
  );
}

/** Rolling digits, like a mechanical counter. `value` is an integer. */
export function Odometer({ value, digits = 3, className = "" }: { value: number; digits?: number; className?: string }) {
  const reduce = useReducedMotion();
  const s = String(Math.max(0, Math.round(value))).padStart(digits, "0");
  return (
    <span className={`num inline-flex overflow-hidden leading-none ${className}`} aria-hidden>
      {s.split("").map((d, i) => (
        <span key={i} className="relative inline-block h-[1em] w-[0.62em] overflow-hidden">
          <motion.span
            className="absolute left-0 top-0 flex flex-col"
            initial={false}
            animate={{ y: `-${Number(d)}em` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 22 }}
          >
            {"0123456789".split("").map((n) => (
              <span key={n} className="block h-[1em] text-center">
                {n}
              </span>
            ))}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** The tick used on rating sheets, drawn as a stroke so it can be animated. */
export function Tick({ on, size = 10, color = "#fff", delay = 0 }: { on: boolean; size?: number; color?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" fill="none" aria-hidden>
      <motion.path
        d="M1.8 5.2 4 7.4 8.2 2.8"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.28, delay, ease: [0.3, 0.7, 0.2, 1] }}
      />
    </svg>
  );
}
