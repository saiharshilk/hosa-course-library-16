// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
/* No-clipping check for the corridor. Run: node scripts/check-corridor.mts
   Reads the same layout data the 3D scene uses. Exits 1 on any problem. */
import { AISLE_Z, BACK_Z, BODY_R, DOOR_FRAME_HALF, DOOR_LANE_HALF, DOOR_XS, GAP_XS, HALL, PROPS, SIGN, SPAWN, WALL_ITEMS, footprint, keepOut } from "../src/components/world/corridor/layout.ts";
import { ROOMS } from "../src/lib/rooms.ts";

const errs: string[] = [];
const bad = (m: string) => errs.push(m);
const overlap1 = (a0: number, a1: number, b0: number, b1: number) => a0 < b1 && b0 < a1;

// doors agree with rooms.ts
ROOMS.forEach((r, i) => {
  if (Math.abs(r.x - DOOR_XS[i]) > 1e-6) bad(`door ${r.id}: rooms.ts x ${r.x} != layout ${DOOR_XS[i]}`);
});

// 1. props inside the room shell
for (const p of PROPS) {
  const b = footprint(p);
  if (b.x0 < -12.95 || b.x1 > 12.95) bad(`${p.id} pokes through a side wall`);
  if (b.z0 < BACK_Z + 0.115) bad(`${p.id} touches the back wall (z0 ${b.z0.toFixed(3)})`);
  if (b.z1 > 4.95) bad(`${p.id} touches the front wall`);
}

// 2. props vs props
for (let i = 0; i < PROPS.length; i++)
  for (let j = i + 1; j < PROPS.length; j++) {
    const a = footprint(PROPS[i]);
    const b = footprint(PROPS[j]);
    if (overlap1(a.x0, a.x1, b.x0, b.x1) && overlap1(a.z0, a.z1, b.z0, b.z1)) bad(`${PROPS[i].id} overlaps ${PROPS[j].id}`);
  }

// 3. props vs door frames, door lanes (x +-0.75 from the wall to the aisle)
for (const dx of DOOR_XS)
  for (const p of PROPS) {
    const b = footprint(p);
    if (overlap1(b.x0, b.x1, dx - DOOR_FRAME_HALF, dx + DOOR_FRAME_HALF) && b.z0 < -4.74) bad(`${p.id} overlaps the door frame at x ${dx}`);
    if (overlap1(b.x0, b.x1, dx - DOOR_LANE_HALF, dx + DOOR_LANE_HALF) && overlap1(b.z0, b.z1, -5, AISLE_Z)) bad(`${p.id} blocks the lane to the door at x ${dx}`);
  }

// 4. wall items: inside their gap, clear of door signs and frames, clear of props below
const wallItemBox = (w: (typeof WALL_ITEMS)[number]) => ({ x0: w.x - w.w / 2, x1: w.x + w.w / 2, y0: w.y - w.h / 2, y1: w.y + w.h / 2, z0: BACK_Z, z1: BACK_Z + w.depth });
for (const w of WALL_ITEMS) {
  const a = wallItemBox(w);
  const gap = GAP_XS.find((g) => Math.abs(g - w.x) < 0.01);
  if (gap === undefined) bad(`${w.id} is not centred in a gap`);
  for (const dx of DOOR_XS) {
    if (overlap1(a.x0, a.x1, dx - DOOR_FRAME_HALF, dx + DOOR_FRAME_HALF)) bad(`${w.id} overlaps the door frame at ${dx}`);
    if (overlap1(a.x0, a.x1, dx - SIGN.w / 2, dx + SIGN.w / 2) && overlap1(a.y0, a.y1, SIGN.y - SIGN.h / 2, SIGN.y + SIGN.h / 2)) bad(`${w.id} overlaps a door sign`);
  }
  for (const p of PROPS) {
    const b = footprint(p);
    if (overlap1(a.x0, a.x1, b.x0, b.x1) && overlap1(a.z0, a.z1, b.z0, b.z1) && overlap1(a.y0, a.y1, 0, p.h)) bad(`${w.id} overlaps ${p.id}`);
  }
  if (a.y1 > 4.4) bad(`${w.id} hits the crown moulding`);
}
for (let i = 0; i < WALL_ITEMS.length; i++)
  for (let j = i + 1; j < WALL_ITEMS.length; j++) {
    const a = wallItemBox(WALL_ITEMS[i]);
    const b = wallItemBox(WALL_ITEMS[j]);
    if (overlap1(a.x0, a.x1, b.x0, b.x1) && overlap1(a.y0, a.y1, b.y0, b.y1)) bad(`${WALL_ITEMS[i].id} overlaps ${WALL_ITEMS[j].id}`);
  }

