/* eslint-disable react-hooks/immutability -- three.js scene state is mutated per frame inside useFrame, by design */
"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Character, type CharacterHandle } from "../world/Character";
import { StageFX, StageLights, useStageQuality } from "../world/Stage";
import { Enclosure, closeCam, getView, steer } from "../world/view";
import { partnerColorOf, useProfile } from "@/lib/profile";
import type { RoomId } from "@/lib/rooms";
import { BOUNDS, ROOM, SPAWN, type Box, type Reaction, type RoomData } from "./types";
import { ROOM_DATA } from "./sets/data";
import { SETS } from "./sets";

/* A room you walk around in. You come in at the door, walk (keys, thumb-stick or tap the floor)
   to a glowing spot, and the moment you arrive the room's activity starts. */

export interface WalkState {
  input: { x: number; y: number };
  target: { x: number; z: number } | null;
  x: number;
  z: number;
  yaw: number;
  at: string | null;
  armed: boolean;
  left?: string | null;
}

export const createWalk = (): WalkState => ({ input: { x: 0, y: 0 }, target: null, x: SPAWN[0], z: SPAWN[1], yaw: Math.PI, at: null, armed: true });

const BODY = 0.32;

export function collide(d: RoomData, p: { x: number; z: number }) {
  const [x0, z0, x1, z1] = BOUNDS;
  p.x = THREE.MathUtils.clamp(p.x, x0, x1);
  p.z = THREE.MathUtils.clamp(p.z, z0, z1);
  for (const [bx0, bz0, bx1, bz1] of d.boxes) {
    const cx = THREE.MathUtils.clamp(p.x, bx0, bx1);
    const cz = THREE.MathUtils.clamp(p.z, bz0, bz1);
    const dx = p.x - cx;
    const dz = p.z - cz;
    const dist = Math.hypot(dx, dz);
    if (dist < BODY) {
      if (dist < 1e-4) p.z = bz1 + BODY;
      else {
        p.x = cx + (dx / dist) * BODY;
        p.z = cz + (dz / dist) * BODY;
      }
    }
  }
}

function lerpAngle(a: number, b: number, k: number) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * k;
}

