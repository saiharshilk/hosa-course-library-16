"use client";

import { P } from "../P";
import { INK, toon } from "../toon";
import type { Room, RoomId } from "@/lib/rooms";
import { Cross, RB } from "./kit";
import { SIGN } from "./layout";

const CREAM = "#fbfaf5";
const STEEL = "#c0c6cf";
const CORAL = "#c9403a";
const SKY = "#a9d8e6";
const BUTTER = "#fbe38a";

/* Room icons for the signs: primitives only. Every part is at most 0.08 deep and centred on z = 0,
   so the icon sits on the sign plate (the group is placed with its back on the plate). */

function Icon({ id, color }: { id: RoomId; color: string }) {
  return (
    <group>
      {id === "skills" && (
        <>
          <P color={INK} position={[0, 0.1, 0]} rotation={[0, 0, Math.PI]} line={0.02}>
            <torusGeometry args={[0.2, 0.03, 6, 16, Math.PI]} />
          </P>
          {[-1, 1].map((s) => (
            <P key={s} color={STEEL} position={[s * 0.2, 0.1, 0]} line={0.015}>
              <sphereGeometry args={[0.05, 10, 8]} />
            </P>
          ))}
          <P color={STEEL} position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]} line={0.02}>
            <cylinderGeometry args={[0.09, 0.09, 0.06, 16]} />
          </P>
        </>
      )}
      {id === "exam" && (
        <>
          <P color={CREAM} line={0.03}>
            <boxGeometry args={[0.46, 0.6, 0.04]} />
          </P>
          {[0.15, 0.05, -0.05, -0.15].map((y, i) => (
            <mesh key={y} position={[i === 0 ? 0 : -0.03, y, 0.025]} material={toon(INK)}>
              <boxGeometry args={[i === 0 ? 0.3 : 0.26, 0.03, 0.01]} />
            </mesh>
          ))}
          <P color={BUTTER} position={[0.2, -0.12, 0.04]} rotation={[0, 0, 0.7]} line={0.015}>
            <boxGeometry args={[0.04, 0.34, 0.03]} />
          </P>
        </>
      )}
      {id === "ward" && (
        <>
          <RB size={[0.62, 0.1, 0.26]} r={0.03} color={SKY} position={[0.02, -0.04, 0]} line={0.02} />
          <RB size={[0.66, 0.04, 0.28]} r={0.01} color={INK} position={[0, -0.12, 0]} line={0} />
          <RB size={[0.05, 0.32, 0.28]} r={0.02} color={STEEL} position={[-0.33, 0.02, 0]} line={0.015} />
          <RB size={[0.05, 0.18, 0.28]} r={0.02} color={STEEL} position={[0.33, -0.05, 0]} line={0.015} />
          <RB size={[0.16, 0.07, 0.18]} r={0.03} color={CREAM} position={[-0.2, 0.04, 0]} line={0.015} />
        </>
      )}
      {id === "buzz" && (
        <>
          <P color={CREAM} position={[0, -0.12, 0]} line={0.03}>
            <cylinderGeometry args={[0.32, 0.36, 0.14, 20]} />
          </P>
          <P color={CORAL} position={[0, -0.05, 0]} line={0.03}>
            <sphereGeometry args={[0.22, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </P>
        </>
      )}
      {id === "nook" &&
        [0, 1, 2].map((i) => (
          <P key={i} color={i === 1 ? CREAM : color} position={[(i - 1) * 0.2, 0, 0.005 * i]} rotation={[0, 0, (1 - i) * 0.22]} line={0.02}>
            <boxGeometry args={[0.3, 0.44, 0.02]} />
          </P>
        ))}
      {id === "supply" && (
        <>
          <RB size={[0.52, 0.4, 0.1]} r={0.05} color={CREAM} line={0.03} />
          <RB size={[0.2, 0.06, 0.06]} r={0.02} color={STEEL} position={[0, 0.23, 0]} line={0.015} />
          <group position={[0, 0, 0.055]}>
            <Cross size={0.26} t={0.09} color={CORAL} />
          </group>
        </>
      )}
      {id === "library" && (
        <>
          <P color={CORAL} rotation={[0, 0, 0.12]} position={[-0.17, 0, 0]} line={0.025}>
            <boxGeometry args={[0.3, 0.44, 0.06]} />
          </P>
          <P color={CREAM} rotation={[0, 0, -0.12]} position={[0.17, 0, 0]} line={0.025}>
            <boxGeometry args={[0.3, 0.44, 0.06]} />
          </P>
        </>
      )}
      {id === "trophy" && (
        <>
          <P color="#f7c948" emissive="#f7c948" position={[0, 0.08, 0]} line={0.025}>
            <cylinderGeometry args={[0.22, 0.1, 0.32, 14]} />
          </P>
          <P color="#f7c948" position={[0, -0.17, 0]} line={0.02}>
            <cylinderGeometry args={[0.04, 0.07, 0.16, 8]} />
          </P>
          <P color="#8f5f40" position={[0, -0.28, 0]} line={0.02}>
            <boxGeometry args={[0.34, 0.08, 0.1]} />
          </P>
        </>
      )}
    </group>
  );
}

