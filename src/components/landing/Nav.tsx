"use client";

import Link from "next/link";
import { Mark } from "@/components/app/Mark";
import { BTN } from "@/components/ui";
import { useProfile } from "@/lib/profile";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#events", label: "Events" },
  { href: "#clinic", label: "Clinic tour" },
];

export function Nav() {
  const { profile } = useProfile();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Rounds, home">
          <Mark size={24} />
          <span className="display text-[24px] leading-none">Rounds</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] text-ink/75 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <Link href={profile ? "/app" : "/start"} className={BTN.primary}>
          Start practising
        </Link>
      </div>
      <nav aria-label="Sections" className="flex gap-6 overflow-x-auto border-t border-line px-5 py-2 md:hidden">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="shrink-0 text-[14px] text-ink/75">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
