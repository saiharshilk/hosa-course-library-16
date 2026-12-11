"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { P } from "@/components/world/P";
import { seeded } from "@/components/world/toon";
import { Inst, geos, type Item } from "./kit";
import { DESK, EXAM_DESKS, LIBRARY, READING_TABLES, SHELF, SHELVES } from "./layout";

/* What the cutaways reveal: the Round One exam hall, the library in the atrium, the skills lab. */

const WOOD = "#c79f72";
const WOOD_DARK = "#a77f57";
const STEEL = "#aab4b3";
const SCRUBS = ["#7fa9cc", "#8cb8a0", "#b4dcd0", "#c3bddb", "#e3b9b4", "#86a9ca", "#9fc2b5"];
const SKIN = ["#e8c4a6", "#c99a76", "#8d6448", "#f0d2b8", "#b07f5d"];

let capsule: THREE.CapsuleGeometry | null = null;
const cap = () => (capsule ??= new THREE.CapsuleGeometry(0.5, 0.6, 3, 8));

function ExamHall() {
  const g = geos();
  const it = useMemo(() => {
    const r = seeded(31);
    const tops: Item[] = [];
    const legs: Item[] = [];
    const papers: Item[] = [];
    const seats: Item[] = [];
    const backs: Item[] = [];
    const bodies: Item[] = [];
    const heads: Item[] = [];
    EXAM_DESKS.forEach((d, i) => {
      tops.push({ p: [d.x, DESK.h, d.z], s: [DESK.w, 0.035, DESK.d] });
      for (const sx of [-1, 1]) legs.push({ p: [d.x + sx * (DESK.w / 2 - 0.05), DESK.h / 2, d.z], s: [0.035, DESK.h, DESK.d - 0.06] });
      papers.push({ p: [d.x - 0.05 + r() * 0.1, DESK.h + 0.022, d.z + 0.02], r: [0, (r() - 0.5) * 0.4, 0], s: [0.21, 0.006, 0.28] });
      const cz = d.z + 0.44;
      seats.push({ p: [d.x, 0.22, cz], s: [0.3, 0.03, 0.28] });
      backs.push({ p: [d.x, 0.38, cz + 0.13], s: [0.3, 0.28, 0.03] });
      legs.push({ p: [d.x, 0.11, cz], s: [0.04, 0.22, 0.04] });
      // most seats are taken: a seated competitor, leaning over the paper
      if (![2, 9, 13, 16].includes(i)) {
        bodies.push({ p: [d.x, 0.42, cz - 0.02], r: [-0.22, 0, 0], s: [0.21, 0.2, 0.19], c: SCRUBS[i % SCRUBS.length] });
        heads.push({ p: [d.x, 0.68, cz - 0.1], s: 0.17, c: SKIN[(i * 3) % SKIN.length] });
      }
    });
    return { tops, legs, papers, seats, backs, bodies, heads };
  }, []);
  return (
    <group>
      <Inst geo={g.box} color={WOOD} items={it.tops} />
      <Inst geo={g.box} color="#6f7b7a" items={it.legs} />
      <Inst geo={g.box} color="#fbfaf5" items={it.papers} shadow={false} />
      <Inst geo={g.box} color="#3f5f63" items={it.seats} />
      <Inst geo={g.box} color="#3f5f63" items={it.backs} />
      <Inst geo={cap()} items={it.bodies} />
      <Inst geo={g.sphere} items={it.heads} />
      {/* proctor desk, whiteboard with a timer block, wall clock */}
      <P color={WOOD_DARK} position={[-11.6, 0.22, -7.4]}>
        <boxGeometry args={[1.4, 0.44, 0.45]} />
      </P>
      <P color="#fbfaf5" position={[-11.9, 0.455, -7.4]} castShadow={false}>
        <boxGeometry args={[0.3, 0.02, 0.22]} />
      </P>
      <P color="#f5f2ea" position={[-11.6, 0.72, -7.95]}>
        <boxGeometry args={[3.2, 0.5, 0.04]} />
      </P>
      <P color="#2b4b4e" position={[-11.6, 0.72, -7.98]} castShadow={false}>
        <boxGeometry args={[3.3, 0.58, 0.02]} />
      </P>
      {[0, 1, 2].map((i) => (
        <P key={i} color="#9fb2b0" position={[-12.7 + i * 0.5, 0.82 - (i % 2) * 0.1, -7.92]} castShadow={false}>
          <boxGeometry args={[0.36, 0.03, 0.01]} />
        </P>
      ))}
      <P color="#1e6b66" position={[-10.4, 0.72, -7.92]} castShadow={false}>
        <boxGeometry args={[0.6, 0.24, 0.02]} />
      </P>
      <group position={[-15.6, 0.8, -7.95]} rotation={[Math.PI / 2, 0, 0]}>
        <P color="#fbfaf5">
          <cylinderGeometry args={[0.13, 0.13, 0.03, 20]} />
        </P>
        <mesh position={[0, -0.02, 0]}>
          <torusGeometry args={[0.13, 0.015, 6, 20]} />
          <meshStandardMaterial color="#2b4b4e" />
        </mesh>
      </group>
    </group>
  );
}

