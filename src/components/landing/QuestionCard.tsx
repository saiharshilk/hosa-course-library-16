"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useCourse } from "@/lib/api";

/* A Round One practice item that answers itself once you scroll to it: the choice is marked,
   then the reason appears. It is a real question from the Genetics course, not an official test item. */

const SAMPLE = { event: "genetics", name: "Genetics", id: "gen-u1-q001" };
const L = ["A", "B", "C", "D"];

export function QuestionCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6, once: true });
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);
  const course = useCourse(SAMPLE.event);
  const Q = course.questions.find((q) => q.id === SAMPLE.id) ?? course.questions[0];
  const topic = course.info?.topics.find((t) => t.id === Q?.topic)?.name;
  useEffect(() => {
    if (!inView || !Q) return;
    const t = setTimeout(() => setPicked(Q.answer), reduce ? 0 : 1100);
    return () => clearTimeout(t);
  }, [inView, reduce, Q]);
  const done = picked !== null;

  if (!Q) return <div ref={ref} className="min-h-[360px] border-t border-ink/10" aria-hidden />;
  return (
    <div ref={ref} className="border-t border-ink/10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 px-5 pb-1 pt-4 text-[13px] text-muted">
        <span>
          From the {SAMPLE.name} course{topic ? `, ${topic.toLowerCase()}` : ""}
        </span>
        <span>Not an official test item</span>
      </div>
      <p className="px-5 pb-4 pt-1 text-[17px] font-medium leading-snug text-ink">{Q.q}</p>
      <ol className="mx-3 mb-3 space-y-1.5" aria-label="Answer options">
        {Q.options.map((o, i) => {
          const right = done && i === Q.answer;
          return (
            <li
              key={o}
              className={`flex items-center gap-3 rounded-[6px] border px-3 py-2.5 text-[15px] transition-colors duration-300 ${right ? "border-teal bg-mint text-ink" : "border-ink/12 bg-white text-ink/85"}`}
            >
              <span className={`num flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[12.5px] font-semibold transition-colors ${right ? "border-teal bg-teal text-white" : "border-ink/20 text-muted"}`}>{L[i]}</span>
              <span className="num">{o}</span>
              {right && <span className="ml-auto text-[13px] font-medium text-teal">Correct</span>}
            </li>
          );
        })}
      </ol>
      <motion.p
        className="mx-5 mb-5 border-l-2 border-teal pl-3 text-[14px] leading-snug text-ink/75"
        initial={false}
        animate={{ opacity: done ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.25 }}
        aria-hidden={!done}
      >
        {Q.why}
      </motion.p>
    </div>
  );
}
