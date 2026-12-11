"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Character, type CharacterHandle, type Costume } from "@/components/world/Character";
import { P } from "@/components/world/P";
import { toon } from "@/components/world/toon";
import { BLOCKS, FLOOR, LOOP } from "./layout";

/* Slow life on the island: people on their rounds, a car on the drop-off loop, roof beacons, clouds. */

const PEOPLE = 0.45;

interface WalkerProps {
  path: [number, number][];
  speed?: number;
  color: string;
  costume?: Costume;
  offset?: number;
  y?: number;
  animate: boolean;
  /** stand still facing this way instead of walking */
  still?: number;
}

function Walker({ path, speed = 0.35, color, costume = "scrubs", offset = 0, y = 0.045, animate, still }: WalkerProps) {
  const ref = useRef<CharacterHandle>(null);
  // ping-pong along the polyline
  const seg = useMemo(() => {
    const pts = [...path, ...path.slice(0, -1).reverse()];
    const lens: number[] = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      lens.push(l);
      total += l;
    }
    return { pts, lens, total };
  }, [path]);
  const place = (t: number) => {
    let d = (((t * speed + offset * seg.total) % seg.total) + seg.total) % seg.total;
    for (let i = 0; i < seg.lens.length; i++) {
      if (d <= seg.lens[i]) {
        const a = seg.pts[i];
        const b = seg.pts[i + 1];
        const k = d / seg.lens[i];
        return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, ry: Math.atan2(b[0] - a[0], b[1] - a[1]) };
      }
      d -= seg.lens[i];
    }
    return { x: path[0][0], z: path[0][1], ry: 0 };
  };
  useFrame(({ clock }) => {
    const c = ref.current;
    if (!c?.root) return;
    const t = animate ? clock.elapsedTime : 0;
    if (still !== undefined) {
      c.root.position.set(path[0][0], y, path[0][1]);
      c.root.rotation.y = still;
      c.pose(0, 0, t);
      return;
    }
    const p = place(t);
    c.root.position.set(p.x, y, p.z);
    c.root.rotation.y = p.ry;
    c.pose(t * speed * 9, animate ? 1 : 0, t);
  });
  return <Character ref={ref} color={color} costume={costume} scale={PEOPLE} clipboard={costume === "labcoat"} />;
}

function LoopCar({ animate }: { animate: boolean }) {
  const g = useRef<THREE.Group>(null);
  const r = (LOOP.r0 + LOOP.r1) / 2;
  useFrame(({ clock }) => {
    if (!g.current) return;
    const a = animate ? clock.elapsedTime * 0.22 : 1.2;
    g.current.position.set(LOOP.x + Math.cos(a) * r, 0.02, LOOP.z + Math.sin(a) * r);
    g.current.rotation.y = -a; // counter-clockwise, nose along the tangent
  });
  return (
    <group ref={g}>
      <P color="#e2674f" position={[0, 0.24, 0]}>
        <boxGeometry args={[0.78, 0.28, 1.55]} />
      </P>
      <P color="#3c5f66" position={[0, 0.48, -0.1]}>
        <boxGeometry args={[0.66, 0.24, 0.82]} />
      </P>
      {[-0.36, 0.36].map((x) =>
        [-0.48, 0.48].map((z) => (
          <P key={`${x}${z}`} color="#2b3436" position={[x, 0.13, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.1, 10]} />
          </P>
        )),
      )}
    </group>
  );
}

