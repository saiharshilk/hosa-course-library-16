"use client";

import { useMemo } from "react";
import { P } from "@/components/world/P";
import { seeded } from "@/components/world/toon";
import { Inst, geos, type Item } from "./kit";
import { BAY, BLOCKS, ENTRANCE, EXAM_HALL, FLOOR, HELIPAD, HVAC, LIBRARY, SKILLS_LAB, WALL, type Block, type Room } from "./layout";

/* Hospital blocks: facades with window grids (some lit), floor bands, parapets and rooftop plant;
   the three cutaway rooms' shells; the helipad and the two canopies. */

const CAP = "#2b4b4e"; // section colour on cut wall tops
const ROOF = "#cfc8b8";
const BAND = "#ddd3c1";

function facadeItems() {
  const r = seeded(77);
  const dark: Item[] = [];
  const lit: Item[] = [];
  const frames: Item[] = [];
  const bands: Item[] = [];
  const fins: Item[] = [];
  const pitch = 0.82;
  for (const b of BLOCKS) {
    const H = b.floors * FLOOR;
    for (const face of b.faces) {
      const along = face === "s" || face === "n" ? [b.x0, b.x1] : [b.z0, b.z1];
      const len = along[1] - along[0];
      const n = Math.floor((len - 0.8) / pitch);
      const start = along[0] + (len - (n - 1) * pitch) / 2;
      const out = 0.025;
      for (let f = face === "s" ? (b.name === "main tower" ? 2 : 1) : 0; f < b.floors; f++) {
        const y = f * FLOOR + FLOOR * 0.55;
        for (let i = 0; i < n; i++) {
          const a = start + i * pitch;
          const isLit = r() < (b.name === "main tower" ? 0.3 : 0.2);
          let p: [number, number, number];
          let ry = 0;
          if (face === "s") p = [a, y, b.z1 + out];
          else if (face === "n") p = [a, y, b.z0 - out];
          else if (face === "e") {
            p = [b.x1 + out, y, a];
            ry = Math.PI / 2;
          } else {
            p = [b.x0 - out, y, a];
            ry = Math.PI / 2;
          }
          (isLit ? lit : dark).push({ p, r: [0, ry, 0], s: [0.46, 0.58, 0.04] });
          // sill below each window
          const sill: [number, number, number] = [p[0], y - 0.33, p[2]];
          frames.push({ p: sill, r: [0, ry, 0], s: [0.56, 0.05, 0.1] });
        }
        if (b.name === "main tower" && face === "s" && f === 2) {
          for (let i = 0; i <= n; i++) fins.push({ p: [start + (i - 0.5) * pitch, (H + 2 * FLOOR + 0.3) / 2, b.z1 + 0.09], s: [0.07, H - 2 * FLOOR - 0.3, 0.18] });
        }
      }
    }
    // floor bands wrap the block
    for (let f = 1; f < b.floors; f++) {
      const y = f * FLOOR;
      const w = b.x1 - b.x0;
      const d = b.z1 - b.z0;
      const cx = (b.x0 + b.x1) / 2;
      const cz = (b.z0 + b.z1) / 2;
      bands.push({ p: [cx, y, cz], s: [w + 0.08, 0.09, d + 0.08] });
    }
  }
  return { dark, lit, frames, bands, fins };
}

function BlockShell({ b }: { b: Block }) {
  const H = b.floors * FLOOR;
  const w = b.x1 - b.x0;
  const d = b.z1 - b.z0;
  const cx = (b.x0 + b.x1) / 2;
  const cz = (b.z0 + b.z1) / 2;
  const t = 0.12;
  return (
    <group>
      <P color={b.skin} position={[cx, H / 2, cz]}>
        <boxGeometry args={[w, H, d]} />
      </P>
      {/* plinth */}
      <P color="#c9bfae" position={[cx, 0.08, cz]}>
        <boxGeometry args={[w + 0.06, 0.16, d + 0.06]} />
      </P>
      {/* roof deck and parapet */}
      <P color={ROOF} position={[cx, H + 0.01, cz]} receiveShadow castShadow={false}>
        <boxGeometry args={[w - 0.2, 0.02, d - 0.2]} />
      </P>
      {[
        [cx, cz + d / 2 - t / 2, w, t],
        [cx, cz - d / 2 + t / 2, w, t],
        [cx - w / 2 + t / 2, cz, t, d - 2 * t],
        [cx + w / 2 - t / 2, cz, t, d - 2 * t],
      ].map(([x, z, ww, dd], i) => (
        <P key={i} color={b.skin} position={[x, H + 0.13, z]}>
          <boxGeometry args={[ww, 0.26, dd]} />
        </P>
      ))}
      <P color={BAND} position={[cx, H + 0.27, cz]} castShadow={false}>
        <boxGeometry args={[w + 0.06, 0.03, d + 0.06]} />
      </P>
    </group>
  );
}

