"use client";

import "../../world/Stage"; // registers <roundedBoxGeometry>
import { P } from "../../world/P";
import { INK, toon } from "../../world/toon";
import { Prop, Shell } from "./Shell";

/* Skills Lab. Every Prop below lists its world AABB (x, z, y). Props never share floor space. */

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

/* exam table: x -3.2..-1.2, z -2.55..-1.85, y 0..1.01 */
function ExamTable() {
  return (
    <Prop name="exam-table" position={[-2.2, 0, -2.2]}>
      <Bx p={[0, 0.04, 0]} s={[1.3, 0.08, 0.5]} c={STEEL} />
      <Bx p={[0, 0.4, 0]} s={[0.8, 0.64, 0.4]} c={CREAM} r={0.04} />
      <Bx p={[0, 0.78, 0]} s={[2.0, 0.12, 0.7]} c={SKY} r={0.04} />
      <Cy p={[-0.9, 0.93, 0]} r={0.075} h={0.64} c={WHITE} rot={[Math.PI / 2, 0, 0]} />
      <Bx p={[-0.58, 0.89, 0]} s={[0.38, 0.1, 0.5]} c={CREAM} r={0.04} />
      <Dec p={[0.3, 0.846, 0]} s={[1.4, 0.012, 0.62]} c={WHITE} />
      <Dec p={[0.3, 0.853, 0.18]} s={[1.4, 0.004, 0.012]} c={SKY} />
    </Prop>
  );
}

/* curtain on ceiling track: x -5.03..-0.17, z -3.73..-3.57, y 0.45..3.16 */
function Curtain() {
  const xs = Array.from({ length: 12 }, (_, i) => -2.2 + i * 0.4);
  return (
    <Prop name="curtain" position={[-2.6, 0, -3.65]}>
      <Bx p={[0, 3.0, 0]} s={[4.8, 0.05, 0.06]} c={STEEL} />
      {[-2.2, 0, 2.2].map((x) => (
        <Cy key={x} p={[x, 3.08, 0]} r={0.015} h={0.16} c={STEEL} l={0} />
      ))}
      {xs.map((x, i) => (
        <Bx key={i} p={[x, 1.675, i % 2 ? 0.03 : -0.03]} s={[0.4, 2.45, 0.1]} c={i % 2 ? MINT : "#c4eee2"} l={0.012} />
      ))}
    </Prop>
  );
}

/* instrument tray stand: x -0.65..-0.05, z -2.2..-1.8, y 0..1.04 */
function TrayStand() {
  return (
    <Prop name="tray-stand" position={[-0.35, 0, -2.0]}>
      <Cy p={[0, 0.03, 0]} r={0.2} h={0.05} c={STEEL} />
      <Cy p={[0, 0.45, 0]} r={0.025} h={0.8} c={STEEL} l={0.012} />
      <Bx p={[0, 0.9, 0]} s={[0.6, 0.04, 0.4]} c={STEEL} />
      <Bx p={[0, 0.935, 0.19]} s={[0.6, 0.03, 0.02]} c={STEEL} l={0.01} />
      <Bx p={[-0.18, 0.95, 0]} s={[0.2, 0.03, 0.12]} c={WHITE} />
      <Bx p={[0.02, 0.935, 0.05]} s={[0.22, 0.012, 0.014]} c={INK} l={0} rot={[0, 0.3, 0]} />
      <Bx p={[0.1, 0.935, -0.07]} s={[0.2, 0.012, 0.014]} c={INK} l={0} rot={[0, -0.2, 0]} />
      <Ball p={[0.22, 0.95, 0.04]} r={0.04} c={BLUSH} l={0.012} />
    </Prop>
  );
}

/* supply cart: x 2.65..3.75, z -2.53..-1.87, y 0..1.08 */
function Cart() {
  return (
    <Prop name="supply-cart" position={[3.2, 0, -2.2]}>
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cy key={`${sx}${sz}`} p={[sx * 0.5, 0.5, sz * 0.27]} r={0.022} h={0.8} c={STEEL} l={0.01} />))}
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cy key={`w${sx}${sz}`} p={[sx * 0.5, 0.06, sz * 0.27]} r={0.06} h={0.05} c={INK} l={0} rot={[0, 0, Math.PI / 2]} />))}
      <Bx p={[0, 0.16, 0]} s={[1.04, 0.04, 0.58]} c={STEEL} l={0.015} />
      <Bx p={[-0.25, 0.27, 0]} s={[0.4, 0.18, 0.3]} c={SKY} r={0.02} />
      <Bx p={[0.25, 0.27, 0]} s={[0.4, 0.18, 0.3]} c={BUTTER} r={0.02} />
      <Bx p={[0, 0.62, 0]} s={[1.0, 0.4, 0.56]} c={CREAM} r={0.02} />
      {([[0.5, MINT], [0.62, SKY], [0.74, BLUSH]] as const).map(([y, c]) => (
        <group key={y}>
          <Bx p={[0, y, 0.285]} s={[0.92, 0.11, 0.02]} c={c} l={0.012} />
          <Dec p={[0, y, 0.3]} s={[0.24, 0.025, 0.02]} c={INK} />
        </group>
      ))}
      <Bx p={[0, 0.85, 0]} s={[1.1, 0.05, 0.66]} c={STEEL} l={0.015} />
      <Dec p={[0, 0.8, 0.335]} s={[1.1, 0.03, 0.01]} c={RED} />
      <Bx p={[-0.3, 0.935, 0]} s={[0.24, 0.12, 0.16]} c={MINT} r={0.02} />
      <Dec p={[-0.3, 0.945, 0.082]} s={[0.12, 0.03, 0.006]} c={INK} />
      <Bx p={[0.02, 0.9, 0.05]} s={[0.2, 0.04, 0.16]} c={WHITE} />
      <Cy p={[0.28, 0.975, -0.05]} r={0.05} h={0.2} c={SKY} />
      <Cy p={[0.28, 1.09, -0.05]} r={0.025} h={0.04} c={RED} l={0.01} />
    </Prop>
  );
}

