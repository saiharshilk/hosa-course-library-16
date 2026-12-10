"use client";

import Link from "next/link";
import { BTN } from "@/components/ui";
import { useProfile } from "@/lib/profile";
import { HeroSheet } from "./HeroSheet";
import { eventStats } from "./stats";

export function Hero() {
  const { profile } = useProfile();
  const st = eventStats();
  const figs = [
    { n: st.ready, l: "events with full rating sheets" },
    { n: st.skills, l: "skills" },
    { n: st.steps.toLocaleString("en-US"), l: "scored steps" },
  ];
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-14 md:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="lg:col-span-6">
          <h1 className="display text-[44px] sm:text-[56px] lg:text-[68px]">Practise the skills test the way it&rsquo;s scored.</h1>
          <p className="mt-6 max-w-[48ch] text-[17px] text-ink/75">
            Work through Round One tests and Round Two rating sheets for the HOSA Health Science events. Every skill is checked step by step, against the points on the sheet.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={profile ? "/app" : "/start"} className={BTN.primary}>
              Start practising
            </Link>
            <a href="#events" className={BTN.secondary}>
              See the events
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-5">
            {figs.map((f) => (
              <div key={f.l} className="flex flex-col">
                <dt className="order-2 text-[13px] leading-snug text-muted">{f.l}</dt>
                <dd className="display num order-1 text-[32px] leading-none">{f.n}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6">
          <HeroSheet />
        </div>
      </div>
    </section>
  );
}
