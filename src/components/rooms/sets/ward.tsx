"use client";

import "../../world/Stage"; // registers <roundedBoxGeometry>
import { Character } from "../../world/Character";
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
/* Hospital bed, head to the back wall: local x +-0.52, z -1.09..+1.1, y 0..1.33. Bed A carries the patient. */
function Bed({ name, x, patient }: { name: string; x: number; patient?: boolean }) {
  return (
    <Prop name={name} position={[x, 0, -3.4]}>
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cy key={`${sx}${sz}`} p={[sx * 0.4, 0.195, sz * 0.93]} r={0.04} h={0.39} c={STEEL} l={0.012} />))}
      <Bx p={[0, 0.45, 0]} s={[0.9, 0.12, 2.0]} c={STEEL} l={0.015} />
      <Bx p={[0, 0.63, 0]} s={[0.86, 0.24, 1.9]} c={SKY} r={0.05} l={0.015} />
      <Bx p={[0, 0.95, -1.05]} s={[1.0, 0.7, 0.08]} c={MINT} r={0.03} l={0.015} />
      <Bx p={[0, 0.78, 1.04]} s={[1.0, 0.5, 0.06]} c={MINT} r={0.03} l={0.015} />
      <Bx p={[0, 0.82, -0.7]} s={[0.5, 0.12, 0.34]} c={CREAM} r={0.05} l={0.015} />
      {[-1, 1].map((sx) => (
        <group key={sx}>
          <Bx p={[sx * 0.49, 1.02, 0.1]} s={[0.04, 0.04, 1.2]} c={STEEL} l={0.01} />
          <Bx p={[sx * 0.49, 0.86, 0.1]} s={[0.04, 0.04, 1.2]} c={STEEL} l={0.01} />
          {[-0.5, -0.1, 0.3, 0.7].map((z) => (
            <Cy key={z} p={[sx * 0.49, 0.8, z]} r={0.018} h={0.4} c={STEEL} l={0.01} />
          ))}
        </group>
      ))}
      <Bx p={[0, 0.82, 1.09]} s={[0.3, 0.22, 0.02]} c={BUTTER} l={0.012} />
      <Dec p={[0, 0.82, 1.103]} s={[0.24, 0.16, 0.004]} c={WHITE} />
      {patient ? (
        <>
          {/* patient lying face up, head on the pillow, legs under the blanket */}
          <group position={[0, 1.06, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
            <Character color={SKY} costume="patient" />
          </group>
          <Bx p={[0, 0.98, 0.32]} s={[0.8, 0.46, 0.6]} c={MINT} r={0.05} l={0.015} />
        </>
      ) : (
        <Bx p={[0, 0.78, 0.35]} s={[0.8, 0.1, 1.0]} c={BLUSH} r={0.04} l={0.015} />
      )}
    </Prop>
  );
}

/* bedside monitor on a stand: x -3.65..-2.95, z -4.12..-3.68, y 0..1.62 */
function Monitor() {
  return (
    <Prop name="bedside-monitor" position={[-3.3, 0, -3.9]}>
      <Cy p={[0, 0.03, 0]} r={0.22} h={0.05} c={STEEL} />
      <Cy p={[0, 0.55, 0]} r={0.03} h={1.0} c={STEEL} l={0.012} />
      <Bx p={[0, 1.35, 0]} s={[0.7, 0.5, 0.12]} c={CREAM} r={0.03} />
      <Bx p={[0, 1.36, 0.065]} s={[0.6, 0.38, 0.02]} c={INK} l={0.01} />
      <Ecg w={0.55} h={0.32} p={[0, 1.34, 0.085]} t={0.012} />
      <Dec p={[0.22, 1.5, 0.085]} s={[0.1, 0.06, 0.008]} c={BLUSH} glow />
      <Dec p={[-0.22, 1.5, 0.085]} s={[0.1, 0.06, 0.008]} c={BUTTER} glow />
    </Prop>
  );
}

