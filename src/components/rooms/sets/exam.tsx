"use client";

import "../../world/Stage"; // registers <roundedBoxGeometry>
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
const WOOD = "#f1e4c8";
const WZ = -4.6; // back wall face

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
function WallClock({ name, x, y, r = 0.3 }: { name: string; x: number; y: number; r?: number }) {
  return (
    <Prop name={name} position={[x, y, WZ]}>
      <Cy p={[0, 0, 0.03]} r={r} h={0.06} c={CREAM} rot={[Math.PI / 2, 0, 0]} />
      <Dec p={[0, r * 0.25, 0.066]} s={[0.03, r * 0.55, 0.01]} c={INK} />
      <Dec p={[r * 0.2, 0.0, 0.066]} s={[r * 0.5, 0.025, 0.01]} c={INK} rot={[0, 0, 0.5]} />
      <Ball p={[0, 0, 0.07]} r={0.03} c={RED} l={0} />
    </Prop>
  );
}
function WallEcg({ name, x, y, w, h }: { name: string; x: number; y: number; w: number; h: number }) {
  // AABB x +-w/2, z -4.6..-4.49, y +-h/2
  return (
    <Prop name={name} position={[x, y, WZ]}>
      <Bx p={[0, 0, 0.05]} s={[w, h, 0.1]} c={CREAM} r={0.04} />
      <Bx p={[0, 0, 0.102]} s={[w - 0.14, h - 0.14, 0.02]} c={INK} l={0.01} />
      <Ecg w={w - 0.3} h={h - 0.3} p={[0, -0.12, 0.118]} />
      {[-0.32, -0.14, 0.14, 0.32].map((dx, i) => (
        <Dec key={i} p={[dx * (w / 1.5), h * 0.27, 0.118]} s={[0.1, 0.17, 0.01]} c={MINT} glow />
      ))}
      <Dec p={[0, h * 0.3, 0.118]} s={[0.035, 0.035, 0.01]} c={MINT} glow />
      <Dec p={[0, h * 0.22, 0.118]} s={[0.035, 0.035, 0.01]} c={MINT} glow />
    </Prop>
  );
}

/* student desk + tucked chair: x +-0.65, z -0.35..+0.80 from (x,z), y 0..0.92 */
function StudentDesk({ name, x, z, mat }: { name: string; x: number; z: number; mat: string }) {
  return (
    <Prop name={name} position={[x, 0, z]}>
      <Bx p={[0, 0.74, 0]} s={[1.3, 0.05, 0.7]} c={WOOD} r={0.015} />
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cy key={`${sx}${sz}`} p={[sx * 0.58, 0.36, sz * 0.28]} r={0.025} h={0.72} c={STEEL} l={0.01} />))}
      <Bx p={[0, 0.5, -0.3]} s={[1.1, 0.4, 0.03]} c={SKY} l={0.012} />
      <Dec p={[0, 0.768, 0.02]} s={[0.55, 0.006, 0.4]} c={mat} />
      <Dec p={[0, 0.774, 0.02]} s={[0.4, 0.006, 0.3]} c={WHITE} />
      <Cy p={[0.25, 0.785, 0.1]} r={0.008} h={0.16} c={BLUSH} l={0} rot={[0, 0, Math.PI / 2]} />
      <group position={[0, 0, 0.55]}>
        <Bx p={[0, 0.46, 0]} s={[0.46, 0.06, 0.44]} c={SKY} r={0.02} l={0.015} />
        {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cy key={`${sx}${sz}`} p={[sx * 0.19, 0.215, sz * 0.17]} r={0.02} h={0.43} c={STEEL} l={0.01} />))}
        <Bx p={[0, 0.72, 0.22]} s={[0.46, 0.4, 0.05]} c={SKY} r={0.02} l={0.015} />
      </group>
    </Prop>
  );
}