function Beacons({ animate }: { animate: boolean }) {
  const tower = BLOCKS.find((b) => b.name === "main tower")!;
  const H = tower.floors * FLOOR;
  const mats = useMemo(() => [0, 1].map(() => new THREE.MeshStandardMaterial({ color: "#e2674f", emissive: "#e2674f", emissiveIntensity: 1 })), []);
  useFrame(({ clock }) => {
    const on = animate ? (clock.elapsedTime % 1.6 < 0.25 ? 1.8 : 0.15) : 1;
    mats.forEach((m) => (m.emissiveIntensity = on));
  });
  const spots: [number, number][] = [
    [tower.x0 + 0.3, tower.z0 + 0.3],
    [tower.x1 - 0.3, tower.z1 - 0.3],
  ];
  return (
    <group>
      {spots.map(([x, z], i) => (
        <group key={i} position={[x, H + 0.27, z]}>
          <mesh position={[0, 0.3, 0]} material={toon("#3d4b52")}>
            <cylinderGeometry args={[0.025, 0.025, 0.6, 6]} />
          </mesh>
          <mesh position={[0, 0.64, 0]} material={mats[i]}>
            <sphereGeometry args={[0.07, 10, 8]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Soft low-poly clouds drifting past, some below the island to give it air. */
function Clouds({ animate }: { animate: boolean }) {
  const g = useRef<THREE.Group>(null);
  const clouds = useMemo(
    () => [
      { p: [-30, 9, -18], s: 2.2 },
      { p: [26, 12, -24], s: 2.8 },
      { p: [38, -12, -12], s: 2.4 },
      { p: [-34, -6, 14], s: 3 },
      { p: [-10, -8, 30], s: 2.6 },
    ],
    [],
  );
  useFrame(({ clock }) => {
    if (!g.current || !animate) return;
    g.current.children.forEach((c, i) => {
      c.position.x = clouds[i].p[0] + Math.sin(clock.elapsedTime * 0.04 + i) * 3;
    });
  });
  const mat = toon("#f5f2ea");
  return (
    <group ref={g}>
      {clouds.map((c, i) => (
        <group key={i} position={c.p as [number, number, number]} scale={c.s}>
          {[
            [0, 0, 0, 1],
            [0.9, -0.15, 0.2, 0.75],
            [-0.85, -0.2, -0.1, 0.7],
            [0.3, 0.35, -0.2, 0.7],
          ].map(([x, y, z, s], j) => (
            <mesh key={j} position={[x, y, z]} scale={[s * 1.25, s * 0.8, s]} material={mat}>
              <icosahedronGeometry args={[0.9, 1]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export function Life({ animate }: { animate: boolean }) {
  return (
    <group>
      {/* plaza and street */}
      <Walker animate={animate} path={[[-15, -1.0], [11.5, -1.0]]} speed={0.32} color="#7fa9cc" offset={0.1} />
      <Walker animate={animate} path={[[11, -1.6], [-14.5, -1.6]]} speed={0.28} color="#cfcbe3" costume="labcoat" offset={0.55} />
      <Walker animate={animate} path={[[-7.5, -0.7], [6.5, -0.7]]} speed={0.3} color="#b4dcd0" offset={0.3} />
      <Walker animate={animate} path={[[-18, 14.8], [18, 14.8]]} speed={0.34} color="#e3b9b4" offset={0.2} />
      <Walker animate={animate} path={[[17, 14.8], [-16, 14.8]]} speed={0.3} color="#86a9ca" offset={0.7} />
      <Walker animate={animate} path={[[1.25, 10.4], [1.25, 7.9]]} speed={0.25} color="#8cb8a0" offset={0.4} />
      {/* exam hall: the proctor walks the front */}
      <Walker animate={animate} path={[[-15.5, -6.92], [-7.5, -6.92]]} speed={0.22} color="#cfcbe3" costume="labcoat" y={0.06} />
      {/* library: one between the stacks, one at a table */}
      <Walker animate={animate} path={[[-4.4, -5.2], [3.4, -5.2]]} speed={0.2} color="#c3bddb" y={0.06} offset={0.2} />
      <Walker animate={animate} path={[[1.3, -2.0]]} still={Math.PI} color="#9fc2b5" y={0.06} />
      {/* skills lab: the evaluator watches, the competitor works at the table */}
      <Walker animate={animate} path={[[7.75, -5.9]]} still={-Math.PI / 2} color="#cfcbe3" costume="labcoat" y={0.06} />
      <Walker animate={animate} path={[[5.95, -4.35], [7.5, -4.35]]} speed={0.12} color="#7fa9cc" y={0.06} offset={0.5} />
      {/* ambulance bay: a paramedic by the first ambulance */}
      <Walker animate={animate} path={[[12.6, -3.4]]} still={0.4} color="#2f5a63" y={0.045} />
      <LoopCar animate={animate} />
      <Beacons animate={animate} />
      <Clouds animate={animate} />
    </group>
  );
}
