/* The hospital corridor, as plain data. Every prop's footprint lives here, so the 3D scene,
   the walking collision and scripts/check-corridor.mts all read the same numbers.

   Floor x -13..13, z -5..5. Back wall (with the doors) inner face at z = -4.995.
   Footprints are axis-aligned boxes: centre (x, z), size w (along x) by d (along z), height h. */

export const LAST_ROOM = "hosa.lastRoom";

/** Walkable area for the centre of a character (they have a radius on top of this). */
export const HALL = { x0: -12.4, x1: 12.4, z0: -4.3, z1: 4.6 };
/** Walk to here, in front of a door, to go in. */
export const DOOR_Z = -4.45;
/** Character radius used for prop collision. */
export const BODY_R = 0.3;
/** Auto-walk runs along this clear aisle before turning in at a door. */
export const AISLE_Z = -2.4;
export const SPAWN = { x: -0.6, z: 2.6, yaw: 0.25 };
export const BACK_Z = -4.995;

export const DOOR_XS = [-11.55, -8.25, -4.95, -1.65, 1.65, 4.95, 8.25, 11.55];
export const GAP_XS = [-9.9, -6.6, -3.3, 0, 3.3, 6.6, 9.9];
/** Door casing is 1.8 wide, the pediment 2.0. */
export const DOOR_FRAME_HALF = 1.0;
export const DOOR_LANE_HALF = 0.75;

export type PropKind = "plant" | "chair" | "chairBack" | "cooler" | "wheelchair" | "station" | "stool" | "ivPole" | "sideTable" | "sanitiser";

export interface Prop {
  id: string;
  kind: PropKind;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
}

const P = (id: string, kind: PropKind, x: number, z: number, w: number, d: number, h: number): Prop => ({ id, kind, x, z, w, d, h });

export const PROPS: Prop[] = [
  // against the back wall, in the gaps between doors (1.5 clear, props use at most 1.1)
  P("plant-1", "plant", -9.9, -4.45, 1.04, 0.8, 1.7),
  P("chair-1a", "chair", -6.9, -4.58, 0.52, 0.55, 0.95),
  P("chair-1b", "chair", -6.3, -4.58, 0.52, 0.55, 0.95),
  P("cooler", "cooler", -3.3, -4.64, 0.44, 0.44, 1.5),
  P("plant-2", "plant", 0, -4.45, 1.04, 0.8, 1.7),
  P("chair-2a", "chair", 3.0, -4.58, 0.52, 0.55, 0.95),
  P("chair-2b", "chair", 3.6, -4.58, 0.52, 0.55, 0.95),
  P("wheelchair", "wheelchair", 6.6, -4.4, 0.72, 0.94, 1.05),
  P("plant-3", "plant", 9.9, -4.45, 1.04, 0.8, 1.7),
  // nurses' station at the right-hand end
  P("station", "station", 9.5, 3.15, 3.6, 0.95, 1.7),
  P("stool-a", "stool", 8.7, 2.2, 0.5, 0.5, 0.75),
  P("stool-b", "stool", 10.3, 2.2, 0.5, 0.5, 0.75),
  // waiting corner at the left-hand end, chairs face the corridor
  P("wait-1", "chairBack", -11.2, 3.9, 0.52, 0.55, 0.95),
  P("wait-2", "chairBack", -10.6, 3.9, 0.52, 0.55, 0.95),
  P("wait-3", "chairBack", -10.0, 3.9, 0.52, 0.55, 0.95),
  P("side-table", "sideTable", -9.1, 3.9, 0.55, 0.55, 0.6),
  P("plant-4", "plant", -12.2, 4.0, 1.04, 0.8, 1.7),
  P("iv-pole", "ivPole", -7.5, 3.7, 0.6, 0.6, 2.0),
  P("sanitiser-stand", "sanitiser", 2.2, 4.2, 0.36, 0.36, 1.1),
];

export interface WallItem {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** how far it sticks out from the wall */
  depth: number;
}

