"use client";

import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { P } from "../P";
import { toon } from "../toon";

export type V3 = [number, number, number];

/** A soft-cornered, inked box: the basic furniture block. */
export function RB({
  size,
  r = 0.05,
  color,
  emissive,
  line = 0.03,
  ...props
}: { size: V3; r?: number; color: string; emissive?: string; line?: number } & Omit<React.ComponentProps<"mesh">, "children">) {
  return (
    <P color={color} emissive={emissive} line={line} {...props}>
      <roundedBoxGeometry args={[size[0], size[1], size[2], 3, Math.min(r, size[0] / 2.1, size[1] / 2.1, size[2] / 2.1)]} />
    </P>
  );
}

/** A plain un-inked box (decals, tile lines, stripes). */
export function Slab({ p, s, c, emissive }: { p: V3; s: V3; c: string; emissive?: string }) {
  return (
    <mesh position={p} material={toon(c, emissive)} receiveShadow raycast={() => {}}>
      <boxGeometry args={s} />
    </mesh>
  );
}

export interface Item {
  p: V3;
  s?: V3;
  r?: V3;
  c?: string;
}

/** Instanced copies of one geometry (pass the geometry as the child). `items` must be stable. */
export function Inst({ items, color = "#ffffff", shadow = true, children }: { items: Item[]; color?: string; shadow?: boolean; children: ReactNode }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const colored = items.some((i) => i.c);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    items.forEach((it, i) => {
      o.position.set(...it.p);
      o.rotation.set(...(it.r ?? [0, 0, 0]));
      o.scale.set(...(it.s ?? [1, 1, 1]));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      if (it.c) m.setColorAt(i, c.set(it.c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [items]);
  return (
    <instancedMesh
      key={items.length + (colored ? "c" : "")}
      ref={ref}
      args={[undefined, undefined, items.length]}
      material={toon(colored ? "#ffffff" : color)}
      castShadow={shadow}
      receiveShadow
      frustumCulled={false}
      raycast={() => {}}
    >
      {children}
    </instancedMesh>
  );
}

const LEAVES = [[0, 0.98, 0, 0.42], [0.26, 1.28, 0.05, 0.3], [-0.24, 1.32, -0.05, 0.3], [0.02, 1.52, 0.02, 0.24]];

/** A plant in a white pot. Footprint at scale 0.9: about 1.0 wide, 0.7 deep, 1.6 tall. */
export function Plant({ pot = "#fbfaf5", s = 0.9 }: { pot?: string; s?: number }) {
  return (
    <group scale={s}>
      <P color={pot} position={[0, 0.28, 0]} line={0.03}>
        <cylinderGeometry args={[0.3, 0.23, 0.56, 14]} />
      </P>
      <P color={pot} position={[0, 0.58, 0]} line={0.025}>
        <cylinderGeometry args={[0.34, 0.34, 0.1, 14]} />
      </P>
      <mesh position={[0, 0.63, 0]} material={toon("#6b4b3a")}>
        <cylinderGeometry args={[0.28, 0.28, 0.02, 12]} />
      </mesh>
      {LEAVES.map(([px, py, pz, r], j) => (
        <P key={j} color={j % 2 ? "#6fb488" : "#8cc98a"} position={[px, py, pz]} line={0.025}>
          <icosahedronGeometry args={[r, 1]} />
        </P>
      ))}
    </group>
  );
}

/** A red cross, flat, facing +z. `t` is the arm thickness. */
export function Cross({ size = 0.3, t = 0.1, color = "#c9403a", z = 0 }: { size?: number; t?: number; color?: string; z?: number }) {
  return (
    <group position={[0, 0, z]}>
      <mesh material={toon(color)} raycast={() => {}}>
        <boxGeometry args={[size, t, 0.02]} />
      </mesh>
      <mesh material={toon(color)} raycast={() => {}}>
        <boxGeometry args={[t, size, 0.02]} />
      </mesh>
    </group>
  );
}

/* ---------- a flat sign with painted text, facing +z ---------- */

export interface LabelLine {
  t: string;
  size: number;
  color?: string;
}
const cache = new Map<string, THREE.CanvasTexture>();
function makeTexture(lines: LabelLine[], bg: string, ratio: number): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const key = JSON.stringify([lines, bg, Math.round(ratio * 100)]);
  const hit = cache.get(key);
  if (hit) return hit;
  const W = 512;
  const H = Math.max(32, Math.round(W / ratio));
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  if (!g) return null;
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  g.textAlign = "center";
  g.textBaseline = "middle";
  const total = lines.reduce((a, l) => a + l.size * 1.2, 0) * H;
  let y = (H - total) / 2;
  for (const l of lines) {
    const px = l.size * H;
    g.font = `800 ${px}px system-ui, sans-serif`;
    g.fillStyle = l.color ?? "#1f2a3d";
    const wide = g.measureText(l.t).width;
    if (wide > W * 0.92) g.font = `800 ${(px * W * 0.92) / wide}px system-ui, sans-serif`;
    g.fillText(l.t, W / 2, y + px * 0.6);
    y += px * 1.2;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

export function Label({ w, h, lines, bg = "#fbfaf5", ...props }: { w: number; h: number; lines: LabelLine[]; bg?: string } & Omit<React.ComponentProps<"mesh">, "children">) {
  const tex = useMemo(() => makeTexture(lines, bg, w / h), [lines, bg, w, h]);
  return (
    <mesh raycast={() => {}} {...props}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} color={tex ? "#ffffff" : bg} toneMapped={false} />
    </mesh>
  );
}
