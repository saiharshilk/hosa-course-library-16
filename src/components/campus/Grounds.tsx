"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { P } from "@/components/world/P";
import { seeded } from "@/components/world/toon";
import { Inst, geos, type Item } from "./kit";
import {
  AMBULANCES,
  BAY,
  BENCHES,
  BUS,
  BUS_STOP,
  CARS,
  ISLAND,
  LAMPS,
  LOOP,
  PARKING,

  PLANTERS,
  PLAZA,
  ROADS,
  SIDEWALKS,
  SIGNS,
  STREET,
  TREES,
  type Rect,
} from "./layout";

/* The island block and everything at street level. */

const GRASS = "#9fc29b";
const PAVE = "#e7dfcf";
const ROAD = "#5d6866";
const MARK = "#efe9dc";
const GREENS = ["#5f8f74", "#6f9f7f", "#7ea887", "#557f69", "#86b08f"];

const plate = (r: Rect, y: number, h: number) => ({ p: [(r.x0 + r.x1) / 2, y + h / 2, (r.z0 + r.z1) / 2] as [number, number, number], s: [r.x1 - r.x0, h, r.z1 - r.z0] as [number, number, number] });

function Island() {
  const w = ISLAND.x1 - ISLAND.x0;
  const d = ISLAND.z1 - ISLAND.z0;
  return (
    <group>
      {/* grass top, a fine dark rule, then the model plinth */}
      <P color={GRASS} position={[0, -0.2, 0]}>
        <roundedBoxGeometry args={[w, 0.4, d, 4, 0.18]} />
      </P>
      <P color="#2b4b4e" position={[0, -0.43, 0]} castShadow={false}>
        <roundedBoxGeometry args={[w - 0.04, 0.06, d - 0.04, 4, 0.03]} />
      </P>
      <P color="#ece4d3" position={[0, -0.46 - ISLAND.depth / 2, 0]}>
        <roundedBoxGeometry args={[w - 0.3, ISLAND.depth, d - 0.3, 4, 0.2]} />
      </P>
    </group>
  );
}

