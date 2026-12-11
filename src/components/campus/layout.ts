/* The campus plan, as data. Everything that stands on a surface is listed here with its footprint,
   so the scene and the overlap check read the same numbers. Units: one floor is 1.1 tall, a person
   is about half a floor. x runs east, z runs toward the street (the camera side). */

import { seeded } from "@/components/world/toon";

export type V3 = [number, number, number];
export interface Rect {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
}
export const FLOOR = 1.1;

/** The island block. Top surface at y = 0. */
export const ISLAND = { x0: -20, x1: 20, z0: -16, z1: 16, radius: 2.6, depth: 2.4 };

/* ---------- buildings ---------- */

export interface Block extends Rect {
  name: string;
  floors: number;
  /** facade colour */
  skin: string;
  /** which faces get window grids */
  faces: ("n" | "s" | "e" | "w")[];
  y0?: number;
}

export const BLOCKS: Block[] = [
  { name: "west wing", x0: -17, x1: -6.2, z0: -13, z1: -8, floors: 3, skin: "#efe7d6", faces: ["s", "w", "n"] },
  { name: "main tower", x0: -6, x1: 5, z0: -14, z1: -6.2, floors: 6, skin: "#f3ede1", faces: ["s", "e", "w", "n"] },
  { name: "east wing", x0: 5.2, x1: 16, z0: -13, z1: -8.2, floors: 4, skin: "#e8dccb", faces: ["s", "e", "n"] },
];

/** Cutaway rooms: walls on three sides, no roof, a coloured cut cap on the wall tops. */
export interface Room extends Rect {
  name: string;
  floor: string;
  wall: string;
  height: number;
}
export const EXAM_HALL: Room = { name: "exam hall", x0: -17, x1: -6.2, z0: -8, z1: -2.6, floor: "#d9c3a0", wall: "#efe7d6", height: FLOOR };
export const SKILLS_LAB: Room = { name: "skills lab", x0: 5.2, x1: 11.4, z0: -8.2, z1: -2.8, floor: "#cfe3dc", wall: "#e8dccb", height: FLOOR };
export const LIBRARY: Room = { name: "library atrium", x0: -5.2, x1: 4.2, z0: -6.2, z1: -1.6, floor: "#d6bd97", wall: "#f3ede1", height: FLOOR * 2 };
export const WALL = 0.14;

/** Ambulance bay canopy beside the skills lab. */
export const BAY = { x0: 11.8, x1: 17.6, z0: -8.2, z1: -2.4, height: 1.5 };
/** Main entrance canopy in front of the atrium. */
export const ENTRANCE = { x0: -2.4, x1: 1.4, z0: -1.6, z1: 0.4, height: 1.25 };

/* ---------- ground surfaces (painted plates) ---------- */

export const LOOP = { x: -0.5, z: 4.4, r0: 2.0, r1: 3.5 };
export const STREET: Rect = { x0: -20, x1: 20, z0: 12, z1: 14.4 };
export const ROADS: Rect[] = [
  STREET,
  { x0: -1.7, x1: 0.7, z0: 7.6, z1: 12 }, // loop to street
  { x0: 12.9, x1: 16.3, z0: -2.4, z1: 12 }, // ambulance lane
  { x0: -7, x1: -3.6, z0: 3.7, z1: 5.1 }, // parking to loop
  { x0: 2.8, x1: 12.9, z0: 3.7, z1: 5.1 }, // loop to ambulance lane
];
export const PARKING: Rect = { x0: -17.6, x1: -7, z0: 1.2, z1: 8.6 };
export const PLAZA: Rect = { x0: -17, x1: 12.9, z0: -2.6, z1: 0.9 };
export const SIDEWALKS: Rect[] = [
  { x0: -20, x1: -1.7, z0: 10.8, z1: 12 },
  { x0: 0.7, x1: 12.9, z0: 10.8, z1: 12 },
  { x0: 16.3, x1: 20, z0: 10.8, z1: 12 },
  { x0: -20, x1: 20, z0: 14.4, z1: 15.2 },
  { x0: -2.8, x1: -1.7, z0: 7.6, z1: 10.8 },
  { x0: 0.7, x1: 1.8, z0: 7.6, z1: 10.8 },
  { x0: 11.8, x1: 12.9, z0: 0.9, z1: 10.8 },
];

/* ---------- props: generated, with footprints ---------- */

export interface Placed {
  p: V3;
  ry?: number;
  s?: number;
}

const rnd = seeded(20261210);