/** Pulsing floor rings at each spot; hidden while you stand on it. */
function Rings({ data, walk }: { data: RoomData; walk: React.RefObject<WalkState> }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((m, i) => {
      const spot = data.spots[i];
      m.visible = walk.current.at !== spot.id;
      const s = 1 + Math.sin(clock.elapsedTime * 3 + i) * 0.08;
      m.scale.set(s, s, 1);
    });
  });
  return (
    <group ref={group}>
      {data.spots.map((s) => (
        <mesh key={s.id} position={[s.stand[0], 0.03, s.stand[1]]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.36, 0.5, 40]} />
          <meshToonMaterial color={s.color} emissive={s.color} emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Cast({
  data,
  walk,
  onArrive,
  talking,
  reaction,
  bubble,
  buzzAt,
}: {
  data: RoomData;
  walk: React.RefObject<WalkState>;
  onArrive: (id: string) => void;
  talking: boolean;
  reaction: Reaction;
  bubble: React.RefObject<HTMLDivElement | null>;
  buzzAt: number;
}) {
  const { profile } = useProfile();
  const me = useRef<CharacterHandle>(null);
  const partner = useRef<CharacterHandle>(null);
  const npc = useRef<CharacterHandle>(null);
  const phase = useRef(0);
  const moving = useRef(0);
  const pal = useRef({ x: SPAWN[0] + 1.1, z: SPAWN[1] + 0.4, yaw: Math.PI, phase: 0 });
  const trail = useRef<{ x: number; z: number }[]>([{ x: SPAWN[0], z: SPAWN[1] }]);
  const v = useMemo(() => new THREE.Vector3(), []);
  const camGoal = useMemo(() => new THREE.Vector3(), []);
  const lookGoal = useMemo(() => new THREE.Vector3(), []);
  const look = useRef(new THREE.Vector3(0, 1.2, 0));
  const camYaw = useRef(Math.PI);
  const look2 = useMemo(() => new THREE.Vector3(), []);
  const { camera, size } = useThree();
  const H = data.host;
  const hasPartner = !!profile?.partner;

  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05);
    const t = clock.elapsedTime;
    const s = walk.current;
    const spot = data.spots.find((p) => p.id === s.at);
    const portrait = size.width / size.height < 0.9;
    const view = getView();

    /* ---- you ---- */
    let amount = 0;
    if (spot) {
      s.x += (spot.stand[0] - s.x) * (1 - Math.exp(-8 * dt));
      s.z += (spot.stand[1] - s.z) * (1 - Math.exp(-8 * dt));
      s.yaw = lerpAngle(s.yaw, spot.face, 1 - Math.exp(-8 * dt));
      s.target = null;
    } else {
      let dx = s.input.x;
      let dz = -s.input.y;
      let steered = false;
      if (view !== "top" && Math.hypot(dx, dz) > 0.05) {
        const g = steer(view, s.input, s.yaw, dt);
        s.yaw = g.yaw;
        dx = g.dx;
        dz = g.dz;
        steered = true;
        s.target = null;
      }
      if (!dx && !dz && s.target) {
        dx = s.target.x - s.x;
        dz = s.target.z - s.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.12) s.target = null;
        else {
          dx /= d;
          dz /= d;
          if (d < 0.6) {
            dx *= d / 0.6;
            dz *= d / 0.6;
          }
        }
      }
      amount = Math.min(1, Math.hypot(dx, dz));
      if (amount > 0.05) {
        const step = 3.1 * amount * dt;
        s.x += (dx / Math.hypot(dx, dz)) * step;
        s.z += (dz / Math.hypot(dx, dz)) * step;
        if (!steered) s.yaw = lerpAngle(s.yaw, Math.atan2(dx, dz), 1 - Math.exp(-12 * dt));
        phase.current += step / 0.3;
      }
      collide(data, s);
      if (!s.armed) {
        const last = data.spots.find((p) => p.id === s.left);
        if (!last || Math.hypot(s.x - last.stand[0], s.z - last.stand[1]) > last.r + 0.6) s.armed = true;
      }
      for (const p of data.spots) {
        if (s.armed && Math.hypot(s.x - p.stand[0], s.z - p.stand[1]) < p.r) {
          s.at = p.id;
          s.left = p.id;
          s.armed = false;
          s.input.x = s.input.y = 0;
          onArrive(p.id);
          break;
        }
      }
    }
    moving.current += (amount - moving.current) * (1 - Math.exp(-10 * dt));
    const hop = buzzAt && performance.now() - buzzAt < 450 ? Math.sin(((performance.now() - buzzAt) / 450) * Math.PI) * 0.22 : 0;
    if (me.current) {
      me.current.root.position.set(s.x, hop, s.z);
      me.current.root.rotation.y = s.yaw;
      me.current.pose(phase.current, moving.current, t);
    }

    /* ---- your partner: follows you around, stands beside you at a spot.
       // TODO(backend): drive this from your partner's real position when they're online ---- */
    const last = trail.current[trail.current.length - 1];
    if (Math.hypot(last.x - s.x, last.z - s.z) > 0.15) {
      trail.current.push({ x: s.x, z: s.z });
      if (trail.current.length > 30) trail.current.shift();
    }
    const pp = pal.current;
    const goal = spot ? { x: spot.partner[0], z: spot.partner[1] } : trail.current[Math.max(0, trail.current.length - 7)];
    const gx = goal.x - pp.x;
    const gz = goal.z - pp.z;
    const gd = Math.hypot(gx, gz);
    const toMe = Math.hypot(s.x - pp.x, s.z - pp.z);
    const pm = gd > 0.2 && (spot || toMe > 1.1) ? Math.min(1, gd / 1.0) : 0;
    if (pm > 0) {
      const step = 3.2 * pm * dt;
      pp.x += (gx / gd) * step;
      pp.z += (gz / gd) * step;
      pp.yaw = lerpAngle(pp.yaw, Math.atan2(gx, gz), 1 - Math.exp(-10 * dt));
      pp.phase += step / 0.28;
      collide(data, pp);
    } else {
      pp.yaw = lerpAngle(pp.yaw, spot ? spot.face : Math.atan2(s.x - pp.x, s.z - pp.z), 1 - Math.exp(-4 * dt));
    }
    if (partner.current) {
      partner.current.root.visible = hasPartner;
      partner.current.root.position.set(pp.x, 0, pp.z);
      partner.current.root.rotation.y = pp.yaw;
      partner.current.pose(pp.phase, pm, t + 1.3);
    }

    /* ---- the host: faces you, talks, reacts ---- */
    const n = npc.current;
    if (n) {
      n.root.position.set(...H.pos);
      n.root.rotation.set(0, THREE.MathUtils.clamp(Math.atan2(s.x - H.pos[0], s.z - H.pos[2]), -0.8, 0.8), 0);
      n.pose(talking ? t * 9 : 0, talking ? 0.12 : 0, t);
      const since = reaction ? (performance.now() - reaction.at) / 1000 : 99;
      if (reaction?.kind === "yes" && since < 0.9) n.root.position.y += Math.abs(Math.sin(since * Math.PI * 2.2)) * 0.25;
      if (reaction?.kind === "no" && since < 0.9) n.root.rotation.y += Math.sin(since * 22) * 0.35 * (1 - since / 0.9);
    }

    /* ---- camera ---- */
    if (spot) {
      const c = spot.cam;
      camGoal.set(c.pos[0], c.pos[1] + (portrait ? 1.2 : 0), c.pos[2] + (portrait ? 3.2 : 0));
      lookGoal.set(...c.look);
    } else {
      camGoal.set(s.x * 0.4, portrait ? 7.6 : 6.0, s.z + (portrait ? 11 : 8.8));
      lookGoal.set(s.x * 0.5, 1.0, s.z - 2.6);
      if (view !== "top") closeCam(view, s, camYaw, dt, camGoal, lookGoal, { x0: ROOM.x0 + 0.3, x1: ROOM.x1 - 0.3, z0: ROOM.z0 + 0.4, z1: ROOM.z1 - 0.25 }, 1.45);
    }
    if (view === "top" || spot) camYaw.current = s.yaw;
    const ck = view === "first" && !spot ? 1 - Math.exp(-14 * dt) : 1 - Math.exp(-3 * dt);
    camera.position.lerp(camGoal, ck);
    look.current.lerp(lookGoal, ck);
    camera.lookAt(look.current);
    if (me.current) me.current.root.visible = !(view === "first" && !spot);

    /* ---- pin the speech bubble over the host's head ---- */
    const el = bubble.current;
    if (el) {
      v.set(H.pos[0], H.pos[1] + H.head + 0.15, H.pos[2]);
      const ahead = v.clone().sub(camera.position).dot(camera.getWorldDirection(look2)) > 0.2;
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width;
      const y = (-v.y * 0.5 + 0.5) * size.height;
      if (view !== "top" && !spot) {
        const onScreen = ahead && x > -40 && x < size.width + 40 && y > 40 && y < size.height;
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
        el.style.opacity = onScreen ? "1" : "0";
      } else {
        const half = Math.min(el.offsetWidth / 2, size.width / 2) + 8;
        el.style.transform = `translate(${THREE.MathUtils.clamp(x, half, size.width - half)}px, ${Math.max(y, 150)}px) translate(-50%, -100%)`;
        el.style.opacity = "1";
      }
    }
  });

  return (
    <>
      <Character ref={npc} color={H.color} scale={H.scale} costume={H.costume} clipboard={H.costume === "labcoat"} />
      <Character ref={me} color={profile?.color ?? "#7fb8e6"} look={profile?.look} />
      <Character ref={partner} color={partnerColorOf(profile?.color ?? "")} scale={0.95} />
    </>
  );
}

