"use client";

import { motion, useReducedMotion } from "motion/react";

/* A rolling odometer for a score: each digit is a strip 0-9 that rolls into place when the
   number first appears (and whenever it changes). The one motion moment on a page. Screen
   readers get the plain value. */

function Digit({ d, delay }: { d: number; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline-block h-[1em] overflow-hidden align-baseline" style={{ width: "0.57em" }} aria-hidden>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col"
        initial={reduce ? false : { y: "0em" }}
        animate={{ y: `${-d}em` }}
        transition={{ duration: 1.1, delay, ease: [0.16, 0.84, 0.24, 1] }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="block h-[1em] text-center leading-[1em]">
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function Odometer({ value, suffix, className = "" }: { value: number; suffix?: string; className?: string }) {
  const s = String(Math.max(0, Math.round(value)));
  return (
    <span className={`num inline-flex items-baseline leading-none ${className}`}>
      <span className="sr-only">
        {s}
        {suffix}
      </span>
      {s.split("").map((c, i) => (
        <Digit key={`${s.length}-${i}`} d={Number(c)} delay={0.08 * (s.length - 1 - i) + 0.15} />
      ))}
      {suffix && (
        <span aria-hidden className="ml-[0.02em]">
          {suffix}
        </span>
      )}
    </span>
  );
}