/* IV pole: x -6.15..-5.55, z -3.5..-2.9, y 0..2.1 */
function IvPole() {
  return (
    <Prop name="iv-pole" position={[-5.85, 0, -3.2]}>
      {[0, 1, 2].map((i) => (
        <Bx key={i} p={[0, 0.05, 0]} s={[0.56, 0.04, 0.06]} c={STEEL} l={0.012} rot={[0, (i * Math.PI) / 3, 0]} />
      ))}
      <Cy p={[0, 1.02, 0]} r={0.02} h={2.0} c={STEEL} l={0.012} />
      <Bx p={[0, 2.04, 0]} s={[0.4, 0.03, 0.03]} c={STEEL} l={0.01} />
      <Bx p={[0.14, 1.85, 0]} s={[0.18, 0.3, 0.06]} c="#d9eef5" r={0.03} l={0.012} />
      <Dec p={[0.14, 1.85, 0.034]} s={[0.14, 0.05, 0.004]} c={BUTTER} />
      <Cy p={[0.14, 1.55, 0]} r={0.008} h={0.3} c={WHITE} l={0} />
      <Cy p={[0.14, 1.38, 0]} r={0.03} h={0.1} c="#d9eef5" l={0.01} />
    </Prop>
  );
}

/* privacy curtain on a ceiling track, along z at x -0.7: x -0.79..-0.61, z -4.4..-1.9, y 0.45..3.16 */
function Curtain() {
  const zs = Array.from({ length: 6 }, (_, i) => -1.0 + i * 0.4);
  return (
    <Prop name="curtain" position={[-0.7, 0, -3.15]}>
      <Bx p={[0, 3.0, 0]} s={[0.06, 0.05, 2.6]} c={STEEL} />
      {[-1.1, 0, 1.1].map((z) => (
        <Cy key={z} p={[0, 3.08, z]} r={0.015} h={0.16} c={STEEL} l={0} />
      ))}
      {zs.map((z, i) => (
        <Bx key={i} p={[i % 2 ? 0.03 : -0.03, 1.675, z]} s={[0.1, 2.45, 0.46]} c={i % 2 ? MINT : "#c4eee2"} l={0.012} />
      ))}
    </Prop>
  );
}

/* wheelchair: x -7.35..-6.65, z -0.46..0.28, y 0..1.05 */
function Wheelchair() {
  return (
    <Prop name="wheelchair" position={[-7.0, 0, -0.2]}>
      <Bx p={[0, 0.5, 0]} s={[0.46, 0.05, 0.44]} c={SKY} r={0.02} />
      <Bx p={[0, 0.8, -0.22]} s={[0.46, 0.5, 0.04]} c={SKY} r={0.02} />
      {[-1, 1].map((sx) => (
        <group key={sx}>
          <P color={INK} position={[sx * 0.31, 0.31, -0.05]} rotation={[0, Math.PI / 2, 0]} line={0.012}>
            <torusGeometry args={[0.28, 0.025, 6, 18]} />
          </P>
          <Cy p={[sx * 0.31, 0.3, -0.05]} r={0.04} h={0.05} c={STEEL} l={0.01} rot={[0, 0, Math.PI / 2]} />
          <Bx p={[sx * 0.25, 0.68, 0]} s={[0.04, 0.04, 0.4]} c={STEEL} l={0.01} />
          <Bx p={[sx * 0.25, 0.35, 0.02]} s={[0.03, 0.3, 0.03]} c={STEEL} l={0.01} />
          <Ball p={[sx * 0.2, 0.07, 0.3]} r={0.07} c={INK} l={0} />
          <Bx p={[sx * 0.2, 0.28, 0.3]} s={[0.025, 0.4, 0.025]} c={STEEL} l={0.01} />
        </group>
      ))}
      <Bx p={[0, 0.12, 0.4]} s={[0.3, 0.03, 0.18]} c={STEEL} l={0.01} />
      <Bx p={[0, 0.45, 0.28]} s={[0.4, 0.03, 0.03]} c={STEEL} l={0.01} />
    </Prop>
  );
}

