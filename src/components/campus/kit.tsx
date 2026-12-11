"use client";

import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { hullGeometry, outlineMaterial, toon } from "@/components/world/toon";

/* Small kit for the campus: instanced repeats and a few shared geometries. */

export interface Item {
  p: [number, number, number];
  r?: [number, number, number];
  s?: [number, number, number] | number;
  c?: string;
}

const tmp = new THREE.Object3D();
const col = new THREE.Color();

/** One draw call for many copies. Per-instance colour multiplies the material colour, so pass
    color "#ffffff" when every copy carries its own `c`. */
export function Inst({
  geo,
  color = "#ffffff",
  emissive,
  items,
  shadow = true,
  receive = true,
  line = 0.035,
}: {
  geo: THREE.BufferGeometry;
  color?: string;
  emissive?: string;
  items: Item[];
  shadow?: boolean;
  receive?: boolean;
  /** drawn outline weight in world units; 0 for none (emissive repeats get none) */
  line?: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const hullRef = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    items.forEach((it, i) => {
      tmp.position.set(...it.p);
      tmp.rotation.set(...(it.r ?? [0, 0, 0]));
      const s = it.s ?? 1;
      if (typeof s === "number") tmp.scale.setScalar(s);
      else tmp.scale.set(...s);
      tmp.updateMatrix();
      m.setMatrixAt(i, tmp.matrix);
      if (it.c) m.setColorAt(i, col.set(it.c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
    const h = hullRef.current;
    if (h) {
      h.instanceMatrix.copy(m.instanceMatrix);
      h.instanceMatrix.needsUpdate = true;
      h.computeBoundingSphere();
    }
  }, [items]);
  if (!items.length) return null;
  const outline = line > 0 && !emissive;
  return (
    <>
      <instancedMesh ref={ref} args={[geo, toon(color, emissive), items.length]} castShadow={shadow} receiveShadow={receive} />
      {outline && <instancedMesh ref={hullRef} args={[hullGeometry(geo), outlineMaterial(line, color === "#ffffff" ? undefined : color), items.length]} raycast={() => null} />}
    </>
  );
}

/* shared unit geometries: build once, scale per instance */
let G: ReturnType<typeof make> | null = null;
function make() {
  const box = new THREE.BoxGeometry(1, 1, 1);
  const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
  const cyl6 = new THREE.CylinderGeometry(0.5, 0.5, 1, 6);
  const crown = new THREE.IcosahedronGeometry(0.5, 1);
  crown.translate(0, 0, 0);
  const cone = new THREE.ConeGeometry(0.5, 1, 7);
  const sphere = new THREE.SphereGeometry(0.5, 12, 8);
  return { box, cyl, cyl6, crown, cone, sphere };
}
export function geos() {
  if (!G) G = make();
  return G;
}
