"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Odometer, Tick } from "./parts";

/* The first thing you see: one row of a rating sheet. Its points counter rolls while the campus
   loads, then the step is ticked and the sheet lifts away. Progress creeps toward 92 on its own
   and only reaches 100 when the scene has actually drawn its first frames. */

export function Preloader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [p, setP] = useState(0);
  const [ticked, setTicked] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (ready) return;
    const id = setInterval(() => setP((x) => (x < 92 ? x + Math.max(1, Math.round((92 - x) * 0.09)) : x)), 90);
    return () => clearInterval(id);
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const a = setTimeout(() => setP(100), 0);
    const b = setTimeout(() => setTicked(true), reduce ? 0 : 520);
    const c = setTimeout(() => setGone(true), reduce ? 50 : 1250);
    return () => [a, b, c].forEach(clearTimeout);
  }, [ready, reduce]);

  useEffect(() => {
    if (!gone) return;
    const t = setTimeout(onDone, reduce ? 0 : 700);
    return () => clearTimeout(t);
  }, [gone, onDone, reduce]);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-50 flex items-end bg-field px-5 pb-[12vh] md:px-[6vw]"
          exit={reduce ? { opacity: 0 } : { y: "-100%", transition: { duration: 0.7, ease: [0.7, 0, 0.2, 1] } }}
          role="status"
          aria-live="polite"
        >
          <span className="sr-only">{ready ? "Campus loaded" : "Loading the campus"}</span>
          <div className="w-full max-w-[520px]">
            <div className="overflow-hidden rounded-[8px] border border-ink/12 bg-linen">
              <div className="grid grid-cols-[26px_20px_1fr_auto] items-center gap-x-3 border-b border-ink/10 px-4 py-2 text-[12.5px] text-muted">
                <span>#</span>
                <span />
                <span>Step</span>
                <span>Points</span>
              </div>
              <div className={`grid grid-cols-[26px_20px_1fr_auto] items-center gap-x-3 px-4 py-3.5 transition-colors duration-300 ${ticked ? "bg-mint" : ""}`}>
                <span className={`num text-[13px] ${ticked ? "text-teal" : "text-muted"}`}>1</span>
                <span className={`flex h-4 w-4 items-center justify-center rounded-[2px] border transition-colors ${ticked ? "border-teal bg-teal" : "border-ink/35 bg-white"}`}>
                  <Tick on={ticked} />
                </span>
                <span className="text-[15px] text-ink">Set up the campus before the first round</span>
                <span className="flex items-baseline gap-1 text-[15px] font-medium text-ink">
                  <Odometer value={p} />
                  <span className="text-muted">/100</span>
                </span>
              </div>
              <div className="h-[3px] bg-ink/8">
                <motion.div className="h-full bg-teal" initial={false} animate={{ width: `${p}%` }} transition={{ duration: 0.3 }} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
