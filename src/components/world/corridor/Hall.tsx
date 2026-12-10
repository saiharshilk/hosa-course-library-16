"use client";

import { P } from "../P";
import { toon } from "../toon";
import { ROOMS } from "@/lib/rooms";
import { Cross, Inst, RB, Slab, type Item, type V3 } from "./kit";
import { BACK_Z, wallSegments } from "./layout";

export const FLOOR = "#e9ece8";
export const TILE = "#dde2de";
export const WALL = "#f4f6f5";
const WAIN = "#e8efec";
const MINT = "#cfe6e1";
const CREAM = "#fbfaf5";

const Z_LINES: Item[] = Array.from({ length: 27 }, (_, i) => ({ p: [-13 + i, 0.006, 0] as V3 }));
const X_LINES: Item[] = Array.from({ length: 11 }, (_, i) => ({ p: [0, 0.006, -5 + i] as V3 }));
const SEGMENTS = wallSegments();

function Floor() {
  return (
    <group>
      <P color={FLOOR} position={[0, -0.2, 0]} line={0.05}>
        <boxGeometry args={[26, 0.4, 10]} />
      </P>
      <Inst items={Z_LINES} color={TILE} shadow={false}>
        <boxGeometry args={[0.03, 0.012, 10]} />
      </Inst>
      <Inst items={X_LINES} color={TILE} shadow={false}>
        <boxGeometry args={[26, 0.012, 0.03]} />
      </Inst>
      {/* a mat in front of every door, in the room's colour */}
      {ROOMS.map((r) => (
        <group key={r.id} position={[r.x, 0, -4.23]}>
          <RB size={[1.4, 0.04, 0.7]} r={0.02} color={r.color} position={[0, 0.02, 0]} line={0.025} />
          <RB size={[1.1, 0.045, 0.4]} r={0.02} color={CREAM} position={[0, 0.025, 0]} line={0} />
        </group>
      ))}
      {/* the red cross where you start */}
      <P color={MINT} position={[0, 0.015, 3.0]} line={0.03}>
        <cylinderGeometry args={[1.3, 1.3, 0.03, 36]} />
      </P>
      <mesh position={[0, 0.032, 3.0]} material={toon(CREAM)} raycast={() => {}}>
        <cylinderGeometry args={[1.05, 1.05, 0.012, 36]} />
      </mesh>
      <group position={[0, 0.042, 3.0]} rotation={[-Math.PI / 2, 0, 0]}>
        <Cross size={1.1} t={0.36} />
      </group>
    </group>
  );
}

function Walls() {
  return (
    <group>
      {/* back wall */}
      <P color={WALL} position={[0, 2.4, BACK_Z - 0.125]} line={0.05}>
        <boxGeometry args={[26, 4.8, 0.25]} />
      </P>
      <Slab p={[0, 0.6, BACK_Z + 0.015]} s={[26, 1.2, 0.03]} c={WAIN} />
      {/* baseboard and the wayfinding stripe, only on the stretches between door frames */}
      {SEGMENTS.map((s, i) => {
        const w = s.x1 - s.x0;
        const cx = (s.x0 + s.x1) / 2;
        const a = ROOMS[s.left].color;
        const b = ROOMS[s.right].color;
        return (
          <group key={i}>
            <RB size={[w, 0.2, 0.08]} r={0.02} color={MINT} position={[cx, 0.1, BACK_Z + 0.04]} line={0.02} />
            <Slab p={[s.x0 + w / 4, 1.05, BACK_Z + 0.015]} s={[w / 2, 0.14, 0.03]} c={a} />
            <Slab p={[s.x0 + (3 * w) / 4, 1.05, BACK_Z + 0.015]} s={[w / 2, 0.14, 0.03]} c={b} />
          </group>
        );
      })}
      {/* ceiling-line trim */}
      <RB size={[26, 0.24, 0.3]} r={0.05} color={CREAM} position={[0, 4.62, BACK_Z + 0.115]} line={0.03} />
      <RB size={[26, 0.07, 0.38]} r={0.02} color={MINT} position={[0, 4.46, BACK_Z + 0.155]} line={0.02} />
      {/* side walls, cut low so we can see in */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <P color={WALL} position={[s * 13.12, 1.2, -0.1]} line={0.05}>
            <boxGeometry args={[0.25, 2.4, 10.2]} />
          </P>
          <RB size={[0.34, 0.12, 10.2]} r={0.04} color={CREAM} position={[s * 13.1, 2.44, -0.1]} line={0.025} />
          <Slab p={[s * 12.98, 0.6, 0]} s={[0.03, 1.2, 10]} c={WAIN} />
          <Slab p={[s * 12.97, 1.05, 0]} s={[0.04, 0.14, 9.9]} c={MINT} />
          <RB size={[0.08, 0.2, 9.9]} r={0.02} color={MINT} position={[s * 12.96, 0.1, 0]} line={0.02} />
        </group>
      ))}
    </group>
  );
}

export function Hall() {
  return (
    <group>
      <Floor />
      <Walls />
    </group>
  );
}
