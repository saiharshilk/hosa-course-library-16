"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { FOCUS } from "./parts";

/* Hero: the campus fills the screen; the wordmark is set very large along the bottom edge, and the
   one orchestrated moment on the page plays here: the letters rise, then a tick is drawn. */

const WORD = "Rounds".split("");

export function Hero({ go, start }: { go: boolean; start: string }) {
  const reduce = useReducedMotion();
  const show = go || reduce;
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-8 pt-28 md:px-[4vw] md:pb-[5vh]">
      {/* the field rises behind the type so the wordmark never sits on busy buildings */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(to_top,var(--field)_0%,var(--field)_38%,color-mix(in_oklab,var(--field)_70%,transparent)_70%,transparent_100%)] lg:h-[46%]" />
      <div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <h1 id="hero-title" className="relative select-none text-linen">
          <span className="sr-only">Rounds: practise for HOSA, station by station.</span>
          <span aria-hidden className="relative block font-display text-[clamp(96px,18vw,360px)] lg:text-[clamp(104px,19.5vw,340px)] whitespace-nowrap font-[800] leading-[0.78] tracking-[-0.055em] [font-stretch:78%]">
            {WORD.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.04em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "104%" }}
                  animate={show ? { y: "0%" } : undefined}
                  transition={{ duration: 0.9, delay: 0.05 + i * 0.065, ease: [0.2, 0.75, 0.15, 1] }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
            {/* the tick that closes the word, drawn once the letters are up */}
            <svg viewBox="0 0 40 40" className="ml-[0.03em] inline-block h-[0.3em] w-[0.3em] align-top" fill="none">
              <motion.path
                d="M7 21.5 16 30 33 10"
                stroke="var(--sun)"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduce ? false : { pathLength: 0 }}
                animate={show ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.45, delay: 0.75, ease: [0.4, 0, 0.2, 1] }}
              />
            </svg>
          </span>
        </h1>

        <motion.div
          className="max-w-[360px] pb-[0.6vw] text-linen lg:pb-[1.6vw]"
          initial={reduce ? false : { opacity: 0 }}
          animate={show ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <p className="font-display text-[26px] font-[650] leading-[1.08] tracking-[-0.02em] [font-stretch:88%] md:text-[30px]">Practise for HOSA, station by station.</p>
          <p className="mt-3 text-[15.5px] leading-[1.55] text-linen/78">
            The written test and the skills rating sheets for the Health Science events, scored step by step the way an evaluator scores you.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href={start} className={`inline-flex h-11 items-center rounded-[6px] bg-linen px-5 text-[15px] font-medium text-ink transition-colors hover:bg-white ${FOCUS}`}>
              Start practising
            </Link>
            <a href="#round-one" className={`inline-flex h-11 items-center rounded-[6px] border border-linen/45 px-5 text-[15px] font-medium text-linen transition-colors hover:border-linen hover:bg-linen/8 ${FOCUS}`}>
              Take the tour
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
