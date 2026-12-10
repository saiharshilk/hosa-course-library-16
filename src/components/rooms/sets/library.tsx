"use client";

import { P } from "../../world/P";
import { seeded } from "../../world/toon";
import { Prop, Shell } from "./Shell";

/* Resource Library: bookcases (event shelf), chapter rack, reading table with lamps, X-ray light box,
   eye chart, armchair, globe, book cart. Each Prop lists its world AABB. */

type V = [number, number, number];
const BOOKS = ["#d9463f", "#a9d8e6", "#fbe38a", "#a6e3d3", "#c9bff0", "#f6a6a6", "#8fb8f5", "#f7c948"];

function B({ p, s, c, l = 0.02, r, rot, e }: { p: V; s: V; c: string; l?: number; r?: number; rot?: V; e?: string }) {
  return (
    <P color={c} emissive={e} position={p} rotation={rot} line={l}>
      {r ? <roundedBoxGeometry args={[s[0], s[1], s[2], 2, r]} /> : <boxGeometry args={s} />}
    </P>
  );
}
function Cy({ p, r, h, c, rt, seg = 12, l = 0.02, rot, e }: { p: V; r: number; h: number; c: string; rt?: number; seg?: number; l?: number; rot?: V; e?: string }) {
  return (
    <P color={c} emissive={e} position={p} rotation={rot} line={l}>
      <cylinderGeometry args={[rt ?? r, r, h, seg]} />
    </P>
  );
}
function Sp({ p, r, c, sc, l = 0.02 }: { p: V; r: number; c: string; sc?: V; l?: number }) {
  return (
    <P color={c} position={p} scale={sc} line={l}>
      <sphereGeometry args={[r, 14, 10]} />
    </P>
  );
}

function Plant() {
  return (
    <>
      <Cy p={[0, 0.21, 0]} r={0.24} rt={0.3} h={0.42} c="#fbfaf5" />
      <Cy p={[0, 0.43, 0]} r={0.27} h={0.04} c="#8a6a4a" l={0} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = i * 1.2566;
        return (
          <P key={i} color={i % 2 ? "#6fbf8f" : "#4fa879"} position={[Math.sin(a) * 0.12, 0.8, Math.cos(a) * 0.12]} rotation={[Math.cos(a) * 0.45, 0, -Math.sin(a) * 0.45]} line={0.015}>
            <coneGeometry args={[0.11, 0.75, 5]} />
          </P>
        );
      })}
    </>
  );
}

function Books({ w, maxH, d, seed, labels, wide = 1 }: { w: number; maxH: number; d: number; seed: number; labels?: boolean; wide?: number }) {
  const r = seeded(seed);
  const out: React.ReactNode[] = [];
  let x = -w / 2 + 0.04;
  for (let i = 0; i < 60; i++) {
    const bw = (0.07 + r() * 0.08) * wide;
    if (x + bw > w / 2 - 0.04) break;
    const bh = maxH * (0.6 + r() * 0.4);
    out.push(<B key={i} p={[x + bw / 2, bh / 2, 0]} s={[bw, bh, d]} c={BOOKS[Math.floor(r() * BOOKS.length)]} l={0.012} />);
    if (labels) out.push(<B key={`l${i}`} p={[x + bw / 2, bh * 0.6, d / 2 + 0.004]} s={[bw * 0.7, 0.07, 0.008]} c="#fbfaf5" l={0} />);
    x += bw + 0.012;
  }
  return <>{out}</>;
}

