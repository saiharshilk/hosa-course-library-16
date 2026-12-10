"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EVENTS, LEVELS, eventBySlug } from "@/lib/hosa-config";
import { saveProfile, useProfile } from "@/lib/profile";

export const LEVEL_COLORS: Record<string, string> = { regional: "#fbe38a", state: "#a9d8e6", ilc: "#a6e3d3" };

/** The "Training for: Phlebotomy, State" pill. Opens a small card to switch event and level. */
export function LevelPicker({ className = "" }: { className?: string }) {
  const { profile } = useProfile();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  if (!profile) return null;
  const level = LEVELS.find((l) => l.id === profile.level) ?? LEVELS[0];
  const event = eventBySlug(profile.event);
  const set = (patch: Partial<typeof profile>) => saveProfile({ ...profile, ...patch });

  return (
    <div ref={box} className={`pointer-events-auto relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border-[2.5px] border-ink bg-cream py-1 pl-1.5 pr-3 text-[13px] font-[750] text-ink shadow-[0_3px_0_var(--ink)] active:translate-y-0.5 active:shadow-none"
      >
        <span className="rounded-full border-2 border-ink px-2 py-px text-[12px] font-[800]" style={{ background: LEVEL_COLORS[level.id] }}>
          {level.name}
        </span>
        <span className="hidden max-w-[10rem] truncate sm:inline">{event.name}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={open ? "rotate-180" : ""}>
          <path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -6, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-[calc(100%+8px)] z-50 w-[min(86vw,330px)] rounded-[20px] border-[3px] border-ink bg-cream p-2.5 text-left text-ink shadow-[0_5px_0_var(--ink)]"
          >
            <p className="px-1.5 pb-1.5 text-[12.5px] font-bold text-ink/60">Level</p>
            <div role="radiogroup" aria-label="Level" className="mb-2.5 flex gap-1.5">
              {LEVELS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="radio"
                  aria-checked={l.id === level.id}
                  onClick={() => set({ level: l.id })}
                  className={`flex-1 rounded-2xl border-[2.5px] py-1.5 text-[14px] font-[800] ${l.id === level.id ? "border-ink" : "border-transparent hover:border-ink/30"}`}
                  style={{ background: l.id === level.id ? LEVEL_COLORS[l.id] : undefined }}
                >
                  {l.name}
                </button>
              ))}
            </div>
            <p className="px-1.5 pb-1.5 text-[12.5px] font-bold text-ink/60">Event</p>
            <div role="radiogroup" aria-label="Event" className="max-h-[38svh] space-y-1 overflow-y-auto pr-1">
              {EVENTS.map((e) => (
                <button
                  key={e.slug}
                  type="button"
                  role="radio"
                  aria-checked={e.slug === event.slug}
                  onClick={() => {
                    set({ event: e.slug });
                    setOpen(false);
                  }}
                  className={`block w-full rounded-xl border-[2.5px] px-2.5 py-1.5 text-left text-[14px] font-[750] ${e.slug === event.slug ? "border-ink bg-mint" : "border-transparent hover:border-ink/30"}`}
                >
                  {e.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