/* chart rack: x 2.37..4.03, z -4.48..-4.12, y 0..1.83 */
function ChartRack() {
  const cols = [BUTTER, MINT, BLUSH, SKY];
  return (
    <Prop name="chart-rack" position={[3.2, 0, -4.3]}>
      {[-0.8, 0.8].map((x) => (
        <Bx key={x} p={[x, 0.9, 0]} s={[0.05, 1.8, 0.36]} c={STEEL} l={0.015} />
      ))}
      <Bx p={[0, 1.8, 0]} s={[1.65, 0.05, 0.36]} c={MINT} l={0.015} />
      {[0.75, 1.15, 1.55].map((y, r) => (
        <group key={y}>
          <Bx p={[0, y, 0.1]} s={[1.6, 0.04, 0.04]} c={STEEL} l={0.01} />
          {[-0.5, -0.17, 0.17, 0.5].map((x, i) => (
            <group key={x}>
              <Bx p={[x, y - 0.2, 0.14]} s={[0.28, 0.34, 0.025]} c={cols[(i + r) % 4]} l={0.012} />
              <Dec p={[x, y - 0.21, 0.155]} s={[0.22, 0.26, 0.004]} c={WHITE} />
              <Dec p={[x, y - 0.02, 0.155]} s={[0.1, 0.03, 0.01]} c={INK} />
            </group>
          ))}
        </group>
      ))}
      <Bx p={[0, 0.05, 0]} s={[1.65, 0.05, 0.36]} c={STEEL} l={0.012} />
    </Prop>
  );
}