/** Parking: two rows of eight slots either side of an aisle. */
export const PARK_SLOTS: { x: number; z: number; ry: number }[] = [];
for (let i = 0; i < 8; i++) {
  const x = PARKING.x0 + 0.85 + i * 1.3;
  PARK_SLOTS.push({ x, z: PARKING.z0 + 1.15, ry: 0 });
  PARK_SLOTS.push({ x, z: PARKING.z1 - 1.15, ry: Math.PI });
}
/** Which slots hold cars (a few left empty so the lot reads as real). */
export const CARS = PARK_SLOTS.filter((_, i) => ![3, 6, 11, 14].includes(i)).map((s, i) => ({
  ...s,
  color: ["#e2674f", "#f5f2ea", "#7d9aa6", "#2f4a52", "#f2c14e", "#b9c4c2", "#5c8a7d", "#d8d0c0"][i % 8],
}));
export const CAR_SIZE = { w: 0.78, l: 1.55 };

/** Trees: hand-placed rows plus a few clusters. */
export const TREES: Placed[] = [];
const addTree = (x: number, z: number, s = 1) => TREES.push({ p: [x, 0, z], s: s * (0.85 + rnd() * 0.35), ry: rnd() * 6.28 });
for (let x = -18.6; x <= 18.6; x += 2.65) if (Math.abs(x - 5.3) > 1.3 && Math.abs(x + 0.5) > 1.6 && Math.abs(x - 14.6) > 2.2) addTree(x, 11.4, 0.9);
for (let x = -18.6; x <= 18.6; x += 2.4) addTree(x, -14.9, 1.05);
for (let z = -12; z <= 9; z += 2.4) {
  addTree(-18.9, z, 1);
  if (z > -2 && z < 11) addTree(18.9, z, 1);
}
addTree(18.9, -12.6, 1.1);
addTree(18.9, -10.2, 0.9);
[
  [-5.4, 2.4],
  [-5.6, 7.8],
  [-3.6, 9.4],
  [3.4, 7.2],
  [5.6, 8.6],
  [7.8, 7.4],
  [10.2, 8.8],
  [9.4, 2],
  [6.6, 1.8],
  [-8.6, 9.8],
  [-12.6, 9.9],
  [-16.4, 9.8],
].forEach(([x, z]) => addTree(x, z, 1.1));
export const TREE_R = 0.55;

/** Lamps along the loop and the street. */
export const LAMPS: Placed[] = [];
for (let a = 0; a < 6; a++) {
  const t = (a / 6) * Math.PI * 2 + 0.3;
  const r = LOOP.r1 + 0.35;
  const x = LOOP.x + Math.cos(t) * r;
  const z = LOOP.z + Math.sin(t) * r;
  // skip where a road leaves the loop
  if (Math.abs(z - LOOP.z) < 1 || (z > LOOP.z && Math.abs(x - LOOP.x) < 1.6)) continue;
  LAMPS.push({ p: [x, 0, z] });
}
for (let x = -17.3; x <= 18; x += 5.3) if (Math.abs(x - 14.6) > 2 && Math.abs(x + 0.5) > 1.6) LAMPS.push({ p: [x, 0, 11.85] });

/** Benches on the plaza, facing the street. */
export const BENCHES: Placed[] = [
  { p: [-12.5, 0, 0.2] },
  { p: [-9.5, 0, 0.2] },
  { p: [3.6, 0, 0.2] },
  { p: [6.6, 0, 0.2] },
  { p: [9.6, 0, 0.2] },
];
export const PLANTERS: Placed[] = [
  { p: [-14.2, 0, 0.1] },
  { p: [-7.8, 0, 0.1] },
  { p: [-3.6, 0, 0.3] },
  { p: [2.6, 0, 0.3] },
  { p: [8.1, 0, 0.1] },
];

export const BUS_STOP = { x: 5.3, z: 11.35, w: 2.2, d: 0.7 };
/** A bus waiting at the stop, on the street. */
export const BUS = { x: 5.3, z: 12.75, l: 3.4, w: 0.95 };
export const SIGNS: Placed[] = [
  { p: [-2.4, 0, 9.6] }, // street sign block at the entrance road
  { p: [12.4, 0, 10.1] }, // emergency sign by the ambulance lane
];

export const AMBULANCES = [
  { x: 13.6, z: -5.2 },
  { x: 16.0, z: -5.6 },
];
export const AMB_SIZE = { w: 1.0, l: 2.2 };

