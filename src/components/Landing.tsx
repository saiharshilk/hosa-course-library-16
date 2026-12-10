"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Bean } from "./Bean";
import { Footer } from "./Footer";
import { ROOMS } from "@/lib/rooms";
import { PASS_SHARE } from "@/lib/hosa-config";
import { SCRUB_COLORS, useProfile } from "@/lib/profile";

const CTA =
  "group inline-flex items-center gap-3 rounded-full border-[3px] border-ink bg-coral py-2.5 pl-6 pr-2.5 text-[17px] font-[780] text-cream shadow-[0_5px_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none";

function Arrow() {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-cream text-ink" aria-hidden>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M3 8h9M8.5 4 12.5 8l-4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** A little drawn corridor: three doors, a wayfinding stripe, a floor line, and your bean. */
function Diorama() {
  const doors = [ROOMS[0].color, ROOMS[3].color, ROOMS[6].color];
  return (
    <div className="relative mx-auto w-full max-w-[460px] rotate-1 overflow-hidden rounded-[30px] border-[3px] border-ink bg-[#f3f8f6] shadow-[0_7px_0_var(--ink)]">
      <div className="relative h-[330px] sm:h-[380px]">
        {/* wall and wayfinding stripe */}
        <div className="absolute inset-x-0 top-0 h-[68%] bg-[#f3f8f6]" />
        <div className="absolute inset-x-0 top-[44%] flex h-3">
          {ROOMS.map((r) => (
            <span key={r.id} className="flex-1" style={{ background: r.color }} />
          ))}
        </div>
        <div className="absolute inset-x-0 top-[66%] h-2.5 bg-mint" />
        {/* floor */}
        <div
          className="absolute inset-x-0 bottom-0 top-[68%] border-t-[3px] border-ink bg-[#dfe9df]"
          style={{ backgroundImage: "linear-gradient(90deg, #cddbd0 2px, transparent 2px)", backgroundSize: "56px 100%" }}
        />
        {/* doors */}
        {doors.map((c, i) => (
          <div key={c} className="absolute top-[12%] h-[54%] w-[24%] rounded-t-xl border-[3px] border-ink" style={{ left: `${6 + i * 33}%`, background: c }}>
            <span className="absolute left-2.5 top-[14%] h-[44%] w-3 rounded-sm border-2 border-ink bg-[#d6f3fa]" />
            <span className="absolute right-2 top-[52%] h-2.5 w-4 rounded-full border-2 border-ink bg-steel" />
          </div>
        ))}
        <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2">
          <Bean color={SCRUB_COLORS[1]} size={150} wave look={{ stethoscope: true, cap: "surgical", capColor: "#a9d8e6" }} />
        </div>
        <div className="absolute right-4 top-4 -rotate-3 rounded-[18px] border-[2.5px] border-ink bg-cream px-3.5 py-2 text-[14px] font-[750] shadow-[0_4px_0_var(--ink)]">
          Welcome in.
        </div>
      </div>
    </div>
  );
}

export function Landing() {
  const { profile, ready } = useProfile();
  const href = ready && profile ? "/world" : "/start";
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-cream">
      <div aria-hidden className="paper-grain pointer-events-none absolute inset-0" />
      <div className="relative">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <span className="-rotate-2 rounded-2xl border-[2.5px] border-ink bg-cream px-3.5 py-1.5 shadow-[0_3px_0_var(--ink)]">
            <span className="font-display text-[22px] font-[800] tracking-[-0.03em] [font-stretch:118%]">Rounds</span>
          </span>
          <Link
            href={href}
            className="rounded-full border-[2.5px] border-ink bg-cream px-4 py-1.5 text-[14px] font-[750] shadow-[0_3px_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
          >
            {ready && profile ? "Back to the corridor" : "Make your bean"}
          </Link>
        </header>

        <main>
          <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.1fr_1fr] md:gap-8 md:px-8 md:pb-24 md:pt-12">
            <div>
              <p className="inline-block -rotate-1 rounded-full border-[2.5px] border-ink bg-sky px-3.5 py-1 text-[13px] font-[780] shadow-[0_3px_0_var(--ink)]">
                Practice for HOSA Health Science events
              </p>
              <h1 className="font-display mt-5 text-[clamp(2.9rem,9vw,6.4rem)] leading-[0.92] tracking-[-0.04em] [font-stretch:122%] [text-shadow:0_0.05em_0_#c0c6cf]">
                Ace both <span className="relative isolate whitespace-nowrap"><span aria-hidden className="absolute inset-x-[-0.06em] bottom-[0.04em] top-[0.2em] -z-10 -rotate-1 rounded-lg border-[3px] border-ink bg-butter" />rounds.</span>
              </h1>
              <p className="mt-6 max-w-md text-[18px] leading-snug text-ink/80">
                Walk down a friendly hospital corridor, step into a room, and practice the written test and the skills checklist for your event. Bring a partner, or go solo.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href={href} className={CTA}>
                  Start practicing
                  <Arrow />
                </Link>
                <span className="text-[14px] text-ink/70">No sign-up. Your progress stays on this device.</span>
              </div>
            </div>
            <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
              <Diorama />
            </motion.div>
          </section>

          <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-16 md:grid-cols-2 md:px-8" aria-label="The two rounds">
            <article className="-rotate-[0.6deg] rounded-[26px] border-[3px] border-ink bg-butter p-6 shadow-[0_6px_0_var(--ink)]">
              <p className="text-[13px] font-[800] uppercase tracking-wide text-ink/70">Round One</p>
              <h2 className="font-display mt-1 text-[clamp(1.8rem,4vw,2.5rem)] leading-none tracking-[-0.03em] [font-stretch:118%]">The test</h2>
              <p className="mt-3 text-[16px] leading-snug">
                A timed written test for your event. Try ten quick questions or the full exam, flag the tricky ones, and see the reason after every answer.
              </p>
            </article>
            <article className="rotate-[0.6deg] rounded-[26px] border-[3px] border-ink bg-blush p-6 shadow-[0_6px_0_var(--ink)]">
              <p className="text-[13px] font-[800] uppercase tracking-wide text-ink/70">Round Two</p>
              <h2 className="font-display mt-1 text-[clamp(1.8rem,4vw,2.5rem)] leading-none tracking-[-0.03em] [font-stretch:118%]">The skills checklist</h2>
              <p className="mt-3 text-[16px] leading-snug">
                Pick a skill, gather the items, and say each step out loud while your evaluator ticks the checklist. Aim for {Math.round(PASS_SHARE * 100)}% of the points.
              </p>
            </article>
          </section>

          <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8" aria-labelledby="rooms-h">
            <h2 id="rooms-h" className="font-display text-[clamp(1.9rem,5vw,3rem)] leading-none tracking-[-0.035em] [font-stretch:118%]">
              Eight rooms, one corridor
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ROOMS.map((r) => (
                <li key={r.id} className="rounded-[20px] border-[3px] border-ink bg-cream p-4 shadow-[0_4px_0_var(--ink)]">
                  <span className="inline-block rounded-full border-[2.5px] border-ink px-3 py-0.5 text-[14px] font-[800]" style={{ background: r.color }}>
                    {r.name}
                  </span>
                  <p className="mt-2 text-[14.5px] leading-snug text-ink/80">{r.does}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link href={href} className={CTA}>
                Start practicing
                <Arrow />
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
