"use client";
/* eslint-disable react-hooks/immutability -- per-frame mutation of refs and the walking state is the R3F way */

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ROOMS, type RoomId } from "@/lib/rooms";
import { useProfile } from "@/lib/profile";
import { StageFX, StageLights, useStageQuality } from "./Stage";
import { Character, type CharacterHandle } from "./Character";
import { closeCam, Enclosure, getView, steer } from "./view";
import { Hall } from "./corridor/Hall";
import { Door } from "./corridor/Doors";
import { Furniture } from "./corridor/Furniture";
import { AISLE_Z, DOOR_Z, SPAWN, keepOut } from "./corridor/layout";

/* The hospital corridor: a long cut-away hall, one door per room.
   Floor x -13..13, z -5..5. Back wall (with the doors) at z = -5. All collision data is in
   corridor/layout.ts; scripts/check-corridor.mts checks it. */

export interface LobbyState {
  x: number;
  z: number;
  yaw: number;
  input: { x: number; y: number }; // -1..1, screen space (y = up the screen)
  target: RoomId | null; // auto-walk destination
  near: RoomId | null;
  entering: RoomId | null;
  moving: number;
  trail: { x: number; z: number }[];
}

export function createLobbyState(spawn?: { x: number; z: number; yaw: number }): LobbyState {
  const s = spawn ?? SPAWN;
  return { ...s, input: { x: 0, y: 0 }, target: null, near: null, entering: null, moving: 0, trail: [{ x: s.x, z: s.z }] };
}

export interface LobbyLabels {
  doors: (HTMLDivElement | null)[];
  me: HTMLDivElement | null;
}

function lerpAngle(a: number, b: number, k: number) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * k;
}