/** Things hung on the back wall in the gaps. They sit above whatever stands below them. */
export const WALL_ITEMS: WallItem[] = [
  { id: "poster-heart", x: -9.9, y: 2.6, w: 0.9, h: 1.2, depth: 0.08 },
  { id: "clock", x: -6.6, y: 2.6, w: 0.6, h: 0.6, depth: 0.1 },
  { id: "sanitiser-1", x: -6.6, y: 1.45, w: 0.26, h: 0.5, depth: 0.16 },
  { id: "eye-chart", x: -3.3, y: 2.4, w: 0.8, h: 1.3, depth: 0.08 },
  { id: "first-aid", x: 0, y: 2.5, w: 0.6, h: 0.5, depth: 0.12 },
  { id: "corkboard", x: 3.3, y: 2.0, w: 1.1, h: 0.8, depth: 0.08 },
  { id: "sanitiser-2", x: 6.6, y: 1.5, w: 0.26, h: 0.5, depth: 0.16 },
  { id: "poster-hands", x: 6.6, y: 2.6, w: 0.9, h: 1.0, depth: 0.08 },
  { id: "poster-lungs", x: 9.9, y: 2.6, w: 0.9, h: 1.2, depth: 0.08 },
];

/** Room signs over the doors: 1.5 wide, centred on the door, y 2.85..3.75. */
export const SIGN = { w: 1.5, y: 3.3, h: 0.9, depth: 0.2 };

export interface Box2 {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
}
export const footprint = (p: Prop): Box2 => ({ x0: p.x - p.w / 2, x1: p.x + p.w / 2, z0: p.z - p.d / 2, z1: p.z + p.d / 2 });

/** Push a point out of every prop (treating the point as a circle of radius r), and keep it in the hall. */
export function keepOut(pt: { x: number; z: number }, props: Prop[] = PROPS, r = BODY_R) {
  // a few passes, so being pushed off one prop never leaves you inside its neighbour
  for (let pass = 0; pass < 3; pass++) {
    pt.x = Math.min(HALL.x1, Math.max(HALL.x0, pt.x));
    pt.z = Math.min(HALL.z1, Math.max(HALL.z0, pt.z));
    pushOut(pt, props, r);
  }
}

function pushOut(pt: { x: number; z: number }, props: Prop[], r: number) {
  for (const p of props) {
    const b = footprint(p);
    const cx = Math.min(b.x1, Math.max(b.x0, pt.x));
    const cz = Math.min(b.z1, Math.max(b.z0, pt.z));
    let dx = pt.x - cx;
    let dz = pt.z - cz;
    const d = Math.hypot(dx, dz);
    if (d >= r) continue;
    if (d > 1e-6) {
      pt.x = cx + (dx / d) * r;
      pt.z = cz + (dz / d) * r;
    } else {
      // centre is inside the box: leave by the nearest face
      dx = Math.min(pt.x - b.x0, b.x1 - pt.x);
      dz = Math.min(pt.z - b.z0, b.z1 - pt.z);
      if (dx < dz) pt.x = pt.x - b.x0 < b.x1 - pt.x ? b.x0 - r : b.x1 + r;
      else pt.z = pt.z - b.z0 < b.z1 - pt.z ? b.z0 - r : b.z1 + r;
    }
  }
}

/** The stretches of back wall between door frames (and the two ends), for baseboard and stripe. */
export function wallSegments() {
  const edges: { x0: number; x1: number; left: number; right: number }[] = [];
  const first = DOOR_XS[0] - DOOR_FRAME_HALF;
  edges.push({ x0: -12.95, x1: first, left: 0, right: 0 });
  for (let i = 0; i < DOOR_XS.length - 1; i++) edges.push({ x0: DOOR_XS[i] + DOOR_FRAME_HALF, x1: DOOR_XS[i + 1] - DOOR_FRAME_HALF, left: i, right: i + 1 });
  const last = DOOR_XS.length - 1;
  edges.push({ x0: DOOR_XS[last] + DOOR_FRAME_HALF, x1: 12.95, left: last, right: last });
  return edges;
}