// 5. walking: drive a body into every prop from every side with small steps (as a player would);
//    after keepOut it must never end up inside anything
let pushFails = 0;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
for (let run = 0; run < 400; run++) {
  const pt = { x: HALL.x0 + rnd() * (HALL.x1 - HALL.x0), z: HALL.z0 + rnd() * (HALL.z1 - HALL.z0) };
  keepOut(pt);
  let a = rnd() * Math.PI * 2;
  for (let i = 0; i < 400; i++) {
    if (rnd() < 0.05) a = rnd() * Math.PI * 2;
    pt.x += Math.cos(a) * 0.07;
    pt.z += Math.sin(a) * 0.07;
    keepOut(pt);
    for (const p of PROPS) {
      const b = footprint(p);
      const cx = Math.min(b.x1, Math.max(b.x0, pt.x));
      const cz = Math.min(b.z1, Math.max(b.z0, pt.z));
      if (Math.hypot(pt.x - cx, pt.z - cz) < BODY_R - 0.02) pushFails++;
    }
  }
}
if (pushFails) bad(`${pushFails} walked steps ended inside a prop after keepOut`);

// 6. reachability: grid flood fill from the spawn; every door's entry point must be reached
const STEP = 0.1;
const nx = Math.round((HALL.x1 - HALL.x0) / STEP) + 1;
const nz = Math.round((HALL.z1 - HALL.z0) / STEP) + 1;
const free = (ix: number, iz: number) => {
  const x = HALL.x0 + ix * STEP;
  const z = HALL.z0 + iz * STEP;
  return PROPS.every((p) => {
    const b = footprint(p);
    const cx = Math.min(b.x1, Math.max(b.x0, x));
    const cz = Math.min(b.z1, Math.max(b.z0, z));
    return Math.hypot(x - cx, z - cz) >= BODY_R - 1e-6;
  });
};
const seen = new Uint8Array(nx * nz);
const sx = Math.round((SPAWN.x - HALL.x0) / STEP);
const sz = Math.round((SPAWN.z - HALL.z0) / STEP);
if (!free(sx, sz)) bad("spawn point is inside a prop");
const stack = [[sx, sz]];
seen[sz * nx + sx] = 1;
while (stack.length) {
  const [ix, iz] = stack.pop()!;
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const jx = ix + dx;
    const jz = iz + dz;
    if (jx < 0 || jz < 0 || jx >= nx || jz >= nz || seen[jz * nx + jx] || !free(jx, jz)) continue;
    seen[jz * nx + jx] = 1;
    stack.push([jx, jz]);
  }
}
for (const dx of DOOR_XS) {
  const ix = Math.round((dx - HALL.x0) / STEP);
  const iz = Math.round((-4.25 - HALL.z0) / STEP);
  if (!seen[iz * nx + ix]) bad(`cannot walk to the door at x ${dx}`);
  const rz = Math.round((-2.9 - HALL.z0) / STEP);
  if (!free(ix, rz)) bad(`return spawn at door ${dx} is inside a prop`);
}
for (let x = -12; x <= 12; x += 0.1) {
  const ix = Math.round((x - HALL.x0) / STEP);
  const iz = Math.round((AISLE_Z - HALL.z0) / STEP);
  if (!free(ix, iz)) bad(`the aisle is blocked at x ${x.toFixed(1)}`);
}

if (errs.length) {
  console.error(`corridor check FAILED (${errs.length})`);
  errs.forEach((e) => console.error(" - " + e));
  process.exit(1);
}
console.log(`corridor check ok: ${PROPS.length} props, ${WALL_ITEMS.length} wall items, ${DOOR_XS.length} doors; all doors reachable, no overlaps.`);
