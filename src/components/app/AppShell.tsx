"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { EVENTS, eventBySlug, LEVELS } from "@/lib/hosa-config";
import { saveProfile, useProfile } from "@/lib/profile";
import { NOT_AFFILIATED } from "../ui";
import { Mark } from "./Mark";

/* The study app frame: a left rail on desktop, a top bar with a menu on phones.
   Pages render inside <AppShell title=... intro=...>. */

export const NAV = [
  { href: "/app", label: "Overview" },
  { href: "/app/skills", label: "Skills" },
  { href: "/app/test", label: "Written test" },
  { href: "/app/drills", label: "Topic drills" },
  { href: "/app/cards", label: "Flashcards" },
  { href: "/app/equipment", label: "Equipment" },
  { href: "/app/guide", label: "Event guide" },
  { href: "/app/progress", label: "Progress" },
];

function EventSwitch() {
  const { profile } = useProfile();
  if (!profile) return null;
  return (
    <div className="grid gap-2">
      <label className="grid gap-1 text-[12.5px] text-muted">
        Event
        <select
          value={profile.event}
          onChange={(e) => saveProfile({ ...profile, event: e.target.value })}
          className="h-9 w-full rounded-[6px] border border-line bg-surface px-2 text-[14px] font-medium text-ink"
        >
          {EVENTS.map((e) => (
            <option key={e.slug} value={e.slug}>
              {e.name}
              {e.placeholder ? " (not converted yet)" : ""}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-[12.5px] text-muted">
        Level
        <select
          value={profile.level}
          onChange={(e) => saveProfile({ ...profile, level: e.target.value })}
          className="h-9 w-full rounded-[6px] border border-line bg-surface px-2 text-[14px] text-ink"
        >
          {LEVELS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

/** The nav reads the current URL, so it renders inside Suspense (prerendering can't know the path). */
function NavList({ onPick }: { onPick?: () => void }) {
  return (
    <Suspense fallback={<NavLinks path="" onPick={onPick} />}>
      <NavWithPath onPick={onPick} />
    </Suspense>
  );
}

function NavWithPath({ onPick }: { onPick?: () => void }) {
  return <NavLinks path={usePathname()} onPick={onPick} />;
}

function NavLinks({ path, onPick }: { path: string; onPick?: () => void }) {
  return (
    <nav aria-label="Study app" className="grid gap-0.5">
      {NAV.map((n) => {
        const on = n.href === "/app" ? path === "/app" : path.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={onPick}
            aria-current={on ? "page" : undefined}
            className={`rounded-[6px] px-2.5 py-1.5 text-[14.5px] transition-colors ${on ? "bg-mint font-medium text-teal-deep" : "text-ink/80 hover:bg-paper hover:text-ink"}`}
          >
            {n.label}
          </Link>
        );
      })}
      <div className="my-3 h-px bg-line" />
      <Link href="/world" onClick={onPick} className="rounded-[6px] px-2.5 py-1.5 text-[14.5px] text-ink/80 hover:bg-paper hover:text-ink">
        Clinic tour <span className="text-muted">(3D)</span>
      </Link>
    </nav>
  );
}

export function AppShell({ title, intro, actions, children }: { title: string; intro?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode }) {
  const { profile, ready } = useProfile();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (ready && !profile) router.replace("/start");
  }, [ready, profile, router]);
  const ev = profile ? eventBySlug(profile.event) : null;

  return (
    <div className="min-h-svh bg-paper text-ink lg:grid lg:grid-cols-[248px_1fr]">
      {/* rail */}
      <aside className="hidden border-r border-line bg-surface lg:block">
        <div className="sticky top-0 flex h-svh flex-col gap-6 overflow-y-auto px-4 py-5">
          <Link href="/" className="flex items-center gap-2 px-1" aria-label="Rounds home">
            <Mark />
            <span className="display text-[22px]">Rounds</span>
          </Link>
          <EventSwitch />
          <NavList />
          <div className="mt-auto px-1 text-[12px] leading-snug text-muted">
            {profile && <p className="mb-2 text-ink/80">Signed in on this device as {profile.name}.</p>}
            {NOT_AFFILIATED}
          </div>
        </div>
      </aside>

      {/* phone bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface/95 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/" className="flex items-center gap-2" aria-label="Rounds home">
          <Mark />
          <span className="display text-[20px]">Rounds</span>
        </Link>
        <button type="button" aria-expanded={open} aria-controls="phone-nav" onClick={() => setOpen((o) => !o)} className="h-9 rounded-[6px] border border-line px-3 text-[14px] font-medium">
          {open ? "Close" : "Menu"}
        </button>
      </header>
      {open && (
        <div id="phone-nav" className="border-b border-line bg-surface px-4 pb-5 pt-3 lg:hidden">
          <EventSwitch />
          <div className="mt-4">
            <NavList onPick={() => setOpen(false)} />
          </div>
        </div>
      )}

      <main className="min-w-0">
        <div className="mx-auto max-w-[1040px] px-5 pb-20 pt-8 md:px-10 md:pt-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div className="min-w-0">
              {ev && <p className="mb-2 text-[13.5px] text-muted">{ev.name}</p>}
              <h1 className="display text-[40px] md:text-[48px]">{title}</h1>
              {intro && <div className="mt-3 max-w-[62ch] text-[16px] text-ink/75">{intro}</div>}
            </div>
            {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
