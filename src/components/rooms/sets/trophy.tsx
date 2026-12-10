"use client";

import { P } from "../../world/P";
import { Prop, Shell } from "./Shell";

/* Trophy Room: glass trophy case, ECG score wall, coach's desk with chair, podium, plants, pennants,
   framed certificates, clock. Each Prop lists its world AABB. */

type V = [number, number, number];
const GOLD = "#f7c948";
const GOLD2 = "#e0a92b";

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
function Glass({ p, s, o = 0.25 }: { p: V; s: V; o?: number }) {
  return (
    <mesh position={p} raycast={() => {}}>
      <boxGeometry args={s} />
      <meshToonMaterial color="#d6f3ff" transparent opacity={o} depthWrite={false} />
    </mesh>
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

/* trophies: each is built with its feet at y = 0 and fits in about 0.5 x 0.45 x 0.5 at scale 1 */
function Cup() {
  return (
    <>
      <B p={[0, 0.03, 0]} s={[0.26, 0.06, 0.26]} c="#3a4a63" l={0.012} />
      <B p={[0, 0.08, 0]} s={[0.18, 0.04, 0.18]} c={GOLD2} l={0.012} />
      <Cy p={[0, 0.16, 0]} r={0.03} h={0.12} c={GOLD} l={0.012} />
      <Cy p={[0, 0.33, 0]} r={0.07} rt={0.15} h={0.22} c={GOLD} l={0.012} />
      {[-1, 1].map((s) => (
        <P key={s} color={GOLD2} position={[s * 0.17, 0.33, 0]} line={0.01}>
          <torusGeometry args={[0.07, 0.015, 6, 10]} />
        </P>
      ))}
    </>
  );
}
function Medal() {
  return (
    <>
      <Cy p={[0, 0.02, 0]} r={0.13} h={0.04} c="#3a4a63" l={0.012} />
      <Cy p={[0, 0.15, 0]} r={0.02} h={0.22} c={GOLD2} l={0.01} />
      <B p={[0, 0.2, 0.03]} s={[0.08, 0.22, 0.01]} c="#d9463f" l={0.008} />
      <Cy p={[0, 0.28, 0.05]} r={0.11} h={0.025} c={GOLD} l={0.01} rot={[Math.PI / 2, 0, 0]} />
      <Cy p={[0, 0.28, 0.065]} r={0.07} h={0.012} c="#fbe38a" l={0} rot={[Math.PI / 2, 0, 0]} />
    </>
  );
}
function Star() {
  return (
    <>
      <B p={[0, 0.025, 0]} s={[0.22, 0.05, 0.22]} c="#3a4a63" l={0.012} />
      <Cy p={[0, 0.11, 0]} r={0.025} h={0.12} c={GOLD2} l={0.01} />
      <P color={GOLD} position={[0, 0.29, 0]} scale={[1, 1, 0.35]} line={0.012}>
        <octahedronGeometry args={[0.15]} />
      </P>
    </>
  );
}
function Plaque() {
  return (
    <>
      <B p={[0, 0.11, 0]} s={[0.34, 0.22, 0.04]} c={GOLD2} l={0.012} />
      <B p={[0, 0.12, 0.025]} s={[0.24, 0.03, 0.006]} c="#1f2a3d" l={0} />
      <B p={[0, 0.07, 0.025]} s={[0.18, 0.025, 0.006]} c="#1f2a3d" l={0} />
    </>
  );
}

function ECG() {
  const pts: [number, number][] = [[-1.3, 0], [-0.9, 0], [-0.8, 0.12], [-0.65, -0.1], [-0.55, 0.45], [-0.4, -0.3], [-0.3, 0], [0.1, 0], [0.2, 0.12], [0.35, -0.1], [0.45, 0.45], [0.6, -0.3], [0.7, 0], [1.3, 0]];
  return (
    <>
      {pts.slice(1).map(([x, y], i) => {
        const [x0, y0] = pts[i];
        const len = Math.hypot(x - x0, y - y0);
        return <B key={i} p={[(x + x0) / 2, (y + y0) / 2 + 0.1, 0.08]} s={[len + 0.02, 0.035, 0.012]} c="#a6e3d3" e="#a6e3d3" l={0} rot={[0, 0, Math.atan2(y - y0, x - x0)]} />;
      })}
    </>
  );
}

const SHELVES: { y: number; items: [string, number, number][] }[] = [
  { y: 0.8, items: [["cup", -1.2, 1.2], ["medal", -0.4, 1.2], ["plaque", 0.4, 1.3], ["cup", 1.2, 1.1]] },
  { y: 1.465, items: [["star", -1.2, 1.2], ["cup", -0.4, 1.2], ["cup", 0.4, 1.0], ["medal", 1.2, 1.2]] },
  { y: 2.115, items: [["medal", -1.2, 0.9], ["cup", -0.4, 0.9], ["star", 0.4, 0.9], ["plaque", 1.2, 1.0]] },
];

function Item({ kind }: { kind: string }) {
  if (kind === "cup") return <Cup />;
  if (kind === "medal") return <Medal />;
  if (kind === "star") return <Star />;
  return <Plaque />;
}

export default function TrophySet() {
  return (
    <group>
      <Shell stripe="#f7c948" />

      {/* glass trophy case, back on the wall. AABB x -6.1..-2.7, y 0..2.8, z -4.55..-3.65 */}
      <Prop name="trophycase" position={[-4.4, 0, -4.1]}>
        <B p={[0, 0.4, 0]} s={[3.4, 0.8, 0.9]} c="#b98a5e" />
        {[-0.8, 0.8].map((x) => (
          <group key={x}>
            <B p={[x, 0.4, 0.46]} s={[1.5, 0.6, 0.02]} c="#a67a50" l={0.012} />
            <B p={[x * 0.4, 0.4, 0.49]} s={[0.04, 0.2, 0.03]} c="#c0c6cf" l={0.01} />
          </group>
        ))}
        {[-1.66, 1.66].flatMap((x) => [-0.41, 0.41].map((z) => <B key={`${x}${z}`} p={[x, 1.75, z]} s={[0.08, 1.9, 0.08]} c="#b98a5e" l={0.015} />))}
        <B p={[0, 2.73, 0]} s={[3.4, 0.14, 0.9]} c="#b98a5e" />
        <B p={[0, 2.63, 0]} s={[3.0, 0.03, 0.5]} c="#fff4c2" e="#fff4c2" l={0} />
        <Glass p={[0, 1.74, -0.42]} s={[3.2, 1.86, 0.02]} o={0.3} />
        <Glass p={[0, 1.74, 0.42]} s={[3.2, 1.86, 0.02]} />
        <Glass p={[-1.66, 1.74, 0]} s={[0.02, 1.86, 0.8]} />
        <Glass p={[1.66, 1.74, 0]} s={[0.02, 1.86, 0.8]} />
        {[1.45, 2.1].map((y) => (
          <Glass key={y} p={[0, y, 0]} s={[3.2, 0.03, 0.8]} o={0.4} />
        ))}
        {SHELVES.flatMap((sh) =>
          sh.items.map(([kind, x, s], i) => (
            <group key={`${sh.y}${i}`} position={[x, sh.y, 0]} scale={s}>
              <Item kind={kind} />
            </group>
          )),
        )}
      </Prop>

      {/* ECG score wall. AABB x -0.4..2.8, y 1.45..3.25, z -4.59..-4.49 */}
      <Prop name="scorewall" position={[1.2, 2.35, -4.54]}>
        <B p={[0, 0, 0]} s={[3.2, 1.8, 0.1]} c="#2b3447" r={0.04} />
        <B p={[0, 0, 0.06]} s={[3.0, 1.6, 0.03]} c="#0f1a2b" l={0.01} />
        <ECG />
        <B p={[-1.0, -0.55, 0.08]} s={[0.55, 0.22, 0.01]} c="#fbe38a" e="#fbe38a" l={0} />
        <B p={[-0.35, -0.55, 0.08]} s={[0.55, 0.22, 0.01]} c="#f6a6a6" e="#f6a6a6" l={0} />
        <B p={[0.3, -0.55, 0.08]} s={[0.55, 0.22, 0.01]} c="#a6e3d3" e="#a6e3d3" l={0} />
        <B p={[1.0, -0.55, 0.08]} s={[0.55, 0.22, 0.01]} c="#a9d8e6" e="#a9d8e6" l={0} />
        <B p={[-1.0, 0.65, 0.08]} s={[0.7, 0.1, 0.01]} c="#a6e3d3" e="#a6e3d3" l={0} />
        <Sp p={[1.3, 0.65, 0.08]} r={0.04} c="#d9463f" l={0} />
        <Sp p={[1.1, 0.65, 0.08]} r={0.04} c="#a6e3d3" l={0} />
      </Prop>

      {/* coach's desk, front faces +z. AABB x 4.2..6.2, y 0..1.3, z -2.65..-1.75 */}
      <Prop name="coachdesk" position={[5.2, 0, -2.2]}>
        {[-0.72, 0.72].map((x) => (
          <group key={x}>
            <B p={[x, 0.39, 0]} s={[0.5, 0.7, 0.8]} c="#b98a5e" />
            {[0.28, 0.54].map((y) => (
              <group key={y}>
                <B p={[x, y, 0.41]} s={[0.44, 0.2, 0.02]} c="#c9a27a" l={0.012} />
                <B p={[x, y, 0.435]} s={[0.16, 0.03, 0.03]} c="#c0c6cf" l={0.01} />
              </group>
            ))}
          </group>
        ))}
        <B p={[0, 0.45, 0.36]} s={[0.96, 0.5, 0.04]} c="#a67a50" l={0.012} />
        <B p={[0, 0.76, 0]} s={[2.0, 0.07, 0.9]} c="#e0c08f" r={0.02} />
        {/* laptop */}
        <B p={[-0.5, 0.815, 0.05]} s={[0.5, 0.03, 0.34]} c="#c0c6cf" l={0.012} />
        <B p={[-0.5, 0.97, -0.13]} s={[0.5, 0.3, 0.02]} c="#2b3447" l={0.012} rot={[-0.15, 0, 0]} />
        <B p={[-0.5, 0.97, -0.115]} s={[0.42, 0.22, 0.01]} c="#a6e3d3" e="#a6e3d3" l={0} rot={[-0.15, 0, 0]} />
        {/* clipboard, nameplate, pencil cup, mini cup */}
        <B p={[0.55, 0.81, 0.08]} s={[0.3, 0.02, 0.4]} c="#fbe38a" l={0.012} />
        <B p={[0.55, 0.825, 0.1]} s={[0.26, 0.012, 0.32]} c="#fbfaf5" l={0.008} />
        <B p={[0.0, 0.835, 0.3]} s={[0.4, 0.07, 0.05]} c={GOLD} l={0.012} />
        <B p={[0.0, 0.84, 0.327]} s={[0.26, 0.02, 0.005]} c="#1f2a3d" l={0} />
        <Cy p={[0.8, 0.86, -0.3]} r={0.05} h={0.12} c="#a9d8e6" l={0.012} />
        <B p={[0.79, 0.95, -0.3]} s={[0.015, 0.14, 0.015]} c="#d9463f" l={0} rot={[0, 0, 0.15]} />
        <B p={[0.82, 0.95, -0.3]} s={[0.015, 0.14, 0.015]} c="#1f2a3d" l={0} rot={[0, 0, -0.1]} />
        <group position={[0.15, 0.8, -0.22]} scale={0.4}>
          <Cup />
        </group>
        <group position={[-0.9, 0.8, -0.32]}>
          <Cy p={[0, 0.02, 0]} r={0.09} h={0.04} c="#c9a227" l={0.012} />
          <Cy p={[0, 0.2, 0]} r={0.015} h={0.32} c="#c9a227" l={0.01} />
          <Cy p={[0, 0.4, 0]} r={0.14} rt={0.07} h={0.16} c="#fbe38a" l={0.012} e="#fff4c2" />
        </group>
      </Prop>
      {/* desk chair, faces +z. AABB x 4.87..5.53, y 0..1.15, z -3.62..-3.02 */}
      <Prop name="deskchair" position={[5.2, 0, -3.3]}>
        <Cy p={[0, 0.3, 0]} r={0.04} h={0.4} c="#c0c6cf" l={0.012} />
        <Cy p={[0, 0.06, 0]} r={0.28} rt={0.06} h={0.08} c="#3a4a63" l={0.012} />
        <B p={[0, 0.5, 0]} s={[0.55, 0.08, 0.55]} c="#a9d8e6" r={0.03} />
        <B p={[0, 0.88, -0.28]} s={[0.5, 0.55, 0.07]} c="#a9d8e6" r={0.03} />
        {[-0.31, 0.31].map((x) => (
          <B key={x} p={[x, 0.68, 0]} s={[0.05, 0.05, 0.4]} c="#3a4a63" l={0.012} />
        ))}
      </Prop>

      {/* podium. AABB x -6.4..-4.0, y 0..1.2, z 0.4..1.2 */}
      <Prop name="podium" position={[-5.2, 0, 0.8]}>
        <B p={[0, 0.45, 0]} s={[0.8, 0.9, 0.8]} c={GOLD} />
        <B p={[-0.8, 0.3, 0]} s={[0.8, 0.6, 0.8]} c="#c0c6cf" />
        <B p={[0.8, 0.2, 0]} s={[0.8, 0.4, 0.8]} c="#d9a066" />
        <B p={[0, 0.5, 0.405]} s={[0.06, 0.3, 0.01]} c="#fbfaf5" l={0} />
        {[-0.07, 0.07].map((x) => (
          <B key={x} p={[-0.8 + x, 0.35, 0.405]} s={[0.05, 0.22, 0.01]} c="#fbfaf5" l={0} />
        ))}
        {[-0.12, 0, 0.12].map((x) => (
          <B key={x} p={[0.8 + x, 0.2, 0.405]} s={[0.05, 0.16, 0.01]} c="#fbfaf5" l={0} />
        ))}
        <group position={[0, 0.9, 0]} scale={0.7}>
          <Cup />
        </group>
        <group position={[-0.8, 0.6, 0]} scale={0.7}>
          <Medal />
        </group>
        <group position={[0.8, 0.4, 0]} scale={0.7}>
          <Star />
        </group>
      </Prop>

      {/* plants. AABB r 0.4, y 0..1.2 */}
      <Prop name="plant1" position={[-7.0, 0, -3.9]}>
        <Plant />
      </Prop>
      <Prop name="plant2" position={[7.0, 0, -3.9]}>
        <Plant />
      </Prop>
      <Prop name="plant3" position={[-7.0, 0, 2.0]}>
        <Plant />
      </Prop>

      {/* pennant bunting. AABB x 4.0..7.4, y 3.37..4.11, z -4.59..-4.53 */}
      <Prop name="pennants" position={[5.7, 4.1, -4.56]}>
        <B p={[0, 0, 0]} s={[3.4, 0.02, 0.01]} c="#1f2a3d" l={0} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <P key={i} color={["#d9463f", GOLD, "#a9d8e6", "#a6e3d3", "#c9bff0", "#f6a6a6"][i]} position={[-1.4 + i * 0.56, -0.38, 0.01]} rotation={[Math.PI, 0, 0]} scale={[1, 1, 0.12]} line={0.012}>
            <coneGeometry args={[0.2, 0.7, 3]} />
          </P>
        ))}
      </Prop>

      {/* framed certificates. AABB x -7.65..-7.05 and -6.85..-6.25, y 2.0..2.8, z -4.59..-4.53 */}
      {[-7.35, -6.55].map((x, i) => (
        <Prop key={x} name={`frame${i + 1}`} position={[x, 2.4, -4.57]}>
          <B p={[0, 0, 0]} s={[0.6, 0.8, 0.04]} c="#b98a5e" />
          <B p={[0, 0, 0.025]} s={[0.5, 0.7, 0.012]} c="#fbfaf5" l={0.008} />
          <B p={[0, 0.2, 0.035]} s={[0.3, 0.04, 0.005]} c="#1f2a3d" l={0} />
          <B p={[0, 0.1, 0.035]} s={[0.36, 0.025, 0.005]} c="#1f2a3d" l={0} />
          <B p={[0, 0.03, 0.035]} s={[0.36, 0.025, 0.005]} c="#1f2a3d" l={0} />
          <Cy p={[0, -0.18, 0.04]} r={0.07} h={0.01} c="#d9463f" l={0} rot={[Math.PI / 2, 0, 0]} />
        </Prop>
      ))}

      {/* wall clock. AABB x 3.05..3.75, y 2.95..3.65, z -4.575..-4.525 */}
      <Prop name="clock" position={[3.4, 3.3, -4.55]}>
        <Cy p={[0, 0, 0]} r={0.35} h={0.05} c="#fbfaf5" seg={20} rot={[Math.PI / 2, 0, 0]} />
        <B p={[0, 0.1, 0.03]} s={[0.025, 0.2, 0.01]} c="#1f2a3d" l={0} />
        <B p={[0.07, 0, 0.03]} s={[0.14, 0.025, 0.01]} c="#1f2a3d" l={0} />
      </Prop>
    </group>
  );
}
