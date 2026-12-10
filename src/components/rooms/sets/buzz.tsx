"use client";

import "../../world/Stage"; // registers <roundedBoxGeometry>
import { useRef } from "react";
import type { Group } from "three";
import { useFrame } from "@react-three/fiber";
import { P } from "../../world/P";
import { INK, toon } from "../../world/toon";
import { Prop, Shell } from "./Shell";

/* Shared prop kit (same helpers in each set file). */

type V3 = [number, number, number];
const CREAM = "#fbfaf5";
const WHITE = "#ffffff";
const MINT = "#a6e3d3";
const SKY = "#a9d8e6";
const BUTTER = "#fbe38a";
const BLUSH = "#f6a6a6";
const RED = "#c9403a";
const STEEL = "#c0c6cf";
const LEAF = "#8fd1a6";
const WZ = -4.6; // back wall face
const ORANGE = "#ffb27a";
const NAVY = "#2b3a55";

function Bx({ p, s, c, l = 0.02, r, rot }: { p: V3; s: V3; c: string; l?: number; r?: number; rot?: V3 }) {
  return (
    <P color={c} position={p} rotation={rot} line={l}>
      {r ? <roundedBoxGeometry args={[s[0], s[1], s[2], 3, Math.min(r, s[0] / 2.1, s[1] / 2.1, s[2] / 2.1)]} /> : <boxGeometry args={s} />}
    </P>
  );
}
function Cy({ p, r, h, c, l = 0.02, rot }: { p: V3; r: number; h: number; c: string; l?: number; rot?: V3 }) {
  return (
    <P color={c} position={p} rotation={rot} line={l}>
      <cylinderGeometry args={[r, r, h, 14]} />
    </P>
  );
}
function Ball({ p, r, c, l = 0.02, sc }: { p: V3; r: number; c: string; l?: number; sc?: V3 }) {
  return (
    <P color={c} position={p} scale={sc} line={l}>
      <sphereGeometry args={[r, 14, 10]} />
    </P>
  );
}
/** flat unlined decal / small detail */
function Dec({ p, s, c, rot, glow }: { p: V3; s: V3; c: string; rot?: V3; glow?: boolean }) {
  return (
    <mesh position={p} rotation={rot} material={toon(c, glow ? c : undefined)}>
      <boxGeometry args={s} />
    </mesh>
  );
}
function Ecg({ w, h, p, c = MINT, t = 0.014 }: { w: number; h: number; p: V3; c?: string; t?: number }) {
  const pts: [number, number][] = [[-0.45, 0], [-0.3, 0], [-0.24, 0.2], [-0.18, -0.15], [-0.1, 0], [0, 0], [0.05, 0.42], [0.1, -0.3], [0.15, 0], [0.3, 0], [0.35, 0.16], [0.42, 0]];
  return (
    <group position={p}>
      {pts.slice(1).map(([x, y], i) => {
        const [x0, y0] = pts[i];
        const dx = (x - x0) * w;
        const dy = (y - y0) * h;
        return (
          <mesh key={i} position={[((x + x0) / 2) * w, ((y + y0) / 2) * h, 0]} rotation={[0, 0, Math.atan2(dy, dx)]} material={toon(c, c)}>
            <boxGeometry args={[Math.hypot(dx, dy) + t, t, t]} />
          </mesh>
        );
      })}
    </group>
  );
}
function Plant({ name, x, z }: { name: string; x: number; z: number }) {
  // AABB x +-0.42, z +-0.42, y 0..1.35
  return (
    <Prop name={name} position={[x, 0, z]}>
      <Cy p={[0, 0.25, 0]} r={0.26} h={0.5} c={WHITE} />
      <Cy p={[0, 0.5, 0]} r={0.22} h={0.03} c="#6b5a48" l={0} />
      {([[0, 0.9, 0, 0.26], [0.17, 0.8, 0.08, 0.2], [-0.16, 0.85, -0.08, 0.21], [0.05, 1.12, -0.1, 0.18], [-0.1, 1.08, 0.12, 0.17]] as const).map(([px, py, pz, r], i) => (
        <Ball key={i} p={[px, py, pz]} r={r} c={LEAF} sc={[1, 1.25, 1]} />
      ))}
    </Prop>
  );
}
/** big flat floor decal (no collision, not measured) */
function Flat({ p, s, c }: { p: V3; s: V3; c: string }) {
  return (
    <mesh position={p} material={toon(c)} raycast={() => {}}>
      <boxGeometry args={s} />
    </mesh>
  );
}
function Pool({ x, z }: { x: number; z: number }) {
  return (
    <mesh position={[x, 0.014, z]} material={toon("#fff3e6")} raycast={() => {}}>
      <cylinderGeometry args={[0.78, 0.78, 0.006, 24]} />
    </mesh>
  );
}

