"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { roomById, type RoomId } from "@/lib/rooms";
import { useProfile } from "@/lib/profile";
import { eventBySlug } from "@/lib/hosa-config";
import { Stick, useJoystick } from "../useJoystick";
import { ViewButton } from "../world/view";
import { createWalk, type WalkState } from "./RoomStage";
import { ROOM_DATA } from "./sets/data";
import type { Reaction } from "./types";

const RoomStage = dynamic(() => import("./RoomStage"), { ssr: false });

/** A walk-in room: the 3D room fills the screen, the host talks in a pinned bubble, and when you
    reach a spot its activity slides up from the bottom. */
export function WalkShell({
  room,
  says,
  talking = false,
  reaction = null,
  buzzAt = 0,
  hint,
  onArrive,
  onLeave,
  children,
}: {
  room: RoomId;
  says: React.ReactNode;
  talking?: boolean;
  reaction?: Reaction;
  buzzAt?: number;
  hint: React.ReactNode;
  onArrive?: (id: string) => void;
  onLeave?: () => void;
  children: (at: string, leave: () => void) => React.ReactNode;
}) {
  const r = roomById(room);
  const data = ROOM_DATA[room];
  const { profile } = useProfile();
  const walk = useRef<WalkState>(createWalk());
  const bubble = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState<string | null>(null);
  const [moved, setMoved] = useState(false);
  const { stick, handlers } = useJoystick(
    () => walk.current.input,
    () => setMoved(true),
  );

  const arrive = useCallback(
    (id: string) => {
      setAt(id);
      onArrive?.(id);
    },
    [onArrive],
  );
  const leave = useCallback(() => {
    const s = walk.current;
    const spot = data.spots.find((p) => p.id === s.at);
    s.at = null;
    if (spot) s.target = { x: spot.stand[0], z: Math.min(spot.stand[1] + 1.7, 5.6) };
    setAt(null);
    onLeave?.();
  }, [data, onLeave]);

  // WASD / arrows walk you around; Escape steps back from a spot
  useEffect(() => {
    const keys = new Set<string>();
    const MOVE = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"];
    const sync = () => {
      const i = walk.current.input;
      i.x = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
      i.y = (keys.has("w") || keys.has("arrowup") ? 1 : 0) - (keys.has("s") || keys.has("arrowdown") ? 1 : 0);
      if (i.x || i.y) {
        walk.current.target = null;
        setMoved(true);
      }
    };
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, select");
      if (k === "escape" && walk.current.at) {
        leave();
        return;
      }
      if (walk.current.at || typing || !MOVE.includes(k)) return;
      e.preventDefault();
      keys.add(k);
      sync();
    };
    const up = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
      if (!walk.current.at) sync();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [leave]);

  const goTo = (id: string) => {
    const spot = data.spots.find((p) => p.id === id);
    if (!spot || walk.current.at) return;
    walk.current.target = { x: spot.stand[0], z: spot.stand[1] };
    setMoved(true);
  };

   
  const stickHandlers = at ? {} : handlers;

  return (
    <div className="world-sky fixed inset-0 select-none overflow-hidden text-ink">
      <div className="absolute inset-0" {...stickHandlers} style={{ touchAction: "none" }}>
        <RoomStage room={room} walk={walk} onArrive={arrive} talking={talking} reaction={reaction} buzzAt={buzzAt} bubble={bubble} />
      </div>
      <div aria-hidden className="paper-grain pointer-events-none absolute inset-0" />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-40" style={{ background: "var(--paper)" }} initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.5 }} />

      {/* the host's speech bubble, pinned over their head */}
      <div ref={bubble} aria-live="polite" className="pointer-events-none absolute left-0 top-0 z-[5] w-[min(88vw,420px)] opacity-0 transition-opacity duration-200 will-change-transform">
        <div className="relative mb-3 rounded-[10px] border border-line bg-surface px-4 py-3 text-[14.5px] leading-snug shadow-float">
          <span className="mb-0.5 block text-[12px] font-medium text-muted">{data.host.name}</span>
          {says}
          <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-line bg-surface" />
        </div>
      </div>

      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-4 md:p-6">
        <Link
          href="/world"
          className="pointer-events-auto flex items-center gap-2 rounded-md border border-line bg-surface py-1.5 pl-2.5 pr-3.5 text-[14px] font-medium shadow-float"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M14 8H3M7 3.5 2.5 8 7 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Corridor
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {profile?.partner && (
            <span className="hidden rounded-md border border-line bg-surface px-3 py-1 text-[13px] sm:inline">With {profile.partner}</span>
          )}
          {profile && (
            <Link href="/start?step=event" className="pointer-events-auto hidden rounded-md border border-line bg-surface px-3 py-1 text-[13px] sm:inline">
              {eventBySlug(profile.event).name}
            </Link>
          )}
          <span className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 font-display text-[18px] leading-none shadow-float">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} />
            {r.name}
          </span>
        </div>
      </header>

      <Stick stick={stick} />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:p-6">
        {!at && (
          <div className="mx-auto mb-2 flex max-w-2xl justify-end">
            <ViewButton />
          </div>
        )}
        <AnimatePresence mode="popLayout" initial={false}>
          {at ? (
            <motion.div
              key={`at-${at}`}
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="pointer-events-auto mx-auto max-h-[60svh] max-w-2xl overflow-y-auto rounded-[10px] border border-line bg-surface p-4 shadow-float md:p-5"
            >
              {/* eslint-disable-next-line react-hooks/refs -- leave() only touches the walk ref when clicked */}
              {children(at, leave)}
            </motion.div>
          ) : (
            <motion.div
              key="hint"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="pointer-events-auto mx-auto max-w-md rounded-[10px] border border-line bg-surface p-3.5 shadow-float"
            >
              <div className="text-[14px]">{hint}</div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {data.spots.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(s.id)}
                    className="flex items-center gap-2 rounded-md border border-line bg-surface py-1 pl-2 pr-3 text-[13px] font-medium hover:bg-mint"
                  >
                    <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                    Walk to {s.label}
                  </button>
                ))}
              </div>
              {!moved && (
                <p className="mt-2 text-[12.5px] text-muted">
                  <span className="hidden md:inline">WASD or arrow keys to walk, or click the floor. Esc steps back.</span>
                  <span className="md:hidden">Drag anywhere to walk, or tap the floor.</span>
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