/** Rooftop plant on each block (relative positions solved here, in world space). */
export const HVAC: { block: string; x: number; z: number; w: number; d: number; h: number }[] = [
  { block: "west wing", x: -15.2, z: -11.6, w: 1.6, d: 1.2, h: 0.55 },
  { block: "west wing", x: -12.6, z: -11.8, w: 1.2, d: 1.0, h: 0.45 },
  { block: "west wing", x: -8.4, z: -10.4, w: 2.2, d: 1.3, h: 0.5 },
  { block: "main tower", x: 3.4, z: -12.6, w: 1.6, d: 1.4, h: 0.6 },
  { block: "main tower", x: 3.5, z: -7.8, w: 1.4, d: 1.2, h: 0.5 },
  { block: "main tower", x: -4.6, z: -12.8, w: 1.2, d: 1.0, h: 0.8 },
  { block: "east wing", x: 7.4, z: -11.6, w: 1.8, d: 1.4, h: 0.55 },
  { block: "east wing", x: 10.4, z: -11.4, w: 1.3, d: 1.0, h: 0.45 },
  { block: "east wing", x: 13.8, z: -10.6, w: 2.0, d: 1.6, h: 0.5 },
];
export const HELIPAD = { x: -0.8, z: -10.1, r: 2.1 };

/* ---------- interiors ---------- */

/** Exam hall: six desks across, three rows, chairs on the street side. */
export const EXAM_DESKS: { x: number; z: number }[] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) EXAM_DESKS.push({ x: -15.55 + c * 1.72, z: -6.35 + r * 1.3 });
export const DESK = { w: 0.74, d: 0.44, h: 0.4 };

/** Library: shelf runs along the back and two free-standing rows; reading tables in front. */
export const SHELVES: { x: number; z: number; w: number; ry: number }[] = [
  { x: -3.4, z: -5.85, w: 2.6, ry: 0 },
  { x: -0.5, z: -5.85, w: 2.6, ry: 0 },
  { x: 2.4, z: -5.85, w: 2.6, ry: 0 },
  { x: -3.4, z: -4.6, w: 2.2, ry: 0 },
  { x: 2.4, z: -4.6, w: 2.2, ry: 0 },
];
export const SHELF = { d: 0.34, h: 1.25 };
export const READING_TABLES: { x: number; z: number }[] = [
  { x: -3.4, z: -2.9 },
  { x: -0.5, z: -3.6 },
  { x: 2.4, z: -2.9 },
];

/* ---------- footprints and the overlap check ---------- */

interface FP extends Rect {
  name: string;
  level: string;
  /** vehicles may sit on roads; everything else may not */
  onRoad?: boolean;
}
const rect = (name: string, level: string, x: number, z: number, w: number, d: number, ry = 0, onRoad = false): FP => {
  const swap = Math.abs(Math.sin(ry)) > 0.7;
  const hw = (swap ? d : w) / 2;
  const hd = (swap ? w : d) / 2;
  return { name, level, x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd, onRoad };
};

export function footprints(): FP[] {
  const f: FP[] = [];
  BLOCKS.forEach((b) => f.push({ ...b, level: "ground" }));
  [EXAM_HALL, SKILLS_LAB, LIBRARY].forEach((r) => f.push({ name: r.name, level: "ground", x0: r.x0, x1: r.x1, z0: r.z0, z1: r.z1 }));
  // the canopies stand on posts; only the posts touch the ground
  [
    [BAY.x0 + 0.15, BAY.z1 - 0.15],
    [BAY.x1 - 0.15, BAY.z1 - 0.15],
    [BAY.x1 - 0.15, BAY.z0 + 0.15],
    [ENTRANCE.x0 + 0.15, ENTRANCE.z1 - 0.15],
    [ENTRANCE.x1 - 0.15, ENTRANCE.z1 - 0.15],
  ].forEach(([x, z], i) => f.push(rect(`canopy post ${i}`, "ground", x, z, 0.16, 0.16)));
  CARS.forEach((c, i) => f.push(rect(`car ${i}`, "ground", c.x, c.z, CAR_SIZE.w, CAR_SIZE.l, c.ry, true)));
  AMBULANCES.forEach((a, i) => f.push(rect(`ambulance ${i}`, "ground", a.x, a.z, AMB_SIZE.w, AMB_SIZE.l, 0, true)));
  TREES.forEach((t, i) => f.push(rect(`tree ${i}`, "ground", t.p[0], t.p[2], 0.5 * (t.s ?? 1), 0.5 * (t.s ?? 1))));
  LAMPS.forEach((l, i) => f.push(rect(`lamp ${i}`, "ground", l.p[0], l.p[2], 0.14, 0.14)));
  BENCHES.forEach((b, i) => f.push(rect(`bench ${i}`, "ground", b.p[0], b.p[2], 1.1, 0.4)));
  PLANTERS.forEach((b, i) => f.push(rect(`planter ${i}`, "ground", b.p[0], b.p[2], 0.9, 0.9)));
  SIGNS.forEach((b, i) => f.push(rect(`sign ${i}`, "ground", b.p[0], b.p[2], 0.9, 0.24)));
  f.push(rect("bus stop", "ground", BUS_STOP.x, BUS_STOP.z, BUS_STOP.w, BUS_STOP.d));
  f.push({ name: "roundabout planting", level: "ground", x0: LOOP.x - 1.4, x1: LOOP.x + 1.4, z0: LOOP.z - 1.4, z1: LOOP.z + 1.4 });
  HVAC.forEach((h, i) => f.push(rect(`hvac ${i}`, `roof:${h.block}`, h.x, h.z, h.w, h.d)));
  f.push(rect("helipad", "roof:main tower", HELIPAD.x, HELIPAD.z, HELIPAD.r * 2, HELIPAD.r * 2));
  EXAM_DESKS.forEach((d, i) => f.push(rect(`exam desk ${i}`, "exam hall", d.x, d.z + 0.12, DESK.w, DESK.d + 0.5)));
  f.push(rect("proctor desk", "exam hall", -11.6, -7.4, 1.4, 0.45));
  SHELVES.forEach((s, i) => f.push(rect(`shelf ${i}`, "library", s.x, s.z, s.w, SHELF.d)));
  READING_TABLES.forEach((t, i) => f.push(rect(`reading table ${i}`, "library", t.x, t.z, 1.5, 1.3)));
  f.push(rect("exam table", "skills lab", 6.9, -5.7, 0.8, 1.9));
  f.push(rect("bed", "skills lab", 9.9, -5.7, 0.9, 2.0));
  f.push(rect("counter", "skills lab", 8.3, -7.7, 5.2, 0.45));
  f.push(rect("cart", "skills lab", 8.35, -4.4, 0.6, 0.4));
  f.push(rect("curtain", "skills lab", 8.35, -6.4, 0.12, 1.9));
  f.push(rect("bus", "ground", BUS.x, BUS.z, BUS.l, BUS.w, 0, true));
  f.push(rect("monitor stand", "skills lab", 10.95, -6.9, 0.3, 0.3));
  return f;
}

