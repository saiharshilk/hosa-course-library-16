"use client";

import type { RoomId } from "@/lib/rooms";
import { RoomVignette } from "./RoomVignette";

/* The page header band: deep field teal (or linen) with the page's clinic room rendered live on
   the right (top on phones), the title large in Bricolage, a one-line intro, the primary action,
   and the page's key figures as labelled numbers along a ruled foot, like the header block of a
   rating sheet. */

export interface Figure {
  label: string;
  value: React.ReactNode;
  /** small text after the value: "of 9", "min" */
  unit?: string;
  /** sun for the one highlight, coral for something critical */
  accent?: "sun" | "coral";
}

export function PageHead({
  room,
  tone = "field",
  kicker,
  title,
  intro,
  figures,
  actions,
}: {
  room: RoomId;
  tone?: "field" | "linen";
  kicker?: React.ReactNode;
  title: string;
  intro?: React.ReactNode;
  figures?: Figure[];
  actions?: React.ReactNode;
}) {
  const field = tone === "field";
  const long = title.length > 22;
  return (
    <header className={`relative isolate overflow-hidden ${field ? "bg-field text-linen" : "bg-linen text-ink"}`}>
      {/* a fine sheet ruling down the left edge: the band reads as a form, not a hero */}
      <div aria-hidden className={`pointer-events-none absolute inset-y-0 left-10 hidden w-px md:block ${field ? "bg-linen/10" : "bg-ink/10"}`} />
      <div className="grid lg:min-h-[400px] lg:grid-cols-[minmax(0,1fr)_minmax(0,46%)]">
        <RoomVignette room={room} tone={tone} className="h-[210px] sm:h-[260px] lg:order-2 lg:h-auto" />
        <div className="relative z-10 flex min-w-0 flex-col px-5 pb-6 pt-2 sm:pt-6 md:px-10 lg:py-11 lg:pl-14">
          {kicker && <p className={`text-[14px] ${field ? "text-linen/70" : "text-muted"}`}>{kicker}</p>}
          <h1 className={`display mt-2 ${long ? "text-[40px] sm:text-[52px] lg:text-[58px]" : "text-[52px] sm:text-[64px] lg:text-[80px]"}`} style={{ fontWeight: 800 }}>
            {title}
          </h1>
          {intro && <div className={`mt-4 max-w-[48ch] text-[17px] leading-[1.5] ${field ? "text-linen/85" : "text-ink/75"}`}>{intro}</div>}
          {actions && <div className="mt-6 flex flex-wrap items-center gap-2.5">{actions}</div>}
          {figures && figures.length > 0 && (
            <dl className={`mt-8 grid grid-cols-2 border-t sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none lg:mt-auto ${field ? "border-linen/20" : "border-ink/15"} ${actions ? "lg:pt-0" : ""}`}>
              {figures.map((f, i) => (
                <div
                  key={f.label}
                  className={`min-w-0 py-3.5 pr-4 ${i > 0 ? `sm:border-l sm:pl-5 ${field ? "border-linen/20" : "border-ink/15"}` : ""} ${i % 2 === 1 ? `max-sm:border-l max-sm:pl-4 ${field ? "border-linen/20" : "border-ink/15"}` : ""} ${i > 1 ? `max-sm:border-t ${field ? "border-linen/20" : "border-ink/15"}` : ""}`}
                >
                  <dt className={`text-[13px] ${field ? "text-linen/65" : "text-muted"}`}>{f.label}</dt>
                  <dd className="mt-1 flex items-baseline gap-1.5">
                    <span
                      className={`display num text-[30px] lg:text-[34px] ${f.accent === "sun" ? (field ? "text-sun" : "text-field") : f.accent === "coral" ? "text-coral-r2" : ""}`}
                      style={{ fontWeight: 700 }}
                    >
                      {f.value}
                    </span>
                    {f.unit && <span className={`text-[14px] ${field ? "text-linen/65" : "text-muted"}`}>{f.unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </header>
  );
}