function Controller({
  state,
  me,
  labels,
  onEnter,
  onNear,
}: {
  state: React.MutableRefObject<LobbyState>;
  me: React.RefObject<CharacterHandle | null>;
  labels: React.MutableRefObject<LobbyLabels>;
  onEnter: (id: RoomId) => void;
  onNear: (id: RoomId | null) => void;
}) {
  const { camera, size } = useThree();
  const phase = useRef(0);
  const cam = useRef<THREE.Vector3 | null>(null);
  const look = useRef(new THREE.Vector3());
  const lastNear = useRef<RoomId | null>(null);
  const v = useMemo(() => new THREE.Vector3(), []);
  const camYaw = useRef(state.current.yaw);
  const lookGoal = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }, raw) => {
    const dt = Math.min(raw, 0.05);
    const s = state.current;
    const t = clock.elapsedTime;
    const SPEED = 4.2;

    // desired direction: screen-space input, else auto-walk to a door
    const view = getView();
    let dx = s.input.x;
    let dz = -s.input.y;
    let amount = Math.min(1, Math.hypot(dx, dz));
    let steered = false;
    if (view !== "top" && amount > 0.05 && !s.entering) {
      const g = steer(view, s.input, s.yaw, dt);
      s.yaw = g.yaw;
      dx = g.dx;
      dz = g.dz;
      amount = g.amount;
      steered = true;
      if (amount <= 0.05) s.target = null;
    }
    if (amount > 0.05) s.target = null;
    else if (s.target && !s.entering) {
      const room = ROOMS.find((r) => r.id === s.target)!;
      // out to the clear aisle, along it until lined up with the door, then straight in
      const gx = room.x - s.x;
      if (Math.abs(gx) > 0.25) {
        dx = gx;
        dz = AISLE_Z - s.z;
      } else {
        dx = gx;
        dz = DOOR_Z - 0.1 - s.z;
      }
      amount = 1;
    }
    if (s.entering) amount = 0;

    if (amount > 0.05) {
      const len = Math.hypot(dx, dz) || 1;
      dx /= len;
      dz /= len;
      if (!steered) s.yaw = lerpAngle(s.yaw, Math.atan2(dx, dz), 1 - Math.exp(-14 * dt));
      const step = SPEED * amount * dt;
      s.x += dx * step;
      s.z += dz * step;
      phase.current += step / 0.3;
    }
    s.moving += ((amount > 0.05 ? amount : 0) - s.moving) * (1 - Math.exp(-10 * dt));

    // walls and furniture
    keepOut(s);

    // doors
    let near: RoomId | null = null;
    let best = Infinity;
    for (const r of ROOMS) {
      const d = Math.hypot(s.x - r.x, s.z - DOOR_Z);
      if (!s.entering && Math.abs(s.x - r.x) < 0.6 && s.z < DOOR_Z + 0.25) {
        s.entering = r.id;
        s.target = null;
        onEnter(r.id);
      }
      if (d < 3 && d < best) {
        best = d;
        near = r.id;
      }
    }
    if (near !== lastNear.current) {
      lastNear.current = near;
      s.near = near;
      onNear(near);
    }

    // trail, kept for when a partner joins // TODO(backend): publish s.x, s.z, s.yaw to the partner here
    const last = s.trail[s.trail.length - 1];
    if (Math.hypot(last.x - s.x, last.z - s.z) > 0.15) {
      s.trail.push({ x: s.x, z: s.z });
      if (s.trail.length > 30) s.trail.shift();
    }

    if (me.current) {
      me.current.root.position.set(s.x, 0, s.z);
      // walking into a door: step through it
      if (s.entering) me.current.root.position.z -= 0.4;
      me.current.root.rotation.y = s.yaw;
      me.current.pose(phase.current, s.moving, t);
    }

    // camera: high three-quarter follow, pulled back on tall screens
    const portrait = size.width < size.height;
    const goal = v;
    if (view === "top") {
      goal.set(s.x * (portrait ? 0.95 : 0.75), portrait ? 13.5 : 7.4, s.z + (portrait ? 15 : 9.2));
      lookGoal.set(s.x * (portrait ? 0.92 : 0.8), 1.7, s.z - 2.6);
      camYaw.current = s.yaw;
    } else {
      closeCam(view, s, camYaw, dt, goal, lookGoal, { x0: -12.7, x1: 12.7, z0: -4.6, z1: 4.75 }, 1.45);
    }
    if (!cam.current) cam.current = goal.clone();
    const k = view === "first" ? 1 - Math.exp(-14 * dt) : 1 - Math.exp(-4 * dt);
    cam.current.lerp(goal, k);
    camera.position.copy(cam.current);
    look.current.lerp(lookGoal, view === "first" ? k : 1 - Math.exp(-5 * dt));
    camera.lookAt(look.current);
    if (me.current) me.current.root.visible = view !== "first";

    // DOM labels
    const place = (el: HTMLDivElement | null, x: number, y: number, z: number) => {
      if (!el) return;
      v.set(x, y, z).project(camera);
      el.style.transform = `translate3d(${(v.x * 0.5 + 0.5) * size.width}px, ${(-v.y * 0.5 + 0.5) * size.height}px, 0) translate(-50%, -100%)`;
      el.style.opacity = v.z < 1 ? "1" : "0";
    };
    ROOMS.forEach((r, i) => place(labels.current.doors[i], r.x, 3.95, -4.9));
    place(labels.current.me, s.x, 1.6, s.z);
  });
  return null;
}

export default function Lobby({
  state,
  labels,
  color,
  onEnter,
  onNear,
}: {
  state: React.MutableRefObject<LobbyState>;
  labels: React.MutableRefObject<LobbyLabels>;
  color: string;
  onEnter: (id: RoomId) => void;
  onNear: (id: RoomId | null) => void;
}) {
  const me = useRef<CharacterHandle>(null);
  const { profile } = useProfile();
  const [quality, , monitor] = useStageQuality();
  return (
    <Canvas shadows={quality !== "low"} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} camera={{ fov: 40, near: 0.1, far: 120, position: [0, 8, 12] }} style={{ touchAction: "none" }}>
      {monitor}
      <StageLights half={14} depth={8} quality={quality} warm="#fffaf0" sky="#f4fffb" ground="#a9c9bf" />
      <Hall />
      {ROOMS.map((r) => (
        <Door key={r.id} room={r} />
      ))}
      <Furniture />
      <Enclosure x0={-13} x1={13} z0={-5} z1={5} h={4.8} sideFrom={2.4} wall="#f3f8f6" wain="#e3efe9" trim="#fbfaf5" ceiling="#fbfaf5" />
      <Character ref={me} color={color} costume="scrubs" look={profile?.look} />
      <Controller state={state} me={me} labels={labels} onEnter={onEnter} onNear={onNear} />
      <StageFX quality={quality} />
    </Canvas>
  );
}