/* proctor's desk: x -1.0..1.0, z -3.4..-2.6, y 0..1.1 */
function ProctorDesk() {
  return (
    <Prop name="proctor-desk" position={[0, 0, -3.0]}>
      <Bx p={[0, 0.75, 0]} s={[2.0, 0.06, 0.8]} c={WOOD} r={0.02} />
      {[-0.94, 0.94].map((x) => (
        <Bx key={x} p={[x, 0.37, 0]} s={[0.06, 0.7, 0.7]} c={MINT} />
      ))}
      <Bx p={[0, 0.4, 0.32]} s={[1.8, 0.5, 0.04]} c={SKY} />
      <Bx p={[-0.55, 0.8, -0.08]} s={[0.4, 0.02, 0.28]} c={STEEL} l={0.012} />
      <Bx p={[-0.55, 0.93, -0.22]} s={[0.4, 0.26, 0.02]} c={STEEL} l={0.012} rot={[-0.25, 0, 0]} />
      <Dec p={[-0.55, 0.93, -0.205]} s={[0.34, 0.2, 0.005]} c={INK} rot={[-0.25, 0, 0]} />
      <Bx p={[0.45, 0.805, -0.05]} s={[0.3, 0.03, 0.22]} c={WHITE} l={0.012} />
      <Bx p={[0.45, 0.835, -0.05]} s={[0.3, 0.03, 0.22]} c={SKY} l={0.012} rot={[0, 0.15, 0]} />
      <Bx p={[0.45, 0.865, -0.05]} s={[0.3, 0.03, 0.22]} c={BLUSH} l={0.012} rot={[0, -0.1, 0]} />
      <Cy p={[0.12, 0.81, 0.05]} r={0.07} h={0.03} c={STEEL} l={0.012} />
      <Ball p={[0.12, 0.85, 0.05]} r={0.045} c={BUTTER} l={0.012} sc={[1, 0.8, 1]} />
      <Cy p={[0.85, 0.84, -0.25]} r={0.05} h={0.1} c={SKY} />
      <Bx p={[0, 0.81, 0.3]} s={[0.34, 0.06, 0.02]} c={BUTTER} l={0.012} />
      <Bx p={[-0.1, 0.795, 0.12]} s={[0.22, 0.03, 0.16]} c={WHITE} l={0.012} />
    </Prop>
  );
}

function Whiteboard() {
  return (
    <Prop name="whiteboard" position={[0, 2.75, WZ]}>
      <Bx p={[0, 0, 0.025]} s={[3.4, 1.5, 0.05]} c={STEEL} l={0.015} />
      <Dec p={[0, 0, 0.053]} s={[3.28, 1.38, 0.006]} c={WHITE} />
      {[0.4, 0.22, 0.04].map((y, i) => (
        <Dec key={y} p={[-0.9 + i * 0.1, y, 0.058]} s={[1.2 + i * 0.3, 0.05, 0.004]} c={i === 1 ? BLUSH : SKY} />
      ))}
      <Dec p={[1.0, 0.3, 0.058]} s={[0.7, 0.45, 0.004]} c={BUTTER} />
      <Bx p={[0, -0.76, 0.07]} s={[1.6, 0.03, 0.1]} c={STEEL} l={0.012} />
      {[-0.3, 0, 0.3].map((x, i) => (
        <Cy key={x} p={[x, -0.725, 0.07]} r={0.015} h={0.12} c={[RED, SKY, MINT][i]} l={0.008} rot={[0, 0, Math.PI / 2]} />
      ))}
    </Prop>
  );
}
function ExitDoor() {
  return (
    <Prop name="exit-door" position={[6.3, 0, WZ]}>
      <Bx p={[0, 1.2, 0.03]} s={[1.2, 2.4, 0.06]} c={STEEL} l={0.015} />
      <Bx p={[0, 1.15, 0.07]} s={[1.0, 2.3, 0.06]} c={MINT} l={0.015} />
      <Dec p={[0, 1.7, 0.103]} s={[0.18, 0.7, 0.006]} c={SKY} />
      <Bx p={[0, 1.0, 0.12]} s={[0.7, 0.05, 0.05]} c={STEEL} l={0.01} />
    </Prop>
  );
}
function ExitSign() {
  return (
    <Prop name="exit-sign" position={[6.3, 2.85, WZ]}>
      <Bx p={[0, 0, 0.04]} s={[0.7, 0.26, 0.08]} c={MINT} r={0.02} l={0.015} />
      {[-0.22, -0.07, 0.08, 0.23].map((x) => (
        <Dec key={x} p={[x, 0, 0.083]} s={[0.07, 0.14, 0.006]} c={INK} />
      ))}
    </Prop>
  );
}
function Poster({ name, pos, rot }: { name: string; pos: V3; rot?: V3 }) {
  return (
    <Prop name={name} position={pos} rotation={rot}>
      <Bx p={[0, 0, 0.015]} s={[0.9, 1.2, 0.03]} c={CREAM} l={0.012} />
      <Ball p={[-0.07, 0.2, 0.05]} r={0.12} c={RED} l={0.01} />
      <Ball p={[0.07, 0.2, 0.05]} r={0.12} c={RED} l={0.01} />
      <Bx p={[0, 0.07, 0.05]} s={[0.2, 0.2, 0.05]} c={RED} l={0.01} rot={[0, 0, Math.PI / 4]} />
      <Ball p={[-0.22, -0.28, 0.05]} r={0.13} c={SKY} l={0.01} sc={[0.8, 1.4, 0.4]} />
      <Ball p={[0.22, -0.28, 0.05]} r={0.13} c={SKY} l={0.01} sc={[0.8, 1.4, 0.4]} />
    </Prop>
  );
}
function Sanitiser({ pos, rot }: { pos: V3; rot?: V3 }) {
  return (
    <Prop name="sanitiser" position={pos} rotation={rot}>
      <Bx p={[0, 0, 0.02]} s={[0.2, 0.4, 0.04]} c={WHITE} l={0.012} />
      <Bx p={[0, -0.02, 0.09]} s={[0.15, 0.3, 0.1]} c={MINT} r={0.03} l={0.012} />
      <Bx p={[0, 0.13, 0.17]} s={[0.05, 0.03, 0.08]} c={BLUSH} l={0.01} />
    </Prop>
  );
}