/** A cutaway room: side walls full height, a low front wall, cut caps on top. */
function RoomShell({ room, front = 0.32, openFront = false }: { room: Room; front?: number; openFront?: boolean }) {
  const { x0, x1, z0, z1, height: h } = room;
  const w = x1 - x0;
  const d = z1 - z0;
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  const walls: [number, number, number, number, number][] = [
    [x0 + WALL / 2, cz, WALL, d, h],
    [x1 - WALL / 2, cz, WALL, d, h],
  ];
  if (!openFront) walls.push([cx, z1 - WALL / 2, w - 2 * WALL, WALL, front]);
  return (
    <group>
      <P color={room.floor} position={[cx, 0.03, cz]} castShadow={false}>
        <boxGeometry args={[w, 0.06, d]} />
      </P>
      {walls.map(([x, z, ww, dd, hh], i) => (
        <group key={i}>
          <P color={room.wall} position={[x, hh / 2, z]}>
            <boxGeometry args={[ww, hh, dd]} />
          </P>
          <P color={CAP} position={[x, hh + 0.012, z]} castShadow={false}>
            <boxGeometry args={[ww + 0.01, 0.025, dd + 0.01]} />
          </P>
        </group>
      ))}
      {/* skirting line on the back wall where it meets the floor */}
      <P color="#b9ad98" position={[cx, 0.1, z0 + 0.02]} castShadow={false}>
        <boxGeometry args={[w - 2 * WALL, 0.08, 0.04]} />
      </P>
    </group>
  );
}

/** The atrium: glazing bars instead of a front wall, and an open roof grid. */
function Atrium() {
  const { x0, x1, z0, z1, height: h } = LIBRARY;
  const w = x1 - x0;
  const cx = (x0 + x1) / 2;
  const mullions: Item[] = [];
  for (let x = x0 + 0.5; x < x1 - 0.3; x += 0.62) {
    if (x > ENTRANCE.x0 + 0.3 && x < ENTRANCE.x1 - 0.3) continue; // doorway
    mullions.push({ p: [x, h / 2, z1 - 0.05], s: [0.05, h, 0.07] });
  }
  const beams: Item[] = [];
  for (let z = z0 + 0.7; z < z1 - 0.2; z += 0.75) beams.push({ p: [cx, h + 0.05, z], s: [w - 0.1, 0.07, 0.07] });
  return (
    <group>
      <Inst geo={geos().box} color="#2f4f52" items={mullions} />
      <Inst geo={geos().box} color="#e9e1d0" items={beams} />
      {/* transom and sill */}
      <P color="#2f4f52" position={[cx, h - 0.04, z1 - 0.05]}>
        <boxGeometry args={[w - 0.2, 0.08, 0.1]} />
      </P>
      <P color="#2f4f52" position={[cx, 0.95, z1 - 0.05]} castShadow={false}>
        <boxGeometry args={[w - 0.2, 0.04, 0.08]} />
      </P>
      {/* the front edge beam of the roof grid */}
      <P color="#e9e1d0" position={[cx, h + 0.05, z1 - 0.05]}>
        <boxGeometry args={[w, 0.1, 0.12]} />
      </P>
    </group>
  );
}

function Canopy({ c, color, back }: { c: { x0: number; x1: number; z0: number; z1: number; height: number }; color: string; back?: boolean }) {
  const w = c.x1 - c.x0;
  const d = c.z1 - c.z0;
  const cx = (c.x0 + c.x1) / 2;
  const cz = (c.z0 + c.z1) / 2;
  const posts: [number, number][] = [
    [c.x0 + 0.15, c.z1 - 0.15],
    [c.x1 - 0.15, c.z1 - 0.15],
  ];
  if (back) posts.push([c.x1 - 0.15, c.z0 + 0.15]);
  return (
    <group>
      <P color={color} position={[cx, c.height + 0.06, cz]}>
        <boxGeometry args={[w, 0.12, d]} />
      </P>
      <P color="#2f4f52" position={[cx, c.height - 0.01, c.z1 - 0.03]} castShadow={false}>
        <boxGeometry args={[w, 0.04, 0.06]} />
      </P>
      {posts.map(([x, z], i) => (
        <P key={i} color="#e9e1d0" position={[x, c.height / 2, z]}>
          <boxGeometry args={[0.14, c.height, 0.14]} />
        </P>
      ))}
    </group>
  );
}