function Surfaces() {
  const g = geos();
  const it = useMemo(() => {
    const pave: Item[] = [plate(PLAZA, 0, 0.045), ...SIDEWALKS.map((s) => plate(s, 0, 0.045)), plate(BAY, 0, 0.045)];
    const road: Item[] = [...ROADS.map((r) => plate(r, 0, 0.02)), plate(PARKING, 0, 0.02)];
    const marks: Item[] = [];
    // centre dashes on the street
    for (let x = STREET.x0 + 0.6; x < STREET.x1 - 0.6; x += 1.1) if (Math.abs(x + 0.5) > 1.6 && Math.abs(x - 14.6) > 2) marks.push({ p: [x, 0.025, (STREET.z0 + STREET.z1) / 2], s: [0.55, 0.01, 0.07] });
    // crossings at the entrance road and the ambulance lane
    for (const cx of [-0.5, 14.6]) for (let i = -4; i <= 4; i++) marks.push({ p: [cx + i * 0.3, 0.025, STREET.z0 + 0.45], s: [0.16, 0.01, 0.6] });
    // parking bays
    for (let i = 0; i <= 8; i++) {
      const x = PARKING.x0 + 0.2 + i * 1.3;
      marks.push({ p: [x, 0.025, PARKING.z0 + 1.15], s: [0.05, 0.01, 1.8] });
      marks.push({ p: [x, 0.025, PARKING.z1 - 1.15], s: [0.05, 0.01, 1.8] });
    }
    // ambulance lane edge lines
    for (const x of [13.05, 16.15]) marks.push({ p: [x, 0.025, 4.8], s: [0.05, 0.01, 14.2] });
    // bay markings: a hatched box in front of each ambulance
    for (let i = 0; i < 7; i++) marks.push({ p: [12.4 + i * 0.8, 0.05, -2.75], r: [0, 0.6, 0], s: [0.07, 0.01, 0.6] });
    return { pave, road, marks };
  }, []);
  return (
    <group>
      <Inst geo={g.box} color={PAVE} items={it.pave} shadow={false} />
      <Inst geo={g.box} color={ROAD} items={it.road} shadow={false} />
      <Inst geo={g.box} color={MARK} items={it.marks} shadow={false} />
      {/* the drop-off loop and its planted island */}
      <mesh position={[LOOP.x, 0.024, LOOP.z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[LOOP.r0, LOOP.r1, 48]} />
        <meshStandardMaterial color={ROAD} roughness={0.95} />
      </mesh>
      <P color="#d8cfbe" position={[LOOP.x, 0.06, LOOP.z]}>
        <cylinderGeometry args={[LOOP.r0, LOOP.r0, 0.12, 40]} />
      </P>
      <P color="#8fb88f" position={[LOOP.x, 0.125, LOOP.z]} castShadow={false}>
        <cylinderGeometry args={[LOOP.r0 - 0.12, LOOP.r0 - 0.12, 0.02, 40]} />
      </P>
      <P color="#7a6650" position={[LOOP.x, 0.5, LOOP.z]}>
        <cylinderGeometry args={[0.07, 0.1, 0.8, 7]} />
      </P>
      <P color="#6f9f7f" position={[LOOP.x, 1.35, LOOP.z]}>
        <icosahedronGeometry args={[0.75, 1]} />
      </P>
      <P color="#86b08f" position={[LOOP.x + 0.3, 1.8, LOOP.z - 0.2]}>
        <icosahedronGeometry args={[0.5, 1]} />
      </P>
    </group>
  );
}

function Trees() {
  const g = geos();
  const it = useMemo(() => {
    const r = seeded(404);
    const trunks: Item[] = [];
    const crowns: Item[] = [];
    const cones: Item[] = [];
    TREES.forEach((t, i) => {
      const s = t.s ?? 1;
      const [x, , z] = t.p;
      trunks.push({ p: [x, 0.35 * s, z], s: [0.12 * s, 0.7 * s, 0.12 * s] });
      const c = GREENS[Math.floor(r() * GREENS.length)];
      if (i % 5 === 3) {
        cones.push({ p: [x, 1.15 * s, z], r: [0, t.ry ?? 0, 0], s: [0.9 * s, 1.6 * s, 0.9 * s], c });
      } else {
        crowns.push({ p: [x, 1.0 * s, z], r: [0, t.ry ?? 0, 0], s: [1.05 * s, 0.95 * s, 1.05 * s], c });
        crowns.push({ p: [x + 0.12 * s, 1.42 * s, z - 0.06 * s], r: [0.3, t.ry ?? 0, 0], s: [0.7 * s, 0.62 * s, 0.7 * s], c: GREENS[(GREENS.indexOf(c) + 1) % GREENS.length] });
      }
    });
    return { trunks, crowns, cones };
  }, []);
  return (
    <group>
      <Inst geo={g.cyl6} color="#7a6650" items={it.trunks} />
      <Inst geo={g.crown} items={it.crowns} />
      <Inst geo={g.cone} items={it.cones} />
    </group>
  );
}

function StreetFurniture() {
  const g = geos();
  const it = useMemo(() => {
    const poles: Item[] = [];
    const heads: Item[] = [];
    const arms: Item[] = [];
    LAMPS.forEach((l) => {
      const [x, , z] = l.p;
      poles.push({ p: [x, 0.7, z], s: [0.05, 1.4, 0.05] });
      arms.push({ p: [x, 1.38, z - 0.1], s: [0.04, 0.03, 0.22] });
      heads.push({ p: [x, 1.34, z - 0.2], s: [0.12, 0.06, 0.16] });
    });
    const benchWood: Item[] = [];
    const benchLegs: Item[] = [];
    BENCHES.forEach((b) => {
      const [x, , z] = b.p;
      benchWood.push({ p: [x, 0.24, z], s: [1.0, 0.04, 0.3] });
      benchWood.push({ p: [x, 0.38, z + 0.15], r: [-0.2, 0, 0], s: [1.0, 0.2, 0.035] });
      for (const sx of [-0.42, 0.42]) benchLegs.push({ p: [x + sx, 0.12, z], s: [0.04, 0.24, 0.3] });
    });
    const tubs: Item[] = [];
    const shrubs: Item[] = [];
    PLANTERS.forEach((b, i) => {
      const [x, , z] = b.p;
      tubs.push({ p: [x, 0.17, z], s: [0.86, 0.34, 0.86] });
      shrubs.push({ p: [x, 0.5, z], s: [0.78, 0.5, 0.78], c: GREENS[i % GREENS.length] });
    });
    return { poles, heads, arms, benchWood, benchLegs, tubs, shrubs };
  }, []);
  return (
    <group>
      <Inst geo={g.cyl6} color="#3d4b52" items={it.poles} />
      <Inst geo={g.box} color="#3d4b52" items={it.arms} />
      <Inst geo={g.box} color="#f7dda0" emissive="#f2c14e" items={it.heads} shadow={false} />
      <Inst geo={g.box} color="#c79f72" items={it.benchWood} />
      <Inst geo={g.box} color="#3d4b52" items={it.benchLegs} />
      <Inst geo={g.box} color="#d8cfbe" items={it.tubs} />
      <Inst geo={g.crown} items={it.shrubs} />
      <BusStop />
      {SIGNS.map((s, i) => (
        <group key={i} position={s.p}>
          <P color="#24484a" position={[0, 0.36, 0]}>
            <boxGeometry args={[0.9, 0.72, 0.24]} />
          </P>
          <P color="#1e6b66" position={[-0.27, 0.52, 0.125]} castShadow={false}>
            <boxGeometry args={[0.26, 0.26, 0.01]} />
          </P>
          {/* the H, then two lines standing in for wayfinding text */}
          {[
            [-0.33, 0.52, 0.04, 0.17],
            [-0.21, 0.52, 0.04, 0.17],
            [-0.27, 0.52, 0.1, 0.035],
          ].map(([x, y, w, h], j) => (
            <P key={j} color="#f5f2ea" position={[x, y, 0.132]} castShadow={false}>
              <boxGeometry args={[w, h, 0.005]} />
            </P>
          ))}
          {[0.56, 0.47, 0.3, 0.22].map((y, j) => (
            <P key={j} color="#e7dfcf" position={[0.12 - (j === 1 || j === 3 ? 0.06 : 0), y, 0.125]} castShadow={false}>
              <boxGeometry args={[j === 1 || j === 3 ? 0.36 : 0.48, 0.035, 0.01]} />
            </P>
          ))}
        </group>
      ))}
    </group>
  );
}

function BusStop() {
  const { x, z, w, d } = BUS_STOP;
  return (
    <group position={[x, 0.045, z]}>
      <P color="#f5f2ea" position={[0, 0.98, 0]}>
        <boxGeometry args={[w, 0.06, d]} />
      </P>
      <P color="#24484a" position={[0, 0.5, -d / 2 + 0.03]}>
        <boxGeometry args={[w - 0.1, 0.9, 0.04]} />
      </P>
      <P color="#bfe6da" position={[0.45, 0.55, -d / 2 + 0.06]} castShadow={false}>
        <boxGeometry args={[0.6, 0.5, 0.01]} />
      </P>
      {[-1, 1].map((s) => (
        <P key={s} color="#3d4b52" position={[s * (w / 2 - 0.05), 0.48, d / 2 - 0.08]}>
          <boxGeometry args={[0.05, 0.96, 0.05]} />
        </P>
      ))}
      <P color="#c79f72" position={[-0.3, 0.22, -0.1]}>
        <boxGeometry args={[1.0, 0.04, 0.24]} />
      </P>
    </group>
  );
}

/* ---------- vehicles ---------- */

function ParkedCars() {
  const g = geos();
  const it = useMemo(() => {
    const bodies: Item[] = [];
    const cabins: Item[] = [];
    const wheels: Item[] = [];
    CARS.forEach((c) => {
      const dir = c.ry === 0 ? 1 : -1;
      bodies.push({ p: [c.x, 0.24, c.z], s: [0.78, 0.28, 1.55], c: c.color });
      cabins.push({ p: [c.x, 0.48, c.z - 0.1 * dir], s: [0.66, 0.24, 0.82] });
      for (const sx of [-0.36, 0.36]) for (const sz of [-0.48, 0.48]) wheels.push({ p: [c.x + sx, 0.13, c.z + sz], r: [0, 0, Math.PI / 2], s: [0.24, 0.1, 0.24] });
    });
    return { bodies, cabins, wheels };
  }, []);
  return (
    <group>
      <Inst geo={g.box} items={it.bodies} />
      <Inst geo={g.box} color="#3c5f66" items={it.cabins} />
      <Inst geo={g.cyl} color="#2b3436" items={it.wheels} />
    </group>
  );
}

/** Ambulances are the brightest things on the island: white bodies, coral and sun bands. */
export function Ambulance({ lights }: { lights?: React.RefObject<THREE.Group | null> }) {
  return (
    <group>
      <P color="#f8f5ee" position={[0, 0.58, -0.3]}>
        <roundedBoxGeometry args={[1.0, 0.86, 1.5, 3, 0.05]} />
      </P>
      <P color="#f8f5ee" position={[0, 0.44, 0.7]}>
        <roundedBoxGeometry args={[0.96, 0.58, 0.6, 3, 0.05]} />
      </P>
      <P color="#3c5f66" position={[0, 0.6, 1.0]} castShadow={false}>
        <boxGeometry args={[0.82, 0.24, 0.02]} />
      </P>
      <P color="#e2674f" position={[0, 0.52, -0.3]} castShadow={false}>
        <boxGeometry args={[1.02, 0.12, 1.52]} />
      </P>
      <P color="#f2c14e" position={[0, 0.42, -0.3]} castShadow={false}>
        <boxGeometry args={[1.02, 0.04, 1.52]} />
      </P>
      {[-1, 1].map((sx) =>
        [-0.75, 0.62].map((z) => (
          <P key={`${sx}${z}`} color="#2b3436" position={[sx * 0.44, 0.15, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15, 0.15, 0.12, 12]} />
          </P>
        )),
      )}
      <group ref={lights} position={[0, 1.05, 0.38]}>
        <mesh position={[-0.2, 0, 0]}>
          <boxGeometry args={[0.32, 0.08, 0.14]} />
          <meshStandardMaterial color="#e2674f" emissive="#e2674f" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0.2, 0, 0]}>
          <boxGeometry args={[0.32, 0.08, 0.14]} />
          <meshStandardMaterial color="#86a9ca" emissive="#86a9ca" emissiveIntensity={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function Ambulances({ animate }: { animate: boolean }) {
  const a = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!animate || !a.current) return;
    const on = Math.floor(clock.elapsedTime * 2.2) % 2;
    a.current.children.forEach((m, i) => {
      const mat = (m as THREE.Mesh).material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = (i === on ? 1.4 : 0.15) as number;
    });
  });
  return (
    <group>
      {AMBULANCES.map((p, i) => (
        <group key={i} position={[p.x, 0.045, p.z]}>
          <Ambulance lights={i === 0 ? a : undefined} />
        </group>
      ))}
    </group>
  );
}

