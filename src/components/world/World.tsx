"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ROOMS, roomById, type RoomId } from "@/lib/rooms";
import { useProfile } from "@/lib/profile";
import { LevelPicker } from "../LevelPicker";
import { Stick, useJoystick } from "../useJoystick";
import { ViewButton } from "./view";
import { createLobbyState, type LobbyLabels, type LobbyState } from "./Lobby";
import { LAST_ROOM } from "./corridor/layout";

const Lobby = dynamic(() => import("./Lobby"), { ssr: false });

export { LAST_ROOM };

export function World() {
  const router = useRouter();
  const { profile, ready } = useProfile();
  const state = useRef<LobbyState>(createLobbyState());
  const labels = useRef<LobbyLabels>({ doors: [], me: null });
  const [near, setNear] = useState<RoomId | null>(null);
  const [entering, setEntering] = useState<RoomId | null>(null);
  const [walkingTo, setWalkingTo] = useState<RoomId | null>(null);
  const [hintGone, setHintGone] = useState(false);
  const [back, setBack] = useState<RoomId | null>(null);
  const { stick, handlers } = useJoystick(() => state.current.input, () => {
    setHintGone(true);
    setWalkingTo(null);
  });

  // leaving the corridor: clear the door animation so it's never still covering the screen on return
  useLayoutEffect(
    () => () => {
      setEntering(null);
      setWalkingTo(null);
      setNear(null);
    },
    [],
  );

  // come back out of the door you just used
  useEffect(() => {
    const id = sessionStorage.getItem(LAST_ROOM) as RoomId | null;
    const room = id && ROOMS.find((r) => r.id === id);
    if (room) {
      state.current = createLobbyState({ x: room.x, z: -2.9, yaw: 0 });
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from session storage
      setBack(room.id);
      setHintGone(true);
    }
  }, []);

  useEffect(() => {
    if (ready && !profile) router.replace("/start");
  }, [ready, profile, router]);

  const walkTo = useCallback((id: RoomId) => {
    state.current.target = id;
    setWalkingTo(id);
    setHintGone(true);
  }, []);

  useEffect(() => {
    const keys = new Set<string>();
    const MOVE = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"];
    const typing = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    };
    const sync = () => {
      const i = state.current.input;
      i.x = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
      i.y = (keys.has("w") || keys.has("arrowup") ? 1 : 0) - (keys.has("s") || keys.has("arrowdown") ? 1 : 0);
      if (i.x || i.y) {
        setHintGone(true);
        setWalkingTo(null);
      }
    };
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const k = e.key.toLowerCase();
      if (MOVE.includes(k)) {
        e.preventDefault();
        keys.add(k);
        sync();
      } else if (k === "e" && state.current.near) walkTo(state.current.near);
    };
    const up = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
      sync();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [walkTo]);

  const onEnter = useCallback(
    (id: RoomId) => {
      setEntering(id);
      sessionStorage.setItem(LAST_ROOM, id);
      setTimeout(() => router.push(roomById(id).href), 950);
    },
    [router],
  );
  const onNear = useCallback((id: RoomId | null) => setNear(id), []);

  // TODO(backend): when a partner is online, show their bean here and a "went into the Skills Lab" toast.
  const nearRoom = near ? roomById(near) : null;
  const enteringRoom = entering ? roomById(entering) : null;
  const backRoom = back ? roomById(back) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="world-sky fixed inset-0 select-none overflow-hidden">
        <div className="absolute inset-0" {...handlers}>
          {profile && <Lobby state={state} labels={labels} color={profile.color} onEnter={onEnter} onNear={onNear} />}
        </div>
        <div aria-hidden className="paper-grain pointer-events-none absolute inset-0" />

        {/* labels that ride on the 3D */}
        <div className="pointer-events-none absolute inset-0">
          {ROOMS.map((r, i) => (
            <div
              key={r.id}
              ref={(el) => {
                labels.current.doors[i] = el;
              }}
              className="absolute left-0 top-0 will-change-transform"
              style={{ opacity: 0 }}
            >
              <button
                type="button"
                onClick={() => walkTo(r.id)}
                className={`pointer-events-auto whitespace-nowrap rounded-md border border-line px-3 py-1 text-[13px] font-medium text-ink shadow-float transition-transform ${
                  near === r.id ? "scale-110" : ""
                }`}
                style={{ background: near === r.id ? "var(--mint)" : "var(--surface)" }}
              >
                {r.name}
              </button>
            </div>
          ))}
          {profile && (
            <div ref={(el) => void (labels.current.me = el)} className="absolute left-0 top-0" style={{ opacity: 0 }}>
              <span className="rounded-md bg-ink px-2 py-0.5 text-[11px] font-medium text-white">{profile.name}</span>
            </div>
          )}
        </div>

        <header className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 md:p-6">
          <div className="pointer-events-auto flex items-center gap-1 rounded-[10px] border border-line bg-surface px-3.5 py-1.5 shadow-float">
            <span className="font-display text-[20px] leading-none text-ink">Corridor</span>
            <span aria-hidden className="mx-2 h-4 w-px bg-line" />
            <Link href="/app" className="text-[13px] font-medium text-teal hover:underline">
              Back to study app
            </Link>
          </div>
          {profile && (
            <div className="flex flex-col items-end gap-2">
              <Link
                href="/start"
                className="pointer-events-auto flex items-center gap-2 rounded-md border border-line bg-surface py-1 pl-1 pr-3 text-[13px] font-medium text-ink shadow-float"
              >
                <span className="h-6 w-6 rounded-[5px] border border-line" style={{ background: profile.color }} />
                <span className="max-w-[10rem] truncate">{profile.partner ? `${profile.name} & ${profile.partner}` : profile.name}</span>
              </Link>
              <LevelPicker />
            </div>
          )}
        </header>

        {/* greeting / hint as a speech bubble */}
        <AnimatePresence>
          {!hintGone && !entering && profile && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 0.9, type: "spring", stiffness: 400, damping: 22 } }}
              exit={{ opacity: 0, y: -8 }}
              className="pointer-events-none absolute left-1/2 top-20 w-[min(88vw,360px)] -translate-x-1/2 rounded-[10px] border border-line bg-surface px-4 py-3 text-ink shadow-float md:top-24"
            >
              <div className="font-display text-[19px] leading-tight">Welcome in, {profile.name}.</div>
              <div className="mt-1 text-[14px] leading-snug text-muted">
                <span className="hidden md:inline">Walk with WASD or the arrow keys, or click a door sign. </span>
                <span className="md:hidden">Drag anywhere to walk, or tap a door sign. </span>
                Walk through a door to go in.
              </div>
            </motion.div>
          )}
          {backRoom && !entering && (
            <motion.div
              key="back"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onAnimationComplete={() => setTimeout(() => setBack(null), 2600)}
              className="pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 rounded-md border border-line bg-surface px-4 py-2 text-[14px] text-ink shadow-float md:top-24"
            >
              Back from the {backRoom.name}
            </motion.div>
          )}
        </AnimatePresence>

        {profile && !entering && (
          <div className="pointer-events-none absolute bottom-[5.25rem] right-3 flex gap-1.5 md:bottom-24 md:right-6">
            <ViewButton />
          </div>
        )}

        <Stick stick={stick} />

        {/* bottom: the door you're next to, or every room */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:p-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {nearRoom && !entering ? (
              <motion.div
                key={nearRoom.id}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
                className="pointer-events-auto mx-auto flex max-w-md items-center gap-3 rounded-[10px] border border-line bg-surface p-2.5 pl-3 shadow-float"
              >
                <span className="h-11 w-11 shrink-0 rounded-md border border-line" style={{ background: nearRoom.color }} />
                <div className="min-w-0 flex-1">
                  <div className="font-display text-[19px] leading-tight text-ink">{nearRoom.name}</div>
                  <div className="truncate text-[13px] text-muted">{nearRoom.does}</div>
                </div>
                <button
                  type="button"
                  onClick={() => walkTo(nearRoom.id)}
                  className="shrink-0 rounded-md bg-ink px-4 py-2 text-[14px] font-medium text-white"
                >
                  Go in
                </button>
              </motion.div>
            ) : !entering ? (
              <motion.nav
                key="rooms"
                aria-label="Rooms"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                className="pointer-events-auto -mx-3 flex gap-2 overflow-x-auto px-3 pb-2 pt-1 [scrollbar-width:none] md:mx-auto md:max-w-fit"
              >
                {ROOMS.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    onClick={() => walkTo(r.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-md border border-line py-1.5 pl-2.5 pr-3.5 text-[13px] font-medium shadow-float ${
                      walkingTo === r.id ? "bg-ink text-white" : "bg-surface text-ink"
                    }`}
                  >
                    <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} />
                    {walkingTo === r.id ? `Walking to the ${r.name}` : r.name}
                  </button>
                ))}
              </motion.nav>
            ) : null}
          </AnimatePresence>
        </div>

        {/* through the door: the room's colour opens like an iris */}
        <AnimatePresence>
          {enteringRoom && (
            <motion.div
              className="fixed inset-0 z-50 grid place-items-center"
              style={{ background: "var(--paper)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <motion.div
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.35 }}
                className="px-6 text-center"
              >
                <div className="font-display text-[clamp(2.4rem,8vw,4.5rem)] leading-none tracking-[-0.02em] text-ink">
                  {enteringRoom.name}
                </div>
                <div className="mt-4 text-[16px] text-muted">{enteringRoom.does}</div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
