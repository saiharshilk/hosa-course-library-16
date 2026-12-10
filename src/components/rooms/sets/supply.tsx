"use client";

import { P } from "../../world/P";
import { Prop, Shell } from "./Shell";

/* Supply Room: open shelves with bins, crash cart, linen cart, sharps cabinet (closed),
   labelled drawers, glove dispensers, boxes, plant. Each Prop lists its world AABB. */

type V = [number, number, number];
const BIN = ["#a6e3d3", "#a9d8e6", "#fbe38a", "#f6a6a6", "#c9bff0", "#f7a57a"];
const LINEN = ["#fbfaf5", "#a9d8e6", "#a6e3d3"];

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

/** Open steel shelving (back toward -z). Bins and towel stacks sit on the boards with clear air above. */
function Shelving({ w, h, d, levels, seed }: { w: number; h: number; d: number; levels: number; seed: number }) {
  const step = (h - 0.08) / levels;
  const inner = w - 0.12;
  return (
    <>
      <B p={[-w / 2 + 0.03, h / 2, 0]} s={[0.06, h, d]} c="#c0c6cf" />
      <B p={[w / 2 - 0.03, h / 2, 0]} s={[0.06, h, d]} c="#c0c6cf" />
      {Array.from({ length: levels + 1 }, (_, i) => (
        <B key={i} p={[0, 0.04 + i * step, 0]} s={[inner, 0.05, d - 0.02]} c="#dfe5ea" />
      ))}
      <B p={[0, h - 0.35, -d / 2 + 0.03]} s={[inner, 0.04, 0.04]} c="#c0c6cf" l={0.012} />
      {Array.from({ length: levels }, (_, lv) => {
        const top = 0.04 + lv * step + 0.025;
        if ((lv + seed) % 3 === 1) {
          /* folded towel stacks */
          const n = Math.floor((w - 0.3) / 0.7);
          return Array.from({ length: n }, (_, k) => {
            const x = -inner / 2 + (inner / n) * (k + 0.5);
            const layers = 2 + ((k + lv + seed) % 2);
            return (
              <group key={`${lv}-${k}`}>
                {Array.from({ length: layers }, (_, j) => (
                  <B key={j} p={[x, top + 0.04 + j * 0.08, 0.03]} s={[0.52, 0.075, d - 0.4]} c={LINEN[(j + k) % 3]} l={0.012} r={0.02} />
                ))}
              </group>
            );
          });
        }
        const bw = 0.52;
        const n = Math.floor(inner / (bw + 0.1));
        const gap = (inner - n * bw) / (n + 1);
        return Array.from({ length: n }, (_, k) => {
          const x = -inner / 2 + gap + bw / 2 + k * (bw + gap);
          const col = BIN[(k + lv * 2 + seed) % BIN.length];
          const bd = d - 0.3;
          return (
            <group key={`${lv}-${k}`}>
              <B p={[x, top + 0.15, 0.03]} s={[bw, 0.3, bd]} c={col} r={0.03} />
              <B p={[x, top + 0.302, 0.03]} s={[bw - 0.1, 0.012, bd - 0.1]} c="#2a3550" l={0} />
              <B p={[x, top + 0.17, 0.03 + bd / 2 + 0.006]} s={[bw * 0.55, 0.09, 0.012]} c="#fbfaf5" l={0.008} />
              <B p={[x, top + 0.17, 0.03 + bd / 2 + 0.014]} s={[bw * 0.35, 0.02, 0.004]} c="#1f2a3d" l={0} />
              <Cy p={[x - 0.1, top + 0.33, 0]} r={0.05} h={0.14} c="#fbfaf5" l={0.012} />
              <B p={[x + 0.1, top + 0.33, 0.05]} s={[0.12, 0.14, 0.1]} c="#fbe38a" l={0.012} />
            </group>
          );
        });
      })}
      {/* spare boxes on top */}
      <B p={[-w / 4, h + 0.15, 0]} s={[0.7, 0.3, 0.55]} c="#d8b98a" l={0.015} />
      <B p={[w / 4, h + 0.12, 0.05]} s={[0.5, 0.24, 0.5]} c="#e6cba0" l={0.015} />
    </>
  );
}