/* nurses' counter with sink: x 4.75..7.05, z -4.6..-3.92, y 0..1.15 */
function Counter() {
  return (
    <Prop name="counter" position={[5.9, 0, -4.26]}>
      <Bx p={[0, 0.43, 0]} s={[2.3, 0.86, 0.66]} c={CREAM} l={0.02} />
      <Bx p={[0, 0.89, 0]} s={[2.4, 0.06, 0.68]} c={SKY} l={0.02} />
      {[-0.8, -0.4, 0].map((x, i) => (
        <group key={x}>
          <Bx p={[x, 0.45, 0.335]} s={[0.36, 0.7, 0.02]} c={i % 2 ? MINT : SKY} l={0.012} />
          <Dec p={[x, 0.6, 0.35]} s={[0.12, 0.025, 0.02]} c={INK} />
        </group>
      ))}
      {[0.4, 0.8].map((x) => (
        <group key={x}>
          <Bx p={[x, 0.45, 0.335]} s={[0.38, 0.7, 0.02]} c={MINT} l={0.012} />
          <Dec p={[x - 0.14, 0.45, 0.35]} s={[0.025, 0.14, 0.02]} c={INK} />
        </group>
      ))}
      <Dec p={[0.45, 0.925, 0]} s={[0.5, 0.008, 0.35]} c={STEEL} />
      <Cy p={[0.45, 1.0, -0.2]} r={0.015} h={0.16} c={STEEL} l={0.01} />
      <Bx p={[0.45, 1.08, -0.12]} s={[0.03, 0.03, 0.18]} c={STEEL} l={0.008} />
      <Bx p={[-0.7, 1.0, -0.05]} s={[0.14, 0.2, 0.1]} c={MINT} r={0.03} l={0.012} />
      <Bx p={[-0.3, 0.97, -0.05]} s={[0.24, 0.12, 0.16]} c={SKY} r={0.015} l={0.012} />
      <Cy p={[0.0, 0.94, -0.1]} r={0.04} h={0.05} c={WHITE} l={0.012} />
      <Cy p={[0.12, 0.94, -0.1]} r={0.04} h={0.05} c={WHITE} l={0.012} />
    </Prop>
  );
}
/* medicine cabinet on the back wall: x 5.1..6.7, z -4.6..-4.3, y 1.85..2.65 */
function MedCabinet() {
  return (
    <Prop name="med-cabinet" position={[5.9, 2.25, WZ]}>
      <Bx p={[0, 0, 0.15]} s={[1.6, 0.8, 0.3]} c={CREAM} l={0.02} />
      {[-0.4, 0.4].map((x) => (
        <group key={x}>
          <Bx p={[x, 0, 0.305]} s={[0.74, 0.7, 0.02]} c="#d9eef5" l={0.012} />
          <Dec p={[x + (x < 0 ? 0.3 : -0.3), 0, 0.325]} s={[0.025, 0.2, 0.02]} c={INK} />
        </group>
      ))}
      <Dec p={[0, 0.2, 0.322]} s={[0.1, 0.1, 0.008]} c={RED} />
      <Dec p={[0, 0.2, 0.322]} s={[0.03, 0.1, 0.01]} c={WHITE} />
      <Dec p={[0, 0.2, 0.322]} s={[0.1, 0.03, 0.01]} c={WHITE} />
    </Prop>
  );
}
function Whiteboard() {
  return (
    <Prop name="vitals-board" position={[1.35, 2.55, WZ]}>
      <Bx p={[0, 0, 0.025]} s={[1.4, 0.85, 0.05]} c={STEEL} l={0.015} />
      <Dec p={[0, 0, 0.053]} s={[1.3, 0.75, 0.006]} c={WHITE} />
      <Ecg w={1.1} h={0.45} p={[0, 0.0, 0.06]} c={RED} t={0.018} />
      {[-0.4, -0.15, 0.1, 0.35].map((x, i) => (
        <Dec key={x} p={[x, 0.28, 0.059]} s={[0.18, 0.05, 0.004]} c={[SKY, MINT, BUTTER, BLUSH][i]} />
      ))}
    </Prop>
  );
}
function BpCuff() {
  return (
    <Prop name="bp-cuff" position={[-0.1, 1.5, WZ]}>
      <Bx p={[0, 0, 0.02]} s={[0.5, 0.5, 0.04]} c={CREAM} l={0.012} />
      <Cy p={[-0.1, 0.08, 0.1]} r={0.12} h={0.1} c={WHITE} rot={[Math.PI / 2, 0, 0]} l={0.012} />
      <Dec p={[-0.1, 0.08, 0.155]} s={[0.012, 0.09, 0.006]} c={RED} rot={[0, 0, 0.6]} />
      <Cy p={[0.1, -0.1, 0.1]} r={0.1} h={0.2} c={SKY} rot={[0, 0, Math.PI / 2]} l={0.012} />
    </Prop>
  );
}
function FirstAid() {
  return (
    <Prop name="first-aid" position={[-7.0, 1.6, WZ]}>
      <Bx p={[0, 0, 0.07]} s={[0.5, 0.4, 0.14]} c={WHITE} r={0.03} l={0.015} />
      <Dec p={[0, 0, 0.145]} s={[0.22, 0.07, 0.01]} c={RED} />
      <Dec p={[0, 0, 0.145]} s={[0.07, 0.22, 0.01]} c={RED} />
    </Prop>
  );
}
function Sanitiser() {
  return (
    <Prop name="sanitiser" position={[7.99, 1.4, -1.2]} rotation={[0, -Math.PI / 2, 0]}>
      <Bx p={[0, 0, 0.02]} s={[0.2, 0.4, 0.04]} c={WHITE} l={0.012} />
      <Bx p={[0, -0.02, 0.09]} s={[0.15, 0.3, 0.1]} c={MINT} r={0.03} l={0.012} />
      <Bx p={[0, 0.13, 0.17]} s={[0.05, 0.03, 0.08]} c={BLUSH} l={0.01} />
    </Prop>
  );
}
/* waiting bench on the right wall: x 7.37..7.91, z -0.1..1.1, y 0..0.95 */
function Bench() {
  return (
    <Prop name="bench" position={[7.64, 0, 0.5]}>
      <Bx p={[-0.02, 0.45, 0]} s={[0.46, 0.08, 1.2]} c={MINT} r={0.03} />
      <Bx p={[0.24, 0.72, 0]} s={[0.06, 0.46, 1.2]} c={MINT} r={0.03} />
      {[-1, 1].map((sz) => (
        <group key={sz}>
          <Cy p={[-0.17, 0.205, sz * 0.52]} r={0.025} h={0.41} c={STEEL} l={0.01} />
          <Cy p={[0.2, 0.205, sz * 0.52]} r={0.025} h={0.41} c={STEEL} l={0.01} />
        </group>
      ))}
    </Prop>
  );
}

export default function WardSet() {
  return (
    <group>
      <Shell stripe="#fbe38a" />
      <Bed name="bed-a" x={-4.7} patient />
      <Bed name="bed-b" x={-1.9} />
      <Monitor />
      <IvPole />
      <Curtain />
      <Wheelchair />
      <ChartRack />
      <Counter />
      <MedCabinet />
      <Whiteboard />
      <BpCuff />
      <FirstAid />
      <WallClock name="clock" x={3.2} y={3.4} />
      <Sanitiser />
      <Bench />
      <Plant name="plant" x={7.2} z={-2.4} />
    </group>
  );
}
