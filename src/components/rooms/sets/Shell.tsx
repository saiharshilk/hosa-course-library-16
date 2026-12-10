"use client";

import { P } from "../../world/P";
import { toon } from "../../world/toon";
import { ROOM } from "../types";

/* The room every set sits in: pale sage vinyl floor with tile lines, a back wall with a mint
   baseboard and the room's wayfinding stripe at hand height, and low side walls.
   Wall faces: back wall inner face at z = ROOM.z0 (-4.6), side wall inner faces at x = +-8.
   Anything mounted on a wall must sit in front of those faces. */

const FLOOR = "#e9ece8";
const LINE = "#dde2de";
const WALL = "#f4f6f5";
const MINT = "#cfe6e1";

export function Shell({ stripe, wall = WALL }: { stripe: string; wall?: string }) {
  const w = ROOM.x1 - ROOM.x0;
  const d = ROOM.z1 - ROOM.z0;
  const cz = (ROOM.z0 + ROOM.z1) / 2;
  const lines: number[] = [];
  for (let x = ROOM.x0 + 1; x < ROOM.x1; x += 1) lines.push(x);
  const rows: number[] = [];
  for (let z = ROOM.z0 + 1; z < ROOM.z1; z += 1) rows.push(z);
  return (
    <group>
      {/* floor slab: top face at y = 0 */}
      <mesh position={[0, -0.1, cz]} receiveShadow material={toon(FLOOR)} userData={{ prop: "wall-floor" }}>
        <boxGeometry args={[w, 0.2, d]} />
      </mesh>
      {/* tile lines, a hair above the floor (no z-fighting) */}
      {lines.map((x) => (
        <mesh key={`x${x}`} position={[x, 0.004, cz]} rotation={[-Math.PI / 2, 0, 0]} material={toon(LINE)} raycast={() => {}}>
          <planeGeometry args={[0.03, d]} />
        </mesh>
      ))}
      {rows.map((z) => (
        <mesh key={`z${z}`} position={[0, 0.005, z]} rotation={[-Math.PI / 2, 0, 0]} material={toon(LINE)} raycast={() => {}}>
          <planeGeometry args={[w, 0.03]} />
        </mesh>
      ))}
      {/* back wall */}
      <group userData={{ prop: "wall-back" }}>
        <P color={wall} position={[0, ROOM.h / 2, ROOM.z0 - 0.15]} line={0.02}>
          <boxGeometry args={[w + 0.6, ROOM.h, 0.3]} />
        </P>
      </group>
      <mesh position={[0, 0.11, ROOM.z0 + 0.02]} material={toon(MINT)} raycast={() => {}}>
        <boxGeometry args={[w, 0.22, 0.04]} />
      </mesh>
      <mesh position={[0, 1.05, ROOM.z0 + 0.012]} material={toon(stripe)} raycast={() => {}}>
        <boxGeometry args={[w, 0.12, 0.024]} />
      </mesh>
      {/* side walls (low in the overview; the Enclosure raises them in close views) */}
      {[ROOM.x0 - 0.15, ROOM.x1 + 0.15].map((x, i) => (
        <group key={x} userData={{ prop: i ? "wall-right" : "wall-left" }}>
          <P color={wall} position={[x, 1.4, cz]} line={0.02}>
            <boxGeometry args={[0.3, 2.8, d]} />
          </P>
        </group>
      ))}
      {[ROOM.x0 + 0.02, ROOM.x1 - 0.02].map((x) => (
        <group key={`b${x}`}>
          <mesh position={[x, 0.11, cz]} material={toon(MINT)} raycast={() => {}}>
            <boxGeometry args={[0.04, 0.22, d]} />
          </mesh>
          <mesh position={[x, 1.05, cz]} material={toon(stripe)} raycast={() => {}}>
            <boxGeometry args={[0.024, 0.12, d]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Wrap a prop so the overlap check measures it: <Prop name="bed" position={...}>...</Prop> */
export function Prop({ name, children, ...rest }: { name: string; children: React.ReactNode } & React.ComponentProps<"group">) {
  return (
    <group userData={{ prop: name }} {...rest}>
      {children}
    </group>
  );
}