/** One door off the corridor: casing, a coloured slab with a narrow window strip, a lever handle,
    and a sign above with the room's icon. The group sits on the back wall (z = -4.98). */
export function Door({ room }: { room: Room }) {
  const half = SIGN.w / 2;
  return (
    <group position={[room.x, 0, -4.98]}>
      {/* casing, pediment and recess */}
      <RB size={[1.8, 2.72, 0.16]} r={0.05} color={CREAM} position={[0, 1.36, 0]} line={0.04} />
      <RB size={[2.0, 0.16, 0.24]} r={0.05} color={CREAM} position={[0, 2.74, 0.02]} line={0.03} />
      <RB size={[1.9, 0.07, 0.28]} r={0.025} color="#cddbd0" position={[0, 2.62, 0.02]} line={0} />
      <RB size={[1.46, 2.5, 0.1]} r={0.03} color="#5d6b7d" position={[0, 1.25, 0.06]} line={0} />
      {/* door slab */}
      <RB size={[1.36, 2.42, 0.08]} r={0.05} color={room.color} position={[0, 1.21, 0.11]} line={0.03} />
      {/* narrow window strip, with a steel frame */}
      <RB size={[0.26, 1.1, 0.02]} r={0.02} color={STEEL} position={[-0.42, 1.55, 0.16]} line={0.015} />
      <RB size={[0.18, 1.0, 0.02]} r={0.01} color="#d6f3fa" emissive="#bfe8f2" position={[-0.42, 1.55, 0.175]} line={0} />
      {/* lever handle and kick plate */}
      <RB size={[0.07, 0.16, 0.03]} r={0.015} color={STEEL} position={[0.5, 1.1, 0.165]} line={0.012} />
      <RB size={[0.16, 0.04, 0.05]} r={0.015} color={STEEL} position={[0.46, 1.1, 0.2]} line={0.012} />
      <RB size={[1.2, 0.24, 0.02]} r={0.01} color={STEEL} position={[0, 0.2, 0.16]} line={0.01} />
      {/* sign board with the room's icon */}
      <RB size={[SIGN.w, SIGN.h, 0.1]} r={0.08} color={CREAM} position={[0, SIGN.y, 0.04]} line={0.04} />
      <RB size={[SIGN.w - 0.14, SIGN.h - 0.14, 0.04]} r={0.06} color={room.color} position={[0, SIGN.y, 0.1]} line={0} />
      <group position={[0, SIGN.y, 0.16]}>
        <Icon id={room.id} color={room.color} />
      </group>
      {/* two little hangers tie the sign to the pediment */}
      {[-half + 0.2, half - 0.2].map((x) => (
        <mesh key={x} position={[x, 2.84, 0.04]} material={toon(STEEL)} raycast={() => {}}>
          <boxGeometry args={[0.05, 0.06, 0.06]} />
        </mesh>
      ))}
    </group>
  );
}