/* evaluator's desk: x 4.7..6.5, z -3.35..-2.55, y 0..1.06 */
function EvalDesk() {
  return (
    <Prop name="evaluator-desk" position={[5.6, 0, -2.95]}>
      <Bx p={[0, 0.75, 0]} s={[1.8, 0.06, 0.8]} c={WOOD} r={0.02} />
      {[-0.84, 0.84].map((x) => (
        <Bx key={x} p={[x, 0.37, 0]} s={[0.06, 0.7, 0.7]} c={SKY} />
      ))}
      <Bx p={[0, 0.4, 0.32]} s={[1.6, 0.5, 0.04]} c={MINT} />
      <Bx p={[-0.45, 0.8, -0.08]} s={[0.4, 0.02, 0.28]} c={STEEL} l={0.012} />
      <Bx p={[-0.45, 0.93, -0.22]} s={[0.4, 0.26, 0.02]} c={STEEL} l={0.012} rot={[-0.25, 0, 0]} />
      <Dec p={[-0.45, 0.93, -0.205]} s={[0.34, 0.2, 0.005]} c={INK} rot={[-0.25, 0, 0]} />
      <Bx p={[0.3, 0.79, 0.1]} s={[0.3, 0.015, 0.22]} c={BUTTER} l={0.012} rot={[0, 0.2, 0]} />
      <Dec p={[0.3, 0.8, 0.1]} s={[0.24, 0.006, 0.17]} c={WHITE} rot={[0, 0.2, 0]} />
      <Cy p={[0.7, 0.84, -0.22]} r={0.05} h={0.1} c={SKY} />
      <Bx p={[0, 0.81, 0.3]} s={[0.3, 0.06, 0.02]} c={SKY} l={0.012} />
      <Bx p={[-0.05, 0.795, 0.12]} s={[0.22, 0.03, 0.16]} c={WHITE} l={0.012} />
      <Cy p={[0.65, 0.795, 0.15]} r={0.05} h={0.02} c={STEEL} l={0.012} />
    </Prop>
  );
}