function Rooftops() {
  const top = (name: string) => BLOCKS.find((b) => b.name === name)!.floors * FLOOR;
  const H = top("main tower");
  const fans: Item[] = [];
  const units: Item[] = [];
  HVAC.forEach((u) => {
    const y = top(u.block);
    units.push({ p: [u.x, y + u.h / 2, u.z], s: [u.w, u.h, u.d] });
    if (u.h < 0.7) {
      const n = u.w > 1.5 ? 2 : 1;
      for (let i = 0; i < n; i++) fans.push({ p: [u.x + (n === 2 ? (i - 0.5) * u.w * 0.5 : 0), y + u.h + 0.03, u.z], s: [Math.min(0.55, u.d * 0.6), 0.06, Math.min(0.55, u.d * 0.6)] });
    }
  });
  // vents and pipes scattered on the decks
  const vents: Item[] = [];
  const r = seeded(9);
  for (const b of BLOCKS) {
    const y = b.floors * FLOOR;
    for (let i = 0; i < 5; i++) {
      const x = b.x0 + 0.6 + r() * (b.x1 - b.x0 - 1.2);
      const z = b.z0 + 0.5 + r() * 0.5;
      vents.push({ p: [x, y + 0.12, z], s: [0.14, 0.24, 0.14] });
    }
  }
  return (
    <group>
      <Inst geo={geos().box} color="#e4ddcf" items={units} />
      <Inst geo={geos().cyl} color="#8a9796" items={fans} />
      <Inst geo={geos().cyl6} color="#b8b2a5" items={vents} />
      {/* helipad: dark deck, a sun-coloured ring, the H */}
      <group position={[HELIPAD.x, H, HELIPAD.z]}>
        <P color="#56625f" position={[0, 0.08, 0]}>
          <cylinderGeometry args={[HELIPAD.r, HELIPAD.r, 0.14, 40]} />
        </P>
        <P color="#f2c14e" position={[0, 0.155, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow={false}>
          <ringGeometry args={[HELIPAD.r - 0.3, HELIPAD.r - 0.16, 48]} />
        </P>
        {[
          [-0.42, 0, 0.18, 1.2],
          [0.42, 0, 0.18, 1.2],
          [0, 0, 0.66, 0.16],
        ].map(([x, z, w, d], i) => (
          <P key={i} color="#f5f2ea" position={[x, 0.16, z]} castShadow={false}>
            <boxGeometry args={[w, 0.02, d]} />
          </P>
        ))}
      </group>
    </group>
  );
}

/** A blade sign on the tower's east face: a teal square with an H. No real logo. */
function BladeSign() {
  const H = 6 * FLOOR;
  return (
    <group position={[5.15, H - 1.0, -6.9]}>
      <P color="#1e6b66" position={[0.1, 0, 0]}>
        <boxGeometry args={[0.2, 1.1, 1.1]} />
      </P>
      {[
        [0, -0.24, 0.12, 0.66],
        [0, 0.24, 0.12, 0.66],
        [0, 0, 0.12, 0.1],
      ].map(([y, z, d, h], i) => (
        <mesh key={i} position={[0.21, y + (i === 2 ? 0 : 0), z]} scale={[0.02, h, i === 2 ? 0.48 : d]}>
          <boxGeometry />
          <meshStandardMaterial color="#f5f2ea" emissive="#f5f2ea" emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export function Buildings() {
  const f = useMemo(() => facadeItems(), []);
  const g = geos();
  return (
    <group>
      {BLOCKS.map((b) => (
        <BlockShell key={b.name} b={b} />
      ))}
      <Inst geo={g.box} color="#3c5f66" items={f.dark} shadow={false} />
      <Inst geo={g.box} color="#f7dda0" emissive="#f2c14e" items={f.lit} shadow={false} />
      <Inst geo={g.box} color="#e6ddcb" items={f.frames} shadow={false} />
      <Inst geo={g.box} color={BAND} items={f.bands} />
      <Inst geo={g.box} color="#e9e2d4" items={f.fins} />
      <RoomShell room={EXAM_HALL} />
      <RoomShell room={SKILLS_LAB} />
      <RoomShell room={LIBRARY} openFront />
      <Atrium />
      <Canopy c={ENTRANCE} color="#f5f2ea" />
      <Canopy c={BAY} color="#e9e2d4" back />
      <Rooftops />
      <BladeSign />
    </group>
  );
}