/** Open bookcase, back at local z = -d/2, bottom at y = 0. */
function Bookcase({ w, h, d, levels, seed, frame = "#c9a27a", back = "#e2c08d", labels = false, wide = 1 }: { w: number; h: number; d: number; levels: number; seed: number; frame?: string; back?: string; labels?: boolean; wide?: number }) {
  const step = (h - 0.08) / levels;
  return (
    <>
      <B p={[-w / 2 + 0.03, h / 2, 0]} s={[0.06, h, d]} c={frame} />
      <B p={[w / 2 - 0.03, h / 2, 0]} s={[0.06, h, d]} c={frame} />
      <B p={[0, h / 2, -d / 2 + 0.02]} s={[w - 0.12, h, 0.04]} c={back} l={0.01} />
      {Array.from({ length: levels + 1 }, (_, i) => (
        <B key={i} p={[0, 0.04 + i * step, 0]} s={[w - 0.12, 0.05, d - 0.02]} c={frame} />
      ))}
      {Array.from({ length: levels }, (_, i) => (
        <group key={i} position={[0, 0.04 + i * step + 0.025, 0.02]}>
          <Books w={w - 0.14} maxH={step - 0.1} d={d - 0.25} seed={seed + i * 7} labels={labels} wide={wide} />
        </group>
      ))}
    </>
  );
}

function Chair() {
  return (
    <>
      {[-0.21, 0.21].flatMap((x) => [-0.21, 0.21].map((z) => <Cy key={`${x}${z}`} p={[x, 0.235, z]} r={0.03} h={0.47} c="#c9a27a" l={0.012} />))}
      <B p={[0, 0.5, 0]} s={[0.5, 0.06, 0.5]} c="#c9a27a" />
      <B p={[0, 0.55, 0.01]} s={[0.4, 0.05, 0.4]} c="#fbe38a" r={0.02} l={0.012} />
      <B p={[0, 0.8, -0.225]} s={[0.5, 0.5, 0.05]} c="#c9a27a" />
      <B p={[0, 0.8, -0.195]} s={[0.36, 0.34, 0.03]} c="#fbe38a" r={0.02} l={0.012} />
    </>
  );
}

function Lamp() {
  return (
    <>
      <Cy p={[0, 0.02, 0]} r={0.1} h={0.04} c="#c9a227" l={0.012} />
      <Cy p={[0, 0.2, 0]} r={0.015} h={0.32} c="#c9a227" l={0.01} />
      <Cy p={[0, 0.42, 0]} r={0.15} rt={0.08} h={0.17} c="#7fd0b8" l={0.012} e="#fff4c2" />
    </>
  );
}