function Bus() {
  return (
    <group position={[BUS.x, 0.02, BUS.z]} rotation={[0, Math.PI / 2, 0]}>
      <P color="#f5f2ea" position={[0, 0.55, 0]}>
        <roundedBoxGeometry args={[BUS.w, 0.9, BUS.l, 3, 0.08]} />
      </P>
      <P color="#1e6b66" position={[0, 0.32, 0]} castShadow={false}>
        <boxGeometry args={[BUS.w + 0.02, 0.22, BUS.l + 0.02]} />
      </P>
      <P color="#3c5f66" position={[0, 0.72, 0]} castShadow={false}>
        <boxGeometry args={[BUS.w + 0.02, 0.26, BUS.l - 0.4]} />
      </P>
      {[-1, 1].map((sx) =>
        [-1.1, 1.1].map((z) => (
          <P key={`${sx}${z}`} color="#2b3436" position={[sx * 0.42, 0.15, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15, 0.15, 0.12, 12]} />
          </P>
        )),
      )}
    </group>
  );
}

export function Grounds({ animate }: { animate: boolean }) {
  return (
    <group>
      <Island />
      <Surfaces />
      <Trees />
      <StreetFurniture />
      <ParkedCars />
      <Ambulances animate={animate} />
      <Bus />
    </group>
  );
}