/* wall items (all in front of z -4.6 or the left wall at x -8) */
function Sanitiser() {
  return (
    <Prop name="sanitiser" position={[4.2, 1.35, WZ]}>
      <Bx p={[0, 0, 0.02]} s={[0.2, 0.4, 0.04]} c={WHITE} l={0.012} />
      <Bx p={[0, -0.02, 0.09]} s={[0.15, 0.3, 0.1]} c={MINT} r={0.03} l={0.012} />
      <Bx p={[0, 0.13, 0.17]} s={[0.05, 0.03, 0.08]} c={BLUSH} l={0.01} />
    </Prop>
  );
}
function GloveShelf() {
  return (
    <Prop name="glove-shelf" position={[-6.85, 1.5, WZ]}>
      <Bx p={[0, 0, 0.15]} s={[1.1, 0.05, 0.3]} c={WOOD} l={0.015} />
      {[-0.45, 0.45].map((x) => (
        <Bx key={x} p={[x, -0.1, 0.13]} s={[0.04, 0.16, 0.26]} c={STEEL} l={0.01} />
      ))}
      {([[-0.33, MINT], [0.0, SKY], [0.33, BLUSH]] as const).map(([x, c]) => (
        <group key={x}>
          <Bx p={[x, 0.095, 0.15]} s={[0.3, 0.14, 0.2]} c={c} r={0.015} l={0.012} />
          <Dec p={[x, 0.1, 0.252]} s={[0.14, 0.03, 0.005]} c={INK} />
        </group>
      ))}
    </Prop>
  );
}
function BpCuff() {
  return (
    <Prop name="bp-cuff" position={[-5.6, 1.65, WZ]}>
      <Bx p={[0, 0, 0.02]} s={[0.5, 0.5, 0.04]} c={CREAM} l={0.012} />
      <Cy p={[-0.1, 0.08, 0.1]} r={0.12} h={0.1} c={WHITE} rot={[Math.PI / 2, 0, 0]} l={0.012} />
      <Dec p={[-0.1, 0.08, 0.155]} s={[0.012, 0.09, 0.006]} c={RED} rot={[0, 0, 0.6]} />
      <Cy p={[0.1, -0.1, 0.1]} r={0.1} h={0.2} c={SKY} rot={[0, 0, Math.PI / 2]} l={0.012} />
      <Ball p={[0.15, 0.12, 0.1]} r={0.05} c={BLUSH} l={0.012} />
    </Prop>
  );
}
function Poster() {
  return (
    <Prop name="anatomy-poster" position={[5.6, 2.8, WZ + 0.08]}>
      <Bx p={[0, 0, 0.015]} s={[0.9, 1.2, 0.03]} c={CREAM} l={0.012} />
      <Ball p={[-0.07, 0.2, 0.05]} r={0.12} c={RED} l={0.01} />
      <Ball p={[0.07, 0.2, 0.05]} r={0.12} c={RED} l={0.01} />
      <Bx p={[0, 0.07, 0.05]} s={[0.2, 0.2, 0.05]} c={RED} l={0.01} rot={[0, 0, Math.PI / 4]} />
      <Ball p={[-0.22, -0.28, 0.05]} r={0.13} c={SKY} l={0.01} sc={[0.8, 1.4, 0.4]} />
      <Ball p={[0.22, -0.28, 0.05]} r={0.13} c={SKY} l={0.01} sc={[0.8, 1.4, 0.4]} />
    </Prop>
  );
}
function FirstAid() {
  // on the left wall (x -8), box depth 0.14 toward +x
  return (
    <Prop name="first-aid" position={[-7.99, 1.7, -3.0]} rotation={[0, Math.PI / 2, 0]}>
      <Bx p={[0, 0, 0.07]} s={[0.5, 0.4, 0.14]} c={WHITE} r={0.03} l={0.015} />
      <Dec p={[0, 0, 0.145]} s={[0.22, 0.07, 0.01]} c={RED} />
      <Dec p={[0, 0, 0.145]} s={[0.07, 0.22, 0.01]} c={RED} />
    </Prop>
  );
}
function EyeChart() {
  return (
    <Prop name="eye-chart" position={[7.99, 1.9, -1.6]} rotation={[0, -Math.PI / 2, 0]}>
      <Bx p={[0, 0, 0.02]} s={[0.5, 0.9, 0.04]} c={CREAM} l={0.012} />
      {[0.3, 0.14, 0.0, -0.12, -0.23, -0.32].map((y, i) => (
        <Dec key={i} p={[0, y, 0.045]} s={[0.34 - i * 0.045, 0.05 - i * 0.006, 0.006]} c={INK} />
      ))}
    </Prop>
  );
}

/* sharps bin: x -7.1..-6.7, z -4.0..-3.6, y 0..0.62 */
function SharpsBin() {
  return (
    <Prop name="sharps-bin" position={[-6.9, 0, -3.8]}>
      <Cy p={[0, 0.25, 0]} r={0.2} h={0.5} c={RED} />
      <Cy p={[0, 0.55, 0]} r={0.21} h={0.1} c={BUTTER} />
      <Dec p={[0, 0.61, 0.04]} s={[0.18, 0.012, 0.04]} c={INK} />
    </Prop>
  );
}
/* weight scale: x -7.15..-6.65, z -2.4..-2.0, y 0..1.12 */
function Scale() {
  return (
    <Prop name="weight-scale" position={[-6.9, 0, -2.2]}>
      <Bx p={[0, 0.04, 0.04]} s={[0.5, 0.06, 0.36]} c={STEEL} r={0.02} />
      <Dec p={[0, 0.075, 0.04]} s={[0.4, 0.006, 0.26]} c={INK} />
      <Bx p={[0, 0.55, -0.13]} s={[0.08, 1.0, 0.06]} c={STEEL} l={0.012} />
      <Bx p={[0, 1.05, -0.12]} s={[0.26, 0.14, 0.1]} c={CREAM} r={0.02} l={0.012} />
      <Dec p={[0, 1.05, -0.068]} s={[0.18, 0.07, 0.006]} c={INK} />
      <Dec p={[0, 1.05, -0.064]} s={[0.1, 0.02, 0.006]} c={MINT} glow />
    </Prop>
  );
}

export default function SkillsSet() {
  return (
    <group>
      <Shell stripe="#f6a6a6" />
      <ExamTable />
      <Curtain />
      <TrayStand />
      <Cart />
      <EvalDesk />
      <WallEcg name="ecg-timer" x={1.4} y={2.4} w={1.5} h={0.9} />
      <Sanitiser />
      <GloveShelf />
      <BpCuff />
      <Poster />
      <FirstAid />
      <EyeChart />
      <WallClock name="clock" x={-2.6} y={3.8} />
      <SharpsBin />
      <Scale />
      <Plant name="plant-l" x={-7.1} z={-0.2} />
      <Plant name="plant-r" x={7.2} z={0.7} />
    </group>
  );
}