function Gloves() {
  return (
    <>
      <B p={[0, 0, 0]} s={[0.5, 0.7, 0.04]} c="#c0c6cf" />
      <B p={[0, 0.17, 0.09]} s={[0.36, 0.26, 0.12]} c="#6fb6e0" l={0.015} />
      <B p={[0, -0.15, 0.09]} s={[0.36, 0.26, 0.12]} c="#c9bff0" l={0.015} />
      <B p={[0, 0.17, 0.155]} s={[0.2, 0.03, 0.01]} c="#1f2a3d" l={0} />
      <B p={[0, -0.15, 0.155]} s={[0.2, 0.03, 0.01]} c="#1f2a3d" l={0} />
    </>
  );
}

export default function SupplySet() {
  return (
    <group>
      <Shell stripe="#a6e3d3" />

      {/* open shelves A and B, backs to the wall. AABB A x -5.6..-1.6, y 0..2.85, z -4.55..-3.65; B x -1.3..1.7 */}
      <Prop name="shelfA" position={[-3.6, 0, -4.1]}>
        <Shelving w={4} h={2.55} d={0.9} levels={4} seed={0} />
      </Prop>
      <Prop name="shelfB" position={[0.2, 0, -4.1]}>
        <Shelving w={3} h={2.55} d={0.9} levels={4} seed={1} />
      </Prop>

      {/* crash cart, front faces +z. AABB x 4.25..5.32, y 0..1.45, z -1.42..-0.67 */}
      <Prop name="crashcart" position={[4.7, 0, -1.0]}>
        <B p={[0, 0.2, 0]} s={[0.88, 0.06, 0.62]} c="#c0c6cf" />
        {[-0.38, 0.38].flatMap((x) => [-0.22, 0.22].map((z) => <Cy key={`${x}${z}`} p={[x, 0.09, z]} r={0.09} h={0.06} c="#1f2a3d" l={0.012} rot={[0, 0, Math.PI / 2]} />))}
        <B p={[0, 0.67, 0]} s={[0.85, 0.9, 0.6]} c="#f3f8f6" r={0.03} />
        {[0.34, 0.55, 0.76, 0.97].map((y, i) => (
          <group key={y}>
            <B p={[0, y, 0.31]} s={[0.76, 0.17, 0.02]} c={i === 3 ? "#fbe38a" : "#fbfaf5"} l={0.012} />
            <B p={[0, y + 0.03, 0.34]} s={[0.3, 0.03, 0.03]} c="#c0c6cf" l={0.01} />
          </group>
        ))}
        <B p={[0, 1.075, 0.31]} s={[0.86, 0.05, 0.02]} c="#d9463f" l={0.01} />
        {[-0.43, 0.43].map((x) => (
          <B key={x} p={[x, 0.7, 0]} s={[0.02, 0.07, 0.62]} c="#d9463f" l={0.008} />
        ))}
        <B p={[0, 1.15, 0]} s={[0.9, 0.04, 0.65]} c="#c0c6cf" />
        <B p={[0.12, 1.27, 0]} s={[0.42, 0.2, 0.3]} c="#3a4a63" r={0.03} />
        <B p={[0.12, 1.29, 0.155]} s={[0.2, 0.1, 0.01]} c="#a6e3d3" e="#a6e3d3" l={0.008} />
        <B p={[0.12, 1.4, 0]} s={[0.2, 0.05, 0.06]} c="#d9463f" l={0.01} />
        <B p={[-0.28, 1.24, 0.05]} s={[0.22, 0.14, 0.28]} c="#a9d8e6" l={0.012} />
        {[-0.3, 0.3].map((x) => (
          <B key={x} p={[x, 1.15, -0.38]} s={[0.04, 0.2, 0.04]} c="#c0c6cf" l={0.01} />
        ))}
        <B p={[0, 1.26, -0.4]} s={[0.64, 0.04, 0.04]} c="#c0c6cf" l={0.01} />
        <Cy p={[0.54, 0.78, 0]} r={0.09} h={0.7} c="#5fae8f" l={0.015} />
        <Sp p={[0.54, 1.14, 0]} r={0.09} c="#5fae8f" l={0.015} />
        <B p={[0.48, 0.78, 0]} s={[0.06, 0.06, 0.22]} c="#1f2a3d" l={0} />
      </Prop>

      {/* linen cart. AABB x 6.81..7.59, y 0..1.5, z 0.56..1.84 */}
      <Prop name="linencart" position={[7.2, 0, 1.2]}>
        {[-0.35, 0.35].flatMap((x) => [-0.6, 0.6].map((z) => (
          <group key={`${x}${z}`}>
            <Cy p={[x, 0.75, z]} r={0.025} h={1.3} c="#c0c6cf" l={0.01} />
            <Cy p={[x, 0.06, z]} r={0.06} h={0.05} c="#1f2a3d" l={0.01} rot={[0, 0, Math.PI / 2]} />
          </group>
        )))}
        {[0.25, 0.7, 1.15].map((y, lv) => (
          <group key={y}>
            <B p={[0, y, 0]} s={[0.76, 0.04, 1.26]} c="#dfe5ea" l={0.015} />
            {[-0.4, 0, 0.4].map((z, k) => {
              const layers = lv === 2 ? 3 + (k % 2) : 2 + (k % 2);
              return Array.from({ length: layers }, (_, j) => (
                <B key={`${k}-${j}`} p={[0, y + 0.06 + j * 0.08, z]} s={[0.54, 0.075, 0.34]} c={LINEN[(j + k + lv) % 3]} l={0.012} r={0.02} />
              ));
            })}
          </group>
        ))}
        <B p={[0.38, 0.9, 0]} s={[0.03, 0.18, 1.2]} c="#a6e3d3" l={0.01} />
      </Prop>

      {/* sharps cabinet, closed, door faces -x. AABB x 6.9..7.85, y 0..1.4, z -4.5..-3.6 */}
      <Prop name="sharps" position={[7.4, 0, -4.05]}>
        <B p={[0, 0.04, 0]} s={[0.9, 0.08, 0.9]} c="#3a4a63" />
        <B p={[0, 0.74, 0]} s={[0.9, 1.32, 0.9]} c="#f3f0e0" r={0.03} />
        <B p={[-0.46, 0.75, 0]} s={[0.02, 1.1, 0.7]} c="#fbe38a" l={0.012} />
        <B p={[-0.48, 1.0, 0]} s={[0.02, 0.28, 0.28]} c="#d9463f" l={0.008} rot={[Math.PI / 4, 0, 0]} />
        <B p={[-0.49, 1.0, 0]} s={[0.01, 0.05, 0.2]} c="#fbfaf5" l={0} />
        <B p={[-0.48, 0.62, 0]} s={[0.02, 0.05, 0.4]} c="#1f2a3d" l={0} />
        <B p={[-0.49, 0.45, 0.25]} s={[0.04, 0.05, 0.14]} c="#c0c6cf" l={0.01} />
      </Prop>

      {/* labelled drawers with a counter, faces +x. AABB x -7.95..-7.05, y 0..1.45, z -2.25..0.65 */}
      <Prop name="drawers" position={[-7.5, 0, -0.8]} rotation={[0, Math.PI / 2, 0]}>
        <B p={[0, 0.05, 0]} s={[2.7, 0.1, 0.7]} c="#3a4a63" l={0.012} />
        <B p={[0, 0.55, 0]} s={[2.8, 0.9, 0.8]} c="#e8efec" />
        <B p={[0, 1.03, 0]} s={[2.9, 0.06, 0.9]} c="#c0c6cf" />
        {[0, 1, 2, 3].flatMap((c) =>
          [0, 1, 2].map((r) => {
            const x = -1.05 + c * 0.7;
            const y = 0.3 + r * 0.27;
            return (
              <group key={`${c}${r}`}>
                <B p={[x, y, 0.41]} s={[0.64, 0.24, 0.02]} c={BIN[(c + r * 2) % BIN.length]} l={0.012} />
                <B p={[x, y + 0.04, 0.425]} s={[0.3, 0.07, 0.006]} c="#fbfaf5" l={0} />
                <B p={[x, y + 0.04, 0.43]} s={[0.18, 0.02, 0.004]} c="#1f2a3d" l={0} />
                <B p={[x, y - 0.06, 0.44]} s={[0.2, 0.025, 0.03]} c="#c0c6cf" l={0.008} />
              </group>
            );
          }),
        )}
        <B p={[-1.0, 1.19, 0]} s={[0.36, 0.26, 0.12]} c="#6fb6e0" l={0.015} />
        <B p={[-0.55, 1.19, 0]} s={[0.36, 0.26, 0.12]} c="#c9bff0" l={0.015} />
        <B p={[0.1, 1.12, 0.05]} s={[0.3, 0.12, 0.18]} c="#fbfaf5" l={0.015} />
        <Cy p={[0.65, 1.16, 0]} r={0.08} h={0.2} c="#e8f6f3" l={0.012} />
        <Cy p={[0.65, 1.27, 0]} r={0.085} h={0.03} c="#a6e3d3" l={0.01} />
        <B p={[1.1, 1.1, 0]} s={[0.5, 0.04, 0.3]} c="#a9d8e6" l={0.012} />
        <B p={[1.1, 1.14, 0]} s={[0.4, 0.04, 0.08]} c="#fbfaf5" l={0.01} />
      </Prop>

      {/* stacked boxes. AABB x 5.45..6.45, y 0..1.2, z -4.35..-3.65 */}
      <Prop name="boxes" position={[6.0, 0, -4.0]}>
        <B p={[-0.1, 0.25, 0]} s={[0.9, 0.5, 0.7]} c="#d8b98a" l={0.015} />
        <B p={[-0.1, 0.25, 0.355]} s={[0.1, 0.5, 0.01]} c="#eadbb8" l={0} />
        <B p={[0.1, 0.7, 0]} s={[0.7, 0.4, 0.6]} c="#e6cba0" l={0.015} />
        <B p={[-0.1, 1.05, 0]} s={[0.45, 0.3, 0.4]} c="#d8b98a" l={0.015} />
      </Prop>

      {/* glove dispensers and wall items. AABB each ~0.5 x 0.7, z -4.58..-4.4, y 1.4..2.1 */}
      <Prop name="gloves1" position={[3.2, 1.75, -4.56]}>
        <Gloves />
      </Prop>
      <Prop name="gloves2" position={[4.1, 1.75, -4.56]}>
        <Gloves />
      </Prop>
      <Prop name="sanitiser" position={[5.0, 1.7, -4.56]}>
        <B p={[0, 0, 0]} s={[0.26, 0.5, 0.04]} c="#c0c6cf" />
        <B p={[0, -0.02, 0.08]} s={[0.18, 0.34, 0.1]} c="#fbfaf5" l={0.015} />
        <B p={[0, 0.1, 0.14]} s={[0.1, 0.05, 0.03]} c="#d9463f" l={0.01} />
      </Prop>
      {/* first aid box. AABB x 5.93..6.47, y 1.99..2.41, z -4.59..-4.45 */}
      <Prop name="firstaid" position={[6.2, 2.2, -4.54]}>
        <B p={[0, 0, 0]} s={[0.55, 0.42, 0.1]} c="#fbfaf5" r={0.02} />
        <B p={[0, 0, 0.056]} s={[0.26, 0.07, 0.01]} c="#d9463f" l={0} />
        <B p={[0, 0, 0.056]} s={[0.07, 0.26, 0.01]} c="#d9463f" l={0} />
      </Prop>

      <Prop name="plant" position={[-6.9, 0, -3.9]}>
        <Plant />
      </Prop>
    </group>
  );
}