function Library() {
  const g = geos();
  const it = useMemo(() => {
    const r = seeded(5);
    const frame: Item[] = [];
    const boards: Item[] = [];
    const books: Item[] = [];
    const tones = ["#c9564a", "#2f5a63", "#d6b663", "#6d9f86", "#e9e1d0", "#8a6a4f", "#86a9ca", "#b4abd2", "#3d4b52"];
    for (const s of SHELVES) {
      const back = s.z - SHELF.d / 2 + 0.02;
      frame.push({ p: [s.x, SHELF.h / 2, back], s: [s.w, SHELF.h, 0.03] });
      for (const sx of [-1, 1]) frame.push({ p: [s.x + sx * (s.w / 2 - 0.025), SHELF.h / 2, s.z], s: [0.05, SHELF.h, SHELF.d] });
      const levels = 4;
      for (let l = 0; l <= levels; l++) {
        const y = 0.06 + (l * (SHELF.h - 0.1)) / levels;
        boards.push({ p: [s.x, y, s.z], s: [s.w - 0.1, 0.035, SHELF.d - 0.02] });
        if (l === levels) continue;
        // fill the shelf with books, leaving gaps; heights stay under the next board
        let x = s.x - s.w / 2 + 0.08;
        const end = s.x + s.w / 2 - 0.08;
        while (x < end - 0.05) {
          const w = 0.04 + r() * 0.035;
          if (r() < 0.08) {
            x += 0.12;
            continue;
          }
          const h = 0.17 + r() * 0.06;
          books.push({ p: [x + w / 2, y + 0.018 + h / 2, s.z + 0.01], s: [w * 0.92, h, SHELF.d - 0.1], c: tones[Math.floor(r() * tones.length)] });
          x += w;
        }
      }
    }
    const tableTops: Item[] = [];
    const tableLegs: Item[] = [];
    const chairs: Item[] = [];
    const lamps: Item[] = [];
    const openBooks: Item[] = [];
    for (const t of READING_TABLES) {
      tableTops.push({ p: [t.x, 0.42, t.z], s: [1.3, 0.04, 0.62] });
      for (const sx of [-1, 1]) tableLegs.push({ p: [t.x + sx * 0.55, 0.2, t.z], s: [0.05, 0.4, 0.5] });
      for (const sx of [-0.35, 0.35])
        for (const sz of [-1, 1]) chairs.push({ p: [t.x + sx, 0.22, t.z + sz * 0.5], s: [0.28, 0.44, 0.26] });
      lamps.push({ p: [t.x, 0.52, t.z], s: [0.12, 0.16, 0.12] });
      openBooks.push({ p: [t.x - 0.32, 0.45, t.z + 0.1], r: [0, 0.3, 0], s: [0.26, 0.012, 0.18] });
      openBooks.push({ p: [t.x + 0.3, 0.45, t.z - 0.08], r: [0, -0.2, 0], s: [0.24, 0.012, 0.17] });
    }
    // pendant lights hang from the roof grid
    const cords: Item[] = [];
    const shades: Item[] = [];
    for (const t of READING_TABLES) {
      cords.push({ p: [t.x, 1.75, t.z], s: [0.015, 0.9, 0.015] });
      shades.push({ p: [t.x, 1.28, t.z], s: [0.32, 0.16, 0.32] });
    }
    return { frame, boards, books, tableTops, tableLegs, chairs, lamps, openBooks, cords, shades };
  }, []);
  const cx = (LIBRARY.x0 + LIBRARY.x1) / 2;
  return (
    <group>
      <Inst geo={g.box} color={WOOD_DARK} items={it.frame} />
      <Inst geo={g.box} color={WOOD} items={it.boards} />
      <Inst geo={g.box} items={it.books} />
      <Inst geo={g.box} color={WOOD} items={it.tableTops} />
      <Inst geo={g.box} color={WOOD_DARK} items={it.tableLegs} />
      <Inst geo={g.box} color="#2f5a63" items={it.chairs} />
      <Inst geo={g.cone} color="#f7dda0" emissive="#f2c14e" items={it.lamps} shadow={false} />
      <Inst geo={g.box} color="#fbfaf5" items={it.openBooks} shadow={false} />
      <Inst geo={g.box} color="#2b4b4e" items={it.cords} shadow={false} />
      <Inst geo={g.cone} color="#f5f2ea" emissive="#f2c14e" items={it.shades} />
      {/* a rug under the reading tables */}
      <P color="#bfd6cd" position={[cx, 0.065, -3.15]} castShadow={false}>
        <boxGeometry args={[7.6, 0.01, 2.2]} />
      </P>
    </group>
  );
}