/* podium: x +-0.475, z -0.325..+0.325 from (x,-1.3), y 0..1.13. The red buzzer dips when buzzAt is recent. */
function Podium({ name, x, tint, buzzAt }: { name: string; x: number; tint: string; buzzAt: number }) {
  const btn = useRef<Group>(null);
  useFrame(() => {
    if (!btn.current) return;
    const down = buzzAt > 0 && performance.now() - buzzAt < 300;
    btn.current.position.y = down ? 1.07 : 1.1;
  });
  return (
    <Prop name={name} position={[x, 0, -1.3]}>
      <Bx p={[0, 0.04, 0]} s={[0.95, 0.08, 0.65]} c={STEEL} l={0.015} />
      <Bx p={[0, 0.54, 0]} s={[0.8, 0.92, 0.5]} c={CREAM} r={0.03} />
      <Bx p={[0, 0.5, 0.255]} s={[0.64, 0.6, 0.02]} c={tint} l={0.012} />
      <Dec p={[0, 0.5, 0.268]} s={[0.4, 0.07, 0.006]} c={WHITE} />
      <Dec p={[0, 0.9, 0.262]} s={[0.7, 0.04, 0.01]} c={ORANGE} glow />
      <Bx p={[0, 1.03, 0]} s={[0.95, 0.06, 0.65]} c={tint} r={0.02} />
      <Cy p={[0, 1.075, 0]} r={0.14} h={0.03} c={STEEL} l={0.012} />
      <group ref={btn} position={[0, 1.1, 0]}>
        <Cy p={[0, 0, 0]} r={0.1} h={0.06} c={RED} l={0.015} />
      </group>
      <Ball p={[0.36, 1.1, -0.2]} r={0.04} c={BUTTER} l={0.01} />
      <Dec p={[-0.28, 1.07, -0.12]} s={[0.16, 0.012, 0.1]} c={WHITE} />
    </Prop>
  );
}

/* ECG scoreboard on the back wall: x +-2.7, z -4.6..-4.48, y 1.8..3.4 */
function Scoreboard() {
  return (
    <Prop name="scoreboard" position={[0, 2.6, WZ]}>
      <Bx p={[0, 0, 0.06]} s={[5.4, 1.6, 0.12]} c={STEEL} r={0.04} l={0.02} />
      <Bx p={[0, 0, 0.125]} s={[5.24, 1.44, 0.02]} c={INK} l={0.01} />
      {([[-1.7, SKY], [0, ORANGE], [1.7, BUTTER]] as const).map(([x, c]) => (
        <group key={x}>
          <Dec p={[x, 0.5, 0.14]} s={[1.3, 0.2, 0.01]} c={c} glow />
          <Dec p={[x, 0.22, 0.14]} s={[0.9, 0.08, 0.01]} c={MINT} glow />
          <Dec p={[x - 0.2, 0.06, 0.14]} s={[0.5, 0.08, 0.01]} c={MINT} glow />
        </group>
      ))}
      <Ecg w={4.8} h={0.6} p={[0, -0.4, 0.15]} t={0.022} />
    </Prop>
  );
}

/* stage lights: bar at y 3.95 on two wall arms, five cans angled down toward the podiums.
   x +-5.6, z -4.6..-3.78, y 3.52..3.99 */
function StageLights() {
  return (
    <Prop name="stage-lights">
      {[-5.4, 5.4].map((x) => (
        <Bx key={x} p={[x, 3.95, -4.32]} s={[0.07, 0.07, 0.56]} c={STEEL} l={0.012} />
      ))}
      <Bx p={[0, 3.95, -4.05]} s={[11.2, 0.07, 0.07]} c={STEEL} l={0.012} />
      {[-4, -2, 0, 2, 4].map((x) => (
        <group key={x}>
          <Bx p={[x, 3.86, -4.03]} s={[0.04, 0.18, 0.04]} c={STEEL} l={0.01} />
          <group position={[x, 3.72, -3.98]} rotation={[-0.7, 0, 0]}>
            <Cy p={[0, 0, 0]} r={0.13} h={0.3} c={NAVY} l={0.015} />
            <Cy p={[0, -0.155, 0]} r={0.1} h={0.02} c="#fff3b0" l={0} />
          </group>
        </group>
      ))}
    </Prop>
  );
}

