"use client";

import Link from "next/link";
import { FOCUS } from "./parts";

export const CHAPTERS = [
  { id: "round-one", label: "Round One" },
  { id: "round-two", label: "Round Two" },
  { id: "events", label: "Every event" },
  { id: "clinic", label: "Walk the clinic" },
];

/** The wordmark: a sheet tick set into a rounded square, then the name, kerned tight. */
export function Wordmark({ size = 22 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-[0.32em] text-linen" style={{ fontSize: size }}>
      <svg width="1.05em" height="1.05em" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="1" y="1" width="22" height="22" rx="6.5" fill="var(--linen)" />
        <path d="M6.4 12.6 10.2 16.2 17.6 7.8" stroke="var(--field)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display font-[800] leading-none tracking-[-0.045em] [font-stretch:80%]">Rounds</span>
    </span>
  );
}

export function TopBar({ start }: { start: string }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="flex h-16 items-center justify-between gap-6 px-5 md:h-[72px] md:px-[4vw]">
        <Link href="/" aria-label="Rounds, home" className={`pointer-events-auto rounded-[8px] bg-[#0b4a46]/85 px-3 py-2 ${FOCUS}`}>
          <Wordmark />
        </Link>
        <nav aria-label="Chapters" className="pointer-events-auto hidden items-center gap-1 rounded-[8px] bg-[#0b4a46]/85 p-1 lg:flex">
          {CHAPTERS.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} className={`flex h-8 items-center gap-2 rounded-[6px] px-3 text-[14px] text-linen/80 transition-colors hover:bg-linen/10 hover:text-linen ${FOCUS}`}>
              <span className="num text-[12px] text-linen/45">{i + 1}</span>
              {c.label}
            </a>
          ))}
        </nav>
        <Link href={start} className={`pointer-events-auto inline-flex h-9 items-center rounded-[6px] bg-linen px-4 text-[14.5px] font-medium text-ink transition-colors hover:bg-white ${FOCUS}`}>
          Start practising
        </Link>
      </div>
    </header>
  );
}
