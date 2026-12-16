"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EVENTS, eventBySlug, LEVELS } from "@/lib/hosa-config";
import { saveProfile, useProfile } from "@/lib/profile";
import type { RoomId } from "@/lib/rooms";
import { NOT_AFFILIATED } from "../ui";
import { Mark } from "./Mark";
import { PageHead, type Figure } from "./PageHead";
import { IconCards, IconChevron, IconCourse, IconClose, IconDrills, IconEquipment, IconGuide, IconMenu, IconOverview, IconProgress, IconSkills, IconTest, TourThumb } from "./icons";

/* The study app frame: a left rail on desktop, a top bar with a slide-down menu on phones.
   Pages render inside <AppShell title=... intro=... room=... figures=...>. With a `room`, the
   page opens on a header band carrying a live render of that clinic room; without one (a test
   in progress, a result) it gets a quiet compact header so the work stays in front. */

export const NAV = [
  { href: "/app", label: "Overview", Icon: IconOverview },
  { href: "/app/course", label: "Course", Icon: IconCourse },
  { href: "/app/skills", label: "Skills", Icon: IconSkills },
  { href: "/app/test", label: "Written test", Icon: IconTest },
  { href: "/app/drills", label: "Topic drills", Icon: IconDrills },
  { href: "/app/cards", label: "Flashcards", Icon: IconCards },
  { href: "/app/equipment", label: "Equipment", Icon: IconEquipment },
  { href: "/app/guide", label: "Event guide", Icon: IconGuide },
  { href: "/app/progress", label: "Progress", Icon: IconProgress },
];

