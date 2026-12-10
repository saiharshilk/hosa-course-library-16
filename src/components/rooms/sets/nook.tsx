"use client";

import { P } from "../../world/P";
import { seeded } from "../../world/toon";
import { Prop, Shell } from "./Shell";

/* Flashcard Nook: term board, steps board, anatomy poster, skeleton, sofa, beanbags, bookcase.
   Wall items sit at z >= -4.59 (wall face is -4.6). Each Prop lists its world AABB. */

type V = [number, number, number];
const CARDS = ["#fbe38a", "#a9d8e6", "#f6a6a6", "#a6e3d3", "#c9bff0", "#fbfaf5"];
const BOOKS = ["#d9463f", "#a9d8e6", "#fbe38a", "#a6e3d3", "#c9bff0", "#f6a6a6", "#8fb8f5", "#f7c948"];

function B({ p, s, c, l = 0.02, r, rot, e }: { p: V; s: V; c: string; l?: number; r?: number; rot?: V; e?: string }) {
  return (
    <P color={c} emissive={e} position={p} rotation={rot} line={l}>
      {r ? <roundedBoxGeometry args={[s[0], s[1], s[2], 2, r]} /> : <boxGeometry args={s} />}
    </P>
  );
}
function Cy({ p, r, h, c, rt, seg = 12, l = 0.02, rot }: { p: V; r: number; h: number; c: string; rt?: number; seg?: number; l?: number; rot?: V }) {
  return (
    <P color={c} position={p} rotation={rot} line={l}>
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

function Books({ w, maxH, d, seed }: { w: number; maxH: number; d: number; seed: number }) {
  const r = seeded(seed);
  const out: React.ReactNode[] = [];
  let x = -w / 2 + 0.04;
  for (let i = 0; i < 60; i++) {
    const bw = 0.07 + r() * 0.08;
    if (x + bw > w / 2 - 0.04) break;
    const bh = maxH * (0.6 + r() * 0.4);
    out.push(<B key={i} p={[x + bw / 2, bh / 2, 0]} s={[bw, bh, d]} c={BOOKS[Math.floor(r() * BOOKS.length)]} l={0.012} />);
    x += bw + 0.012;
  }
  return <>{out}</>;
}

/** Open bookcase, back at local z = -d/2, bottom at y = 0. */
function Bookcase({ w, h, d, levels, seed }: { w: number; h: number; d: number; levels: number; seed: number }) {
  const step = (h - 0.08) / levels;
  return (
    <>
      <B p={[-w / 2 + 0.03, h / 2, 0]} s={[0.06, h, d]} c="#c9a27a" />
      <B p={[w / 2 - 0.03, h / 2, 0]} s={[0.06, h, d]} c="#c9a27a" />
      <B p={[0, h / 2, -d / 2 + 0.02]} s={[w - 0.12, h, 0.04]} c="#e2c08d" l={0.01} />
      {Array.from({ length: levels + 1 }, (_, i) => (
        <B key={i} p={[0, 0.04 + i * step, 0]} s={[w - 0.12, 0.05, d - 0.02]} c="#c9a27a" />
      ))}
      {Array.from({ length: levels }, (_, i) => (
        <group key={i} position={[0, 0.04 + i * step + 0.025, 0.02]}>
          <Books w={w - 0.14} maxH={step - 0.1} d={d - 0.25} seed={seed + i * 7} />
        </group>
      ))}
    </>
  );
}

function Cork({ w, h }: { w: number; h: number }) {
  return (
    <>
      <B p={[0, 0, 0]} s={[w, h, 0.06]} c="#b98a5e" />
      <B p={[0, 0, 0.03]} s={[w - 0.2, h - 0.2, 0.03]} c="#e2c08d" l={0.01} />
    </>
  );
}

export default function NookSet() {
  return (
    <group>
      <Shell stripe="#c9bff0" />

      {/* term board. AABB x -5.95..-2.45, y 1.45..3.35, z -4.59..-4.47 */}
      <Prop name="termboard" position={[-4.2, 2.4, -4.56]}>
        <Cork w={3.5} h={1.9} />
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const i = row * 5 + col;
            const x = -1.32 + col * 0.66;
            const y = 0.52 - row * 0.52;
            return (
              <group key={i} position={[x, y, 0.06]} rotation={[0, 0, ((i * 7) % 5 - 2) * 0.025]}>
                <B p={[0, 0, 0]} s={[0.52, 0.34, 0.02]} c={CARDS[i % CARDS.length]} l={0.012} />
                <B p={[0, -0.03, 0.012]} s={[0.34, 0.03, 0.005]} c="#1f2a3d" l={0} />
                <Sp p={[0, 0.17, 0.02]} r={0.03} c="#d9463f" l={0} />
              </group>
            );
          }),
        )}
      </Prop>

      {/* steps board. AABB x 2.45..5.95, y 1.45..3.35, z -4.59..-4.47 */}
      <Prop name="stepsboard" position={[4.2, 2.4, -4.56]}>
        <B p={[0, 0, 0]} s={[3.5, 1.9, 0.06]} c="#c0c6cf" />
        <B p={[0, 0, 0.03]} s={[3.3, 1.7, 0.03]} c="#fbfaf5" l={0.01} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = -1.05 + col * 1.05;
          const y = 0.42 - row * 0.8;
          return (
            <group key={i} position={[x, y, 0.05]}>
              <B p={[0, 0, 0]} s={[0.85, 0.5, 0.02]} c={CARDS[i]} l={0.012} />
              <B p={[0.08, -0.02, 0.012]} s={[0.5, 0.03, 0.005]} c="#1f2a3d" l={0} />
              <B p={[0.08, -0.1, 0.012]} s={[0.4, 0.03, 0.005]} c="#1f2a3d" l={0} />
              <Cy p={[-0.3, 0.14, 0.02]} r={0.1} h={0.02} c="#c9403a" l={0.01} rot={[Math.PI / 2, 0, 0]} />
              {Array.from({ length: Math.min(i + 1, 3) }, (_, k) => (
                <Sp key={k} p={[-0.3 + (k - (Math.min(i + 1, 3) - 1) / 2) * 0.05, 0.14, 0.035]} r={0.014} c="#fbfaf5" l={0} />
              ))}
              {col < 2 && <B p={[0.525, 0, 0]} s={[0.14, 0.03, 0.01]} c="#1f2a3d" l={0} />}
            </group>
          );
        })}
        <B p={[0, -0.4, 0.05]} s={[0.03, 0.2, 0.01]} c="#1f2a3d" l={0} />
      </Prop>

      {/* anatomy poster. AABB x -0.9..0.9, y 1.3..3.7, z -4.59..-4.4 */}
      <Prop name="poster" position={[0, 2.5, -4.57]}>
        <B p={[0, 0, 0]} s={[1.8, 2.4, 0.04]} c="#fbfaf5" />
        <B p={[0, 1.0, 0.03]} s={[1.5, 0.2, 0.02]} c="#a9d8e6" l={0.01} />
        <B p={[0, -1.05, 0.03]} s={[1.5, 0.08, 0.02]} c="#a9d8e6" l={0.01} />
        <Cy p={[0, 0.3, 0.05]} r={0.06} h={0.7} c="#a9d8e6" l={0.012} />
        <Sp p={[-0.45, 0.1, 0.08]} r={0.5} c="#f6a6a6" sc={[0.55, 0.9, 0.2]} l={0.015} />
        <Sp p={[0.45, 0.1, 0.08]} r={0.5} c="#f6a6a6" sc={[0.55, 0.9, 0.2]} l={0.015} />
        <Sp p={[0.08, -0.15, 0.14]} r={0.3} c="#d9463f" sc={[1, 1.1, 0.35]} l={0.015} />
        <Cy p={[0.18, 0.1, 0.14]} r={0.05} h={0.3} c="#c9403a" l={0.012} />
        <Cy p={[-0.02, 0.1, 0.14]} r={0.05} h={0.3} c="#a9d8e6" l={0.012} />
        <Cy p={[0, -0.65, 0.07]} r={0.05} h={0.3} c="#6aa2d8" l={0.012} />
      </Prop>

      {/* skeleton on a stand. AABB x -7.4..-6.6, y 0..2.15, z -3.9..-3.1 */}
      <Prop name="skeleton" position={[-7.0, 0, -3.5]}>
        <Cy p={[0, 0.03, 0]} r={0.4} h={0.06} c="#c0c6cf" seg={14} />
        <Cy p={[0, 0.9, -0.14]} r={0.025} h={1.7} c="#c0c6cf" l={0.012} />
        {[-1, 1].map((s) => (
          <group key={s}>
            <Cy p={[s * 0.1, 0.72, 0]} r={0.05} h={0.46} c="#f1ecd9" l={0.012} />
            <Cy p={[s * 0.1, 0.29, 0]} r={0.045} h={0.44} c="#f1ecd9" l={0.012} />
            <B p={[s * 0.1, 0.09, 0.05]} s={[0.1, 0.05, 0.2]} c="#f1ecd9" l={0.012} />
            <Cy p={[s * 0.31, 1.5, 0]} r={0.035} h={0.36} c="#f1ecd9" l={0.012} />
            <Cy p={[s * 0.31, 1.15, 0.02]} r={0.03} h={0.34} c="#f1ecd9" l={0.012} />
          </group>
        ))}
        <B p={[0, 0.98, 0]} s={[0.36, 0.16, 0.2]} c="#f1ecd9" l={0.012} />
        <Cy p={[0, 1.3, 0]} r={0.04} h={0.5} c="#f1ecd9" l={0.012} />
        <Sp p={[0, 1.5, 0]} r={0.24} c="#f1ecd9" sc={[1, 1.1, 0.7]} l={0.012} />
        <B p={[0, 1.58, 0.17]} s={[0.4, 0.03, 0.03]} c="#d8d2bc" l={0} />
        <B p={[0, 1.46, 0.17]} s={[0.36, 0.03, 0.03]} c="#d8d2bc" l={0} />
        <B p={[0, 1.34, 0.15]} s={[0.3, 0.03, 0.03]} c="#d8d2bc" l={0} />
        <B p={[0, 1.7, 0]} s={[0.62, 0.05, 0.06]} c="#f1ecd9" l={0.012} />
        <Sp p={[0, 1.95, 0]} r={0.15} c="#f1ecd9" l={0.012} />
        <B p={[0, 1.82, 0.04]} s={[0.12, 0.08, 0.1]} c="#f1ecd9" l={0.012} />
        <Sp p={[-0.06, 1.97, 0.13]} r={0.03} c="#1f2a3d" l={0} />
        <Sp p={[0.06, 1.97, 0.13]} r={0.03} c="#1f2a3d" l={0} />
      </Prop>

      {/* sofa against the left wall, faces +x. AABB x -7.9..-6.8, y 0..1.2, z -0.5..2.0 */}
      <Prop name="sofa" position={[-7.35, 0, 0.75]} rotation={[0, Math.PI / 2, 0]}>
        <B p={[0, 0.275, 0]} s={[2.5, 0.35, 1.1]} c="#b8a9e8" r={0.06} />
        {[-1.1, 1.1].flatMap((x) => [-0.45, 0.45].map((z) => <Cy key={`${x}${z}`} p={[x, 0.05, z]} r={0.06} h={0.1} c="#1f2a3d" l={0} />))}
        <B p={[0, 0.825, -0.4]} s={[2.5, 0.75, 0.3]} c="#b8a9e8" r={0.08} />
        {[-1, 1].map((s) => (
          <B key={s} p={[s * 1.125, 0.725, 0]} s={[0.25, 0.55, 1.1]} c="#a898dc" r={0.08} />
        ))}
        {[-0.5, 0.5].map((x) => (
          <group key={x}>
            <B p={[x, 0.54, 0.1]} s={[0.98, 0.18, 0.75]} c="#d6cdf5" r={0.06} />
            <B p={[x, 0.82, -0.15]} s={[0.95, 0.5, 0.18]} c="#d6cdf5" r={0.06} />
          </group>
        ))}
        <B p={[0.8, 0.8, 0.2]} s={[0.4, 0.4, 0.12]} c="#fbe38a" r={0.05} rot={[0, 0, 0.3]} />
      </Prop>

      {/* beanbags. AABB x -6.15..-5.05, z 1.15..2.25 and x -6.25..-5.15, z -1.15..-0.05, y 0..0.8 */}
      <Prop name="beanbag1" position={[-5.6, 0, 1.7]}>
        <Sp p={[0, 0.4, 0]} r={0.55} c="#fbe38a" sc={[1, 0.72, 1]} />
        <Sp p={[0.05, 0.62, -0.05]} r={0.3} c="#fbe38a" sc={[1, 0.5, 1]} l={0} />
      </Prop>
      <Prop name="beanbag2" position={[-5.7, 0, -0.6]}>
        <Sp p={[0, 0.4, 0]} r={0.55} c="#a9d8e6" sc={[1, 0.72, 1]} />
        <Sp p={[-0.05, 0.62, 0.05]} r={0.3} c="#a9d8e6" sc={[1, 0.5, 1]} l={0} />
      </Prop>

      {/* card table with a card stack. AABB x -3.7..-2.7, y 0..0.9, z 0.1..1.1 */}
      <Prop name="cardtable" position={[-3.2, 0, 0.6]}>
        <Cy p={[0, 0.02, 0]} r={0.28} h={0.04} c="#c9a27a" />
        <Cy p={[0, 0.33, 0]} r={0.05} h={0.62} c="#c9a27a" />
        <Cy p={[0, 0.66, 0]} r={0.5} h={0.06} c="#f3e3c3" seg={16} />
        <B p={[-0.1, 0.75, 0]} s={[0.3, 0.12, 0.2]} c="#fbe38a" l={0.012} />
        <B p={[-0.1, 0.83, 0]} s={[0.3, 0.04, 0.2]} c="#f6a6a6" l={0.012} rot={[0, 0.3, 0]} />
        <B p={[0.22, 0.705, 0.1]} s={[0.26, 0.015, 0.18]} c="#a9d8e6" l={0.01} rot={[0, -0.4, 0]} />
        <B p={[0.2, 0.705, -0.15]} s={[0.26, 0.015, 0.18]} c="#a6e3d3" l={0.01} rot={[0, 0.2, 0]} />
      </Prop>

      {/* bookcase on the right wall, faces -x. AABB x 7.2..7.9, y 0..2.2, z -2.4..0.5 */}
      <Prop name="bookcase" position={[7.55, 0, -0.95]} rotation={[0, -Math.PI / 2, 0]}>
        <Bookcase w={2.9} h={2.2} d={0.7} levels={4} seed={11} />
      </Prop>

      {/* plants. AABB r 0.4, y 0..1.2 */}
      <Prop name="plant1" position={[7.0, 0, 1.6]}>
        <Plant />
      </Prop>
      <Prop name="plant2" position={[1.8, 0, -3.9]}>
        <Plant />
      </Prop>

      {/* wall clock. AABB x 6.05..6.75, y 3.05..3.75, z -4.575..-4.525 */}
      <Prop name="clock" position={[6.4, 3.4, -4.55]}>
        <Cy p={[0, 0, 0]} r={0.35} h={0.05} c="#fbfaf5" seg={20} rot={[Math.PI / 2, 0, 0]} />
        <B p={[0, 0.1, 0.03]} s={[0.025, 0.2, 0.01]} c="#1f2a3d" l={0} />
        <B p={[0.07, 0, 0.03]} s={[0.14, 0.025, 0.01]} c="#1f2a3d" l={0} />
      </Prop>
    </group>
  );
}