export default function LibrarySet() {
  return (
    <group>
      <Shell stripe="#8fb8f5" />

      {/* event bookcases A and B, backs on the wall. AABB A x -5.9..-3.1, y 0..2.9, z -4.55..-3.85; B x -2.9..-0.1 */}
      <Prop name="caseA" position={[-4.5, 0, -4.2]}>
        <Bookcase w={2.8} h={2.9} d={0.7} levels={5} seed={3} labels />
      </Prop>
      <Prop name="caseB" position={[-1.5, 0, -4.2]}>
        <Bookcase w={2.8} h={2.9} d={0.7} levels={5} seed={21} labels />
      </Prop>
      {/* left-wall case, faces +x. AABB x -7.9..-7.2, y 0..2.4, z -2.0..1.2 */}
      <Prop name="caseC" position={[-7.55, 0, -0.4]} rotation={[0, Math.PI / 2, 0]}>
        <Bookcase w={3.2} h={2.4} d={0.7} levels={4} seed={37} />
      </Prop>

      {/* chapter rack with binders. AABB x 4.05..5.95, y 0..2.3, z -4.5..-3.8 */}
      <Prop name="chaptrack" position={[5.0, 0, -4.15]}>
        <Bookcase w={1.9} h={2.0} d={0.7} levels={3} seed={5} frame="#e8efec" back="#c0c6cf" labels wide={1.5} />
        {[-0.6, 0.6].map((x) => (
          <B key={x} p={[x, 2.03, 0]} s={[0.05, 0.1, 0.05]} c="#c0c6cf" l={0.012} />
        ))}
        <B p={[0, 2.2, 0]} s={[1.6, 0.22, 0.05]} c="#fbfaf5" l={0.015} />
        {[-0.45, -0.15, 0.15, 0.45].map((x, i) => (
          <B key={x} p={[x, 2.2, 0.03]} s={[0.22, 0.04, 0.01]} c={BOOKS[(i * 2) % BOOKS.length]} l={0} />
        ))}
      </Prop>

      {/* X-ray light box. AABB x 0.15..1.85, y 1.8..3.0, z -4.59..-4.46 */}
      <Prop name="lightbox" position={[1.0, 2.4, -4.55]}>
        <B p={[0, 0, 0]} s={[1.7, 1.2, 0.08]} c="#3a4a63" />
        <B p={[0, 0, 0.05]} s={[1.5, 1.0, 0.03]} c="#e8f6ff" e="#9fd6f5" l={0.01} />
        <B p={[0, 0, 0.075]} s={[0.04, 0.8, 0.01]} c="#6c8fb0" l={0} />
        {[0, 1, 2, 3].map((i) => (
          <group key={i}>
            <B p={[-0.26, 0.28 - i * 0.18, 0.075]} s={[0.46, 0.04, 0.01]} c="#6c8fb0" l={0} rot={[0, 0, 0.18]} />
            <B p={[0.26, 0.28 - i * 0.18, 0.075]} s={[0.46, 0.04, 0.01]} c="#6c8fb0" l={0} rot={[0, 0, -0.18]} />
          </group>
        ))}
        <Sp p={[0, 0.42, 0.08]} r={0.09} c="#6c8fb0" sc={[1, 1.1, 0.1]} l={0} />
        {[-0.7, 0.7].map((x) => (
          <B key={x} p={[x, 0.62, 0.07]} s={[0.1, 0.05, 0.05]} c="#c0c6cf" l={0.01} />
        ))}
      </Prop>

      {/* eye chart. AABB x 2.4..3.4, y 2.2..3.6, z -4.59..-4.5 */}
      <Prop name="eyechart" position={[2.9, 2.9, -4.56]}>
        <B p={[0, 0, 0]} s={[1.0, 1.4, 0.04]} c="#c0c6cf" />
        <B p={[0, 0, 0.03]} s={[0.9, 1.3, 0.02]} c="#fbfaf5" l={0.01} />
        {[0.5, 0.25, 0.05, -0.12, -0.26, -0.38, -0.48].map((y, i) => {
          const s = 0.22 * Math.pow(0.72, i);
          const n = [1, 2, 2, 3, 4, 5, 6][i];
          return (
            <group key={i}>
              {Array.from({ length: n }, (_, k) => (
                <B key={k} p={[(k - (n - 1) / 2) * s * 1.35, y, 0.045]} s={[s * 0.7, s, 0.008]} c="#1f2a3d" l={0} />
              ))}
            </group>
          );
        })}
      </Prop>

      {/* reading table with two lamps. AABB x 1.2..3.4, y 0..1.3, z -0.9..0.1 */}
      <Prop name="readtable" position={[2.3, 0, -0.4]}>
        {[-0.95, 0.95].flatMap((x) => [-0.4, 0.4].map((z) => <B key={`${x}${z}`} p={[x, 0.38, z]} s={[0.08, 0.76, 0.08]} c="#c9a27a" l={0.015} />))}
        <B p={[0, 0.8, 0]} s={[2.2, 0.08, 1.0]} c="#e0c08f" r={0.02} />
        <B p={[0, 0.7, 0]} s={[1.9, 0.1, 0.8]} c="#c9a27a" l={0.012} />
        <group position={[-0.75, 0.84, -0.22]}>
          <Lamp />
        </group>
        <group position={[0.75, 0.84, -0.22]}>
          <Lamp />
        </group>
        <B p={[-0.2, 0.9, 0.15]} s={[0.4, 0.1, 0.28]} c="#f6a6a6" l={0.012} />
        <B p={[-0.2, 0.98, 0.15]} s={[0.36, 0.06, 0.24]} c="#a9d8e6" l={0.012} rot={[0, 0.3, 0]} />
        <B p={[0.3, 0.845, 0.1]} s={[0.5, 0.02, 0.32]} c="#fbfaf5" l={0.012} />
        <B p={[0.3, 0.86, 0.1]} s={[0.02, 0.02, 0.32]} c="#1f2a3d" l={0} />
      </Prop>
      <Prop name="chair1" position={[1.8, 0, 0.85]} rotation={[0, Math.PI, 0]}>
        <Chair />
      </Prop>
      <Prop name="chair2" position={[2.8, 0, 0.85]} rotation={[0, Math.PI, 0]}>
        <Chair />
      </Prop>
      <Prop name="chair3" position={[2.3, 0, -1.5]}>
        <Chair />
      </Prop>

      {/* armchair on the right wall, faces -x. AABB x 6.9..7.8, y 0..1.2, z 1.3..2.3 */}
      <Prop name="armchair" position={[7.35, 0, 1.8]} rotation={[0, -Math.PI / 2, 0]}>
        {[-0.4, 0.4].flatMap((x) => [-0.35, 0.35].map((z) => <Cy key={`${x}${z}`} p={[x, 0.05, z]} r={0.05} h={0.1} c="#8a6a4a" l={0.01} />))}
        <B p={[0, 0.275, 0]} s={[1.0, 0.35, 0.9]} c="#f4cf5e" r={0.06} />
        <B p={[0, 0.85, -0.325]} s={[1.0, 0.8, 0.25]} c="#f4cf5e" r={0.08} />
        {[-0.4, 0.4].map((x) => (
          <B key={x} p={[x, 0.62, 0.05]} s={[0.2, 0.36, 0.8]} c="#e8bd45" r={0.06} />
        ))}
        <B p={[0, 0.52, 0.1]} s={[0.58, 0.14, 0.62]} c="#fbe38a" r={0.05} />
      </Prop>
      <Prop name="plant" position={[7.0, 0, 0.2]}>
        <Plant />
      </Prop>

      {/* book trolley. AABB x 6.7..7.3, y 0..1.05, z -1.93..-0.68 */}
      <Prop name="cart" position={[7.0, 0, -1.3]} rotation={[0, Math.PI / 2, 0]}>
        {[-0.6, 0.6].map((x) => (
          <B key={x} p={[x, 0.55, 0]} s={[0.05, 0.95, 0.6]} c="#8fb8f5" l={0.015} />
        ))}
        {[-0.5, 0.5].flatMap((x) => [-0.22, 0.22].map((z) => <Cy key={`${x}${z}`} p={[x, 0.07, z]} r={0.07} h={0.05} c="#1f2a3d" l={0.01} rot={[Math.PI / 2, 0, 0]} />))}
        {[0.2, 0.55, 0.9].map((y, i) => (
          <group key={y}>
            <B p={[0, y, 0]} s={[1.2, 0.05, 0.56]} c="#dfe5ea" l={0.015} />
            <group position={[0, y + 0.025, 0]}>
              <Books w={1.1} maxH={0.25} d={0.4} seed={50 + i} />
            </group>
          </group>
        ))}
      </Prop>

      {/* globe. AABB x -6.6..-5.8, y 0..1.3, z 1.9..2.7 */}
      <Prop name="globe" position={[-6.2, 0, 2.3]}>
        <Cy p={[0, 0.03, 0]} r={0.25} rt={0.2} h={0.06} c="#c9a27a" />
        <Cy p={[0, 0.35, 0]} r={0.03} h={0.6} c="#c9a227" l={0.012} />
        <Sp p={[0, 0.95, 0]} r={0.33} c="#6aa2d8" />
        <Sp p={[0.14, 1.05, 0.28]} r={0.1} c="#6fbf8f" l={0.01} />
        <Sp p={[-0.2, 0.85, 0.24]} r={0.09} c="#6fbf8f" l={0.01} />
        <Sp p={[0.1, 0.9, -0.3]} r={0.1} c="#6fbf8f" l={0.01} />
        <P color="#c9a227" position={[0, 0.95, 0]} rotation={[0, Math.PI / 2, 0]} line={0.01}>
          <torusGeometry args={[0.37, 0.015, 6, 24]} />
        </P>
      </Prop>
    </group>
  );
}