function EventSwitch() {
  const { profile } = useProfile();
  if (!profile) return <div className="h-[88px] rounded-[8px] border border-line bg-surface" aria-hidden />;
  const ev = eventBySlug(profile.event);
  const lv = LEVELS.find((l) => l.id === profile.level)?.name ?? "Level";
  return (
    <div className="overflow-hidden rounded-[8px] border border-line bg-surface">
      <div className="relative transition-colors focus-within:bg-mint/60 hover:bg-paper">
        <span className="block px-3 pt-2 text-[12px] text-muted">Event</span>
        <span className="display block truncate px-3 pb-2.5 pr-9 text-[18px] leading-tight">{ev.name}</span>
        <IconChevron className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
        <select
          aria-label="Event"
          value={profile.event}
          onChange={(e) => saveProfile({ ...profile, event: e.target.value })}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        >
          {EVENTS.map((e) => (
            <option key={e.slug} value={e.slug}>
              {e.name}
              {e.placeholder ? " (no rating sheets yet)" : ""}
            </option>
          ))}
        </select>
      </div>
      <div className="relative flex items-center justify-between border-t border-line px-3 py-2 text-[13.5px] transition-colors focus-within:bg-mint/60 hover:bg-paper">
        <span className="text-muted">Level</span>
        <span className="flex items-center gap-1 font-medium">
          {lv}
          <IconChevron size={16} className="pointer-events-none text-muted" />
        </span>
        <select aria-label="Level" value={profile.level} onChange={(e) => saveProfile({ ...profile, level: e.target.value })} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
          {LEVELS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </div>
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
    <nav aria-label="Study app">
      <ul className="grid gap-px">
        {NAV.map(({ href, label, Icon }) => {
          const on = href === "/app" ? path === "/app" : path.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onPick}
                aria-current={on ? "page" : undefined}
                className={`group relative flex h-10 items-center gap-3 rounded-[6px] pl-3 pr-2 text-[15px] transition-colors ${on ? "bg-field/[0.07] font-medium text-field" : "text-ink/75 hover:bg-paper hover:text-ink"}`}
              >
                <span className={`absolute inset-y-2 left-0 w-[3px] rounded-r-full transition-colors ${on ? "bg-field" : "bg-transparent"}`} aria-hidden />
                <Icon className={on ? "text-field" : "text-muted group-hover:text-ink"} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <Link
        href="/world"
        onClick={onPick}
        className="mt-5 flex items-center gap-3 rounded-[8px] border border-line bg-surface p-2 pr-3 transition-colors hover:border-field/50 hover:bg-paper"
      >
        <TourThumb className="shrink-0" />
        <span className="min-w-0 leading-tight">
          <span className="block text-[14.5px] font-medium">Clinic tour</span>
          <span className="block text-[12.5px] text-muted">Walk the rooms in 3D</span>
        </span>
      </Link>
    </nav>
  );
}

function Wordmark({ size = 24 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Rounds home">
      <Mark size={size + 2} />
      <span className="display" style={{ fontSize: size }}>
        Rounds
      </span>
    </Link>
  );
}

export function AppShell({
  title,
  intro,
  actions,
  children,
  room,
  figures,
  tone = "field",
  kicker,
}: {
  title: string;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  /** a clinic room to render in the header band */
  room?: RoomId;
  /** key numbers for this page, shown as labelled figures in the band */
  figures?: Figure[];
  tone?: "field" | "linen";
  /** the small line above the title (defaults to the event name) */
  kicker?: React.ReactNode;
}) {
  const { profile, ready } = useProfile();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (ready && !profile) router.replace("/start");
  }, [ready, profile, router]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const ev = profile ? eventBySlug(profile.event) : null;
  const lv = profile ? LEVELS.find((l) => l.id === profile.level)?.name : null;
  const kick = kicker ?? (ev ? `${ev.name}${lv ? `, ${lv} level` : ""}` : null);

  return (
    <div className="min-h-svh bg-paper text-ink lg:grid lg:grid-cols-[264px_1fr]">
      {/* rail */}
      <aside className="hidden border-r border-line bg-surface lg:block">
        <div className="sticky top-0 flex h-svh flex-col gap-7 overflow-y-auto px-4 pb-5 pt-6">
          <div className="px-1">
            <Wordmark />
          </div>
          <EventSwitch />
          <NavList />
          <div className="mt-auto border-t border-line px-1 pt-4 text-[12px] leading-snug text-muted">
            {profile && (
              <p className="mb-2 flex items-center gap-2 text-[13px] text-ink/80">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-field text-[11.5px] font-semibold text-linen" aria-hidden>
                  {profile.name.slice(0, 1).toUpperCase()}
                </span>
                {profile.name}, on this device
              </p>
            )}
            {NOT_AFFILIATED}
          </div>
        </div>
      </aside>

      {/* phone bar */}
      <div className="sticky top-0 z-30 lg:hidden">
        <header className="flex h-14 items-center justify-between border-b border-line bg-surface px-4">
          <Wordmark size={21} />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="phone-nav"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 items-center gap-2 rounded-[6px] border border-line px-3 text-[14.5px] font-medium"
          >
            {open ? <IconClose size={18} /> : <IconMenu size={18} />}
            {open ? "Close" : "Menu"}
          </button>
        </header>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="phone-nav"
              key="menu"
              initial={reduce ? false : { height: 0 }}
              animate={{ height: "auto" }}
              exit={reduce ? undefined : { height: 0 }}
              transition={{ duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }}
              className="absolute inset-x-0 top-14 overflow-hidden border-b border-line bg-surface shadow-float"
            >
              <div className="max-h-[calc(100svh-56px)] overflow-y-auto px-4 pb-6 pt-4">
                <EventSwitch />
                <div className="mt-4">
                  <NavList onPick={() => setOpen(false)} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <main className="flex min-w-0 flex-col">
        {room ? (
          <PageHead room={room} tone={tone} kicker={kick} title={title} intro={intro} figures={figures} actions={actions} />
        ) : (
          <div className="border-b border-line bg-surface">
            <div className="mx-auto flex max-w-[1120px] flex-wrap items-end justify-between gap-4 px-5 py-6 md:px-10 md:py-8">
              <div className="min-w-0">
                {kick && <p className="mb-1.5 text-[13.5px] text-muted">{kick}</p>}
                <h1 className="display text-[32px] md:text-[40px]">{title}</h1>
                {intro && <div className="mt-2 max-w-[62ch] text-[16px] text-ink/75">{intro}</div>}
              </div>
              {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
            </div>
          </div>
        )}
        <div className="mx-auto w-full max-w-[1120px] flex-1 px-5 pb-16 pt-8 md:px-10 md:pt-12">{children}</div>
        <footer className="border-t border-line px-5 py-5 text-[12.5px] text-muted md:px-10 lg:hidden">{NOT_AFFILIATED}</footer>
      </main>
    </div>
  );
}