function Speaker({ name, x }: { name: string; x: number }) {
  return (
    <Prop name={name} position={[x, 0, -4.25]}>
      <Bx p={[0, 0.6, 0]} s={[0.8, 1.2, 0.6]} c={NAVY} r={0.03} />
      <Cy p={[0, 0.35, 0.31]} r={0.22} h={0.04} c={STEEL} l={0.012} rot={[Math.PI / 2, 0, 0]} />
      <Cy p={[0, 0.35, 0.335]} r={0.09} h={0.02} c={INK} l={0} rot={[Math.PI / 2, 0, 0]} />
      <Cy p={[0, 0.9, 0.31]} r={0.1} h={0.04} c={STEEL} l={0.012} rot={[Math.PI / 2, 0, 0]} />
    </Prop>
  );
}
function AudienceChair({ name, x, z }: { name: string; x: number; z: number }) {
  return (
    <Prop name={name} position={[x, 0, z]}>
      <Bx p={[0, 0.46, 0]} s={[0.46, 0.05, 0.44]} c={ORANGE} r={0.02} l={0.015} />
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cy key={`${sx}${sz}`} p={[sx * 0.19, 0.215, sz * 0.17]} r={0.02} h={0.43} c={STEEL} l={0.01} />))}
      <Bx p={[0, 0.72, 0.22]} s={[0.46, 0.38, 0.04]} c={ORANGE} r={0.02} l={0.015} />
    </Prop>
  );
}
/* water cooler: x 6.9..7.3, z -3.38..-3.02, y 0..1.27 */
function Cooler() {
  return (
    <Prop name="water-cooler" position={[7.1, 0, -3.2]}>
      <Bx p={[0, 0.42, 0]} s={[0.4, 0.84, 0.36]} c={CREAM} r={0.03} />
      <Cy p={[0, 1.05, 0]} r={0.15} h={0.42} c={SKY} />
      <Dec p={[-0.08, 0.7, 0.185]} s={[0.07, 0.04, 0.03]} c={SKY} glow />
      <Dec p={[0.08, 0.7, 0.185]} s={[0.07, 0.04, 0.03]} c={BLUSH} glow />
    </Prop>
  );
}
function SignBox({ name, x, c }: { name: string; x: number; c: string }) {
  return (
    <Prop name={name} position={[x, 3.0, WZ]}>
      <Bx p={[0, 0, 0.05]} s={[1.3, 0.45, 0.1]} c={c} r={0.03} l={0.015} />
      <Dec p={[0, 0, 0.105]} s={[0.9, 0.14, 0.008]} c={WHITE} />
      {[-0.55, 0.55].map((dx) => (
        <Ball key={dx} p={[dx, 0, 0.11]} r={0.04} c={CREAM} l={0} />
      ))}
    </Prop>
  );
}

export default function BuzzSet({ buzzAt = 0 }: { buzzAt?: number }) {
  const chairX = [-6.5, -5.3, 5.3, 6.5];
  return (
    <group>
      <Shell stripe="#ffb27a" />
      <Flat p={[0, 0.006, -1.4]} s={[9.2, 0.008, 3.7]} c={ORANGE} />
      <Flat p={[0, 0.008, -1.4]} s={[8.9, 0.008, 3.4]} c="#ffe6d2" />
      {[-2.4, 0, 2.4].map((x) => (
        <Pool key={x} x={x} z={-1.2} />
      ))}
      <Podium name="podium-l" x={-2.4} tint={SKY} buzzAt={0} />
      <Podium name="podium-c" x={0} tint={ORANGE} buzzAt={buzzAt} />
      <Podium name="podium-r" x={2.4} tint={BUTTER} buzzAt={0} />
      <Scoreboard />
      <StageLights />
      <SignBox name="sign-l" x={-5.6} c={ORANGE} />
      <SignBox name="sign-r" x={5.6} c={BUTTER} />
      <Speaker name="speaker-l" x={-6.8} />
      <Speaker name="speaker-r" x={6.8} />
      {chairX.flatMap((x) => [0.7, 1.9].map((z) => <AudienceChair key={`${x}${z}`} name={`chair-${x}-${z}`} x={x} z={z} />))}
      <Cooler />
      <Plant name="plant" x={-7.0} z={-2.9} />
    </group>
  );
}