const overlap = (a: Rect, b: Rect) => a.x0 < b.x1 - 1e-3 && b.x0 < a.x1 - 1e-3 && a.z0 < b.z1 - 1e-3 && b.z0 < a.z1 - 1e-3;
const inside = (a: Rect, b: Rect) => a.x0 >= b.x0 - 1e-3 && a.x1 <= b.x1 + 1e-3 && a.z0 >= b.z0 - 1e-3 && a.z1 <= b.z1 + 1e-3;

/** Every pair of props that touch, every non-vehicle prop on a road, anything off the island. */
export function overlapReport(): string[] {
  const f = footprints();
  const out: string[] = [];
  const island = { x0: ISLAND.x0 + 0.3, x1: ISLAND.x1 - 0.3, z0: ISLAND.z0 + 0.3, z1: ISLAND.z1 - 0.3 };
  const roomOf: Record<string, Rect> = { "exam hall": EXAM_HALL, library: LIBRARY, "skills lab": SKILLS_LAB };
  for (let i = 0; i < f.length; i++) {
    const a = f[i];
    if (a.level === "ground" && !inside(a, island)) out.push(`${a.name} hangs off the island`);
    const room = roomOf[a.level];
    if (room) {
      const inner = { x0: room.x0 + WALL, x1: room.x1 - WALL, z0: room.z0 + WALL, z1: room.z1 - WALL };
      if (!inside(a, inner)) out.push(`${a.name} pokes through the ${a.level} walls`);
    }
    if (a.level === "ground" && !a.onRoad) {
      for (const r of ROADS) if (overlap(a, r)) out.push(`${a.name} stands on a road`);
      // the loop is a ring: test the footprint's nearest and farthest points against it
      const nx = Math.max(a.x0, Math.min(LOOP.x, a.x1)) - LOOP.x;
      const nz = Math.max(a.z0, Math.min(LOOP.z, a.z1)) - LOOP.z;
      const fx = Math.max(Math.abs(a.x0 - LOOP.x), Math.abs(a.x1 - LOOP.x));
      const fz = Math.max(Math.abs(a.z0 - LOOP.z), Math.abs(a.z1 - LOOP.z));
      const near = Math.hypot(nx, nz);
      const far = Math.hypot(fx, fz);
      if (near < LOOP.r1 && far > LOOP.r0 && a.name !== "roundabout planting") out.push(`${a.name} stands on the loop road`);
    }
    for (let j = i + 1; j < f.length; j++) {
      const b = f[j];
      if (a.level === b.level && overlap(a, b)) out.push(`${a.name} overlaps ${b.name}`);
    }
  }
  return out;
}
