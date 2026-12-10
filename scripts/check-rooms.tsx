/* Headless no-clipping check for every walk-in room.
   Mounts each room's 3D set with @react-three/test-renderer (no browser, no WebGL), measures every
   <Prop> group's world box (shrunk 1.5 cm so touching faces don't count) and reports:
     overlaps   two props whose boxes intersect
     uncovered  floor props whose footprint isn't inside a collision box
     spots      stand/partner points inside a collision box, or a host standing in one
   Run: npx tsx scripts/check-rooms.tsx */
import * as THREE from "three";
import ReactThreeTestRenderer from "@react-three/test-renderer";
import { createElement } from "react";
import { SETS } from "../src/components/rooms/sets";
import { ROOM_DATA } from "../src/components/rooms/sets/data";
import { BOUNDS, type Box } from "../src/components/rooms/types";

const BODY = 0.32;
const inBox = (x: number, z: number, [a, b, c, d]: Box, pad = 0) => x > a - pad && x < c + pad && z > b - pad && z < d + pad;

async function main() {
let failed = 0;
for (const [room, Set] of Object.entries(SETS)) {
  const data = ROOM_DATA[room as keyof typeof ROOM_DATA];
  const r = await ReactThreeTestRenderer.create(createElement(Set, { buzzAt: 0 }));
  const scene = r.scene.instance as THREE.Object3D;
  scene.updateMatrixWorld(true);
  const props: { name: string; box: THREE.Box3 }[] = [];
  scene.traverse((o) => {
    if (o.userData.prop) {
      const b = new THREE.Box3().setFromObject(o);
      if (!b.isEmpty()) props.push({ name: o.userData.prop, box: b.expandByScalar(-0.015) });
    }
  });
  const overlaps: string[] = [];
  for (let i = 0; i < props.length; i++)
    for (let j = i + 1; j < props.length; j++) if (props[i].box.intersectsBox(props[j].box)) overlaps.push(`${props[i].name} x ${props[j].name}`);
  const walkable = (x: number, z: number) => x > BOUNDS[0] && x < BOUNDS[2] && z > BOUNDS[1] && z < BOUNDS[3];
  const covered = (x: number, z: number) => data.boxes.some((b) => inBox(x, z, b, 0.05));
  const uncovered = props
    .filter(({ name, box }) => !name.startsWith("wall") && box.min.y < 0.3)
    .filter(({ box }) => {
      const pts: [number, number][] = [];
      for (let i = 0; i <= 4; i++) for (let k = 0; k <= 4; k++) pts.push([box.min.x + ((box.max.x - box.min.x) * i) / 4, box.min.z + ((box.max.z - box.min.z) * k) / 4]);
      return pts.some(([x, z]) => walkable(x, z) && !covered(x, z));
    })
    .map((p) => p.name);
  const spots: string[] = [];
  for (const s of data.spots)
    for (const [label, [x, z]] of [["stand", s.stand], ["partner", s.partner]] as const)
      if (data.boxes.some((b) => inBox(x, z, b, BODY - 0.02))) spots.push(`${s.id} ${label} inside a box`);
  // the host may have its own collision box (so you can't walk through them), but must not stand in a prop
  const [hx, , hz] = data.host.pos;
  const hostBox = new THREE.Box3(new THREE.Vector3(hx - 0.3, 0.05, hz - 0.3), new THREE.Vector3(hx + 0.3, 1.8, hz + 0.3));
  for (const p of props) if (!p.name.startsWith("wall") && p.box.intersectsBox(hostBox)) spots.push(`host stands in ${p.name}`);
  const ok = !overlaps.length && !uncovered.length && !spots.length;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${room}: ${props.length} props${overlaps.length ? `\n     overlaps: ${overlaps.join("; ")}` : ""}${uncovered.length ? `\n     uncovered: ${uncovered.join(", ")}` : ""}${spots.length ? `\n     spots: ${spots.join("; ")}` : ""}`);
  await r.unmount();
}
process.exit(failed ? 1 : 0);
}
main();