/* bookshelf on the left wall: x -7.99..-7.53, z -3.8..-2.2, y 0..1.84 (built facing +z, turned to face +x) */
const BOOK_COLORS = [SKY, MINT, BLUSH, BUTTER, CREAM];
function Bookshelf() {
  return (
    <Prop name="bookshelf" position={[-7.99, 0, -3.0]} rotation={[0, Math.PI / 2, 0]}>
      <Bx p={[0, 0.9, 0.01]} s={[1.64, 1.8, 0.02]} c={CREAM} l={0.012} />
      {[-0.8, 0.8].map((x) => (
        <Bx key={x} p={[x, 0.9, 0.23]} s={[0.04, 1.8, 0.46]} c={WOOD} l={0.015} />
      ))}
      <Bx p={[0, 1.82, 0.23]} s={[1.64, 0.04, 0.46]} c={WOOD} l={0.015} />
      {[0.04, 0.5, 1.0, 1.5].map((y, r) => (
        <group key={y}>
          <Bx p={[0, y, 0.23]} s={[1.56, 0.04, 0.44]} c={WOOD} l={0.012} />
          {Array.from({ length: 13 }, (_, i) => (
            <Bx key={i} p={[-0.7 + i * 0.115, y + 0.02 + (0.2 + ((i * 5 + r) % 4) * 0.03) / 2, 0.23]} s={[0.07 + ((i * 7) % 3) * 0.012, 0.2 + ((i * 5 + r) % 4) * 0.03, 0.22]} c={BOOK_COLORS[(i + r) % 5]} l={0.01} />
          ))}
        </group>
      ))}
    </Prop>
  );
}
/* water cooler: x 7.3..7.7, z -1.18..-0.82, y 0..1.27 */
function Cooler() {
  return (
    <Prop name="water-cooler" position={[7.5, 0, -1.0]}>
      <Bx p={[0, 0.42, 0]} s={[0.4, 0.84, 0.36]} c={CREAM} r={0.03} />
      <Cy p={[0, 1.05, 0]} r={0.15} h={0.42} c={SKY} />
      <Dec p={[-0.08, 0.7, 0.185]} s={[0.07, 0.04, 0.03]} c={SKY} glow />
      <Dec p={[0.08, 0.7, 0.185]} s={[0.07, 0.04, 0.03]} c={BLUSH} glow />
      <Cy p={[0, 0.6, 0.12]} r={0.04} h={0.04} c={WHITE} l={0.01} />
    </Prop>
  );
}

export default function ExamSet() {
  const cols = [-5.4, -2.7, 2.7, 5.4];
  return (
    <group>
      <Shell stripe="#9fd6e8" />
      {cols.map((x, i) => (
        <StudentDesk key={`a${x}`} name={`desk-a${i}`} x={x} z={-1.2} mat={x === -2.7 ? MINT : x === 2.7 ? BUTTER : SKY} />
      ))}
      {cols.map((x, i) => (
        <StudentDesk key={`b${x}`} name={`desk-b${i}`} x={x} z={1.7} mat={SKY} />
      ))}
      <ProctorDesk />
      <Whiteboard />
      <WallClock name="clock" x={-3.8} y={3.7} />
      <WallEcg name="ecg-countdown" x={-5.4} y={2.4} w={1.4} h={0.9} />
      <ExitDoor />
      <ExitSign />
      <Bookshelf />
      <Cooler />
      <Poster name="poster-l" pos={[-7.93, 2.4, 0.5]} rot={[0, Math.PI / 2, 0]} />
      <Sanitiser pos={[7.99, 1.4, 1.6]} rot={[0, -Math.PI / 2, 0]} />
      <Plant name="plant-bl" x={-7.1} z={-1.2} />
      <Plant name="plant-br" x={7.2} z={-3.6} />
    </group>
  );
}