/** Tap the floor to walk there. */
function Floor({ walk }: { walk: React.RefObject<WalkState> }) {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.01, 0.9]}
      onClick={(e) => {
        if (walk.current.at) return;
        e.stopPropagation();
        walk.current.target = { x: e.point.x, z: e.point.z };
      }}
    >
      <planeGeometry args={[16, 11]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

/* ---------------- no-clipping check ----------------
   Every prop group is tagged userData.prop = "name". After the scene mounts we measure each prop's
   world box (shrunk by 1.5 cm so touching faces don't count) and report any pair that overlaps, plus
   floor props whose footprint isn't covered by a collision box. Results: console + window.__overlaps. */
function OverlapCheck({ data, room }: { data: RoomData; room: RoomId }) {
  const { scene } = useThree();
  const frames = useRef(0);
  useFrame(() => {
    if (process.env.NODE_ENV === "production" || frames.current > 40) return;
    if (++frames.current !== 40) return;
    {
      scene.updateMatrixWorld(true);
      const props: { name: string; box: THREE.Box3 }[] = [];
      scene.traverse((o) => {
        if (o.userData.prop) {
          const b = new THREE.Box3().setFromObject(o);
          if (!b.isEmpty()) props.push({ name: o.userData.prop as string, box: b.expandByScalar(-0.015) });
        }
      });
      const hits: string[] = [];
      for (let i = 0; i < props.length; i++)
        for (let j = i + 1; j < props.length; j++)
          if (props[i].box.intersectsBox(props[j].box)) hits.push(`${props[i].name} x ${props[j].name}`);
      const covered = (x: number, z: number) => data.boxes.some(([a, b, c, d]: Box) => x >= a - 0.05 && x <= c + 0.05 && z >= b - 0.05 && z <= d + 0.05);
      const walkable = (x: number, z: number) => x > BOUNDS[0] && x < BOUNDS[2] && z > BOUNDS[1] && z < BOUNDS[3];
      const uncovered = props
        .filter(({ box, name }) => !name.startsWith("wall") && box.min.y < 0.3)
        .filter(({ box }) =>
          [
            [box.min.x, box.min.z],
            [box.max.x, box.min.z],
            [box.min.x, box.max.z],
            [box.max.x, box.max.z],
            [(box.min.x + box.max.x) / 2, (box.min.z + box.max.z) / 2],
          ].some(([x, z]) => walkable(x, z) && !covered(x, z)),
        )
        .map((p) => p.name);
      const report = { room, props: props.length, overlaps: hits, uncovered };
      (window as unknown as { __overlaps: unknown }).__overlaps = report;
      document.documentElement.dataset.overlaps = JSON.stringify(report);
      if (hits.length || uncovered.length) console.warn("[overlap check] " + JSON.stringify(report));
      else console.info(`[overlap check] ${room}: ${props.length} props, no overlaps, all covered`);
    }
  });
  return null;
}

export interface RoomStageProps {
  room: RoomId;
  walk: React.RefObject<WalkState>;
  onArrive: (id: string) => void;
  talking: boolean;
  reaction: Reaction;
  buzzAt: number;
  bubble: React.RefObject<HTMLDivElement | null>;
}

export default function RoomStage({ room, walk, ...rest }: RoomStageProps) {
  const [quality, , monitor] = useStageQuality();
  const data = ROOM_DATA[room];
  const Set = SETS[room];
  return (
    <Canvas shadows dpr={quality === "high" ? [1, 1.75] : [1, 1.25]} gl={{ antialias: quality === "low", alpha: true }} camera={{ fov: 38, near: 0.1, far: 80, position: [0, 5, 12.4] }}>
      {monitor}
      <StageLights half={9} depth={8} quality={quality} />
      <Set buzzAt={rest.buzzAt} />
      <Enclosure x0={ROOM.x0} x1={ROOM.x1} z0={ROOM.z0} z1={ROOM.z1} h={ROOM.h} wall={data.wall[0]} wain={data.wall[1]} trim="#fbfaf5" ceiling="#fbfaf5" />
      <Floor walk={walk} />
      <Rings data={data} walk={walk} />
      <Cast data={data} walk={walk} {...rest} />
      <OverlapCheck data={data} room={room} />
      <StageFX quality={quality} />
    </Canvas>
  );
}