function SkillsLab() {
  const g = geos();
  const folds = useMemo<Item[]>(() => {
    const out: Item[] = [];
    for (let i = 0; i < 9; i++) out.push({ p: [8.35 + (i % 2 ? 0.035 : -0.035), 0.55, -7.2 + i * 0.2], s: [0.06, 0.86, 0.22] });
    return out;
  }, []);
  return (
    <group>
      {/* counter run along the back wall with a sink and wall cabinets */}
      <P color="#e9e1d0" position={[8.3, 0.22, -7.7]}>
        <boxGeometry args={[5.2, 0.44, 0.45]} />
      </P>
      <P color="#c9c2b2" position={[8.3, 0.455, -7.7]} castShadow={false}>
        <boxGeometry args={[5.24, 0.03, 0.48]} />
      </P>
      <P color={STEEL} position={[6.4, 0.47, -7.7]} castShadow={false}>
        <boxGeometry args={[0.5, 0.01, 0.3]} />
      </P>
      <P color={STEEL} position={[6.4, 0.58, -7.86]} rotation={[0.6, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.24, 6]} />
      </P>
      {[5.9, 7.1, 8.3, 9.5, 10.6].map((x) => (
        <P key={x} color="#dfe9e5" position={[x, 0.86, -7.88]}>
          <boxGeometry args={[1.1, 0.32, 0.3]} />
        </P>
      ))}
      {/* sharps container and glove boxes on the counter: the things a rating sheet asks for */}
      <P color="#e2674f" position={[9.6, 0.56, -7.65]}>
        <boxGeometry args={[0.18, 0.18, 0.14]} />
      </P>
      {[0, 1, 2].map((i) => (
        <P key={i} color={["#86a9ca", "#b4abd2", "#fbfaf5"][i]} position={[7.4 + i * 0.26, 0.52, -7.62]}>
          <boxGeometry args={[0.22, 0.1, 0.12]} />
        </P>
      ))}

      {/* exam table: the coloured pad is the accent of this room */}
      <P color="#e9e1d0" position={[6.9, 0.18, -5.7]}>
        <boxGeometry args={[0.66, 0.36, 1.6]} />
      </P>
      <P color="#e2674f" position={[6.9, 0.41, -5.7]}>
        <roundedBoxGeometry args={[0.8, 0.1, 1.9, 3, 0.04]} />
      </P>
      <P color="#fbfaf5" position={[6.9, 0.47, -6.35]} rotation={[0.25, 0, 0]}>
        <roundedBoxGeometry args={[0.6, 0.08, 0.5, 3, 0.03]} />
      </P>
      {/* practice manikin lying on the table */}
      <group position={[6.9, 0.56, -5.6]} rotation={[Math.PI / 2, 0, 0]}>
        <P color="#efe3d0">
          <capsuleGeometry args={[0.13, 0.62, 4, 10]} />
        </P>
        <P color="#efe3d0" position={[0, -0.52, 0]}>
          <sphereGeometry args={[0.11, 12, 10]} />
        </P>
      </group>
      {/* curtain on a rail fixed to the back wall, half drawn */}
      <P color={STEEL} position={[8.35, 1.0, -6.65]} castShadow={false}>
        <boxGeometry args={[0.03, 0.03, 2.8]} />
      </P>
      <Inst geo={g.box} color="#bfe6da" items={folds} />
      {/* supply cart */}
      <group position={[8.35, 0, -4.4]}>
        {[0.16, 0.42].map((y) => (
          <P key={y} color="#dfe9e5" position={[0, y, 0]}>
            <boxGeometry args={[0.6, 0.04, 0.4]} />
          </P>
        ))}
        {[-1, 1].map((sx) =>
          [-1, 1].map((sz) => (
            <P key={`${sx}${sz}`} color={STEEL} position={[sx * 0.27, 0.24, sz * 0.17]}>
              <boxGeometry args={[0.03, 0.48, 0.03]} />
            </P>
          )),
        )}
        <P color="#86a9ca" position={[-0.12, 0.49, 0]}>
          <boxGeometry args={[0.2, 0.1, 0.14]} />
        </P>
        <P color="#fbfaf5" position={[0.14, 0.47, 0.04]}>
          <cylinderGeometry args={[0.05, 0.05, 0.07, 10]} />
        </P>
      </group>
      {/* bed with linen, and a vitals monitor on a stand */}
      <P color="#c9c2b2" position={[9.9, 0.2, -5.7]}>
        <boxGeometry args={[0.8, 0.12, 1.9]} />
      </P>
      <P color="#fbfaf5" position={[9.9, 0.34, -5.7]}>
        <roundedBoxGeometry args={[0.82, 0.16, 1.9, 3, 0.05]} />
      </P>
      <P color="#bfe6da" position={[9.9, 0.43, -5.3]}>
        <roundedBoxGeometry args={[0.84, 0.05, 1.0, 3, 0.02]} />
      </P>
      <P color="#c9c2b2" position={[9.9, 0.42, -6.62]}>
        <boxGeometry args={[0.82, 0.4, 0.06]} />
      </P>
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <P key={`${sx}${sz}`} color={STEEL} position={[9.9 + sx * 0.34, 0.07, -5.7 + sz * 0.85]}>
            <boxGeometry args={[0.05, 0.14, 0.05]} />
          </P>
        )),
      )}
      <group position={[10.95, 0, -6.9]}>
        <P color={STEEL} position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8, 6]} />
        </P>
        <P color={STEEL} position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.04, 10]} />
        </P>
        <P color="#3d4b52" position={[0, 0.86, 0.02]} rotation={[0, -0.6, 0]}>
          <boxGeometry args={[0.3, 0.22, 0.06]} />
        </P>
        <mesh position={[-0.02, 0.86, 0.055]} rotation={[0, -0.6, 0]}>
          <planeGeometry args={[0.24, 0.16]} />
          <meshStandardMaterial color="#1e6b66" emissive="#5fd0b3" emissiveIntensity={0.55} />
        </mesh>
      </group>
    </group>
  );
}

export function Interiors() {
  return (
    <group>
      <ExamHall />
      <SkillsLab />
      <Library />
    </group>
  );
}
