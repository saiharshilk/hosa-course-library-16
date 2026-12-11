"use client";

import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { hullGeometry, outlineMaterial, toon } from "./toon";

/** Outline width scale against the old sticker look: thinner, drawn, not cartoon. */
const LINE_SCALE = 0.7;
const DEFAULT_LINE = 0.016;
const noRaycast = () => {};

/** Multiplies outline weight for everything inside, e.g. a far-away miniature like the campus. */
export const LineScale = createContext(1);

/** A painted mesh with a thin drawn outline in deep teal ink tinted by its own colour.
    `line` is the outline weight in world units (0 turns it off). */
export function P({
  children,
  color,
  emissive,
  line = DEFAULT_LINE,
  ...props
}: { children: ReactNode; color: string; emissive?: string; line?: number } & Omit<
  React.ComponentProps<"mesh">,
  "children"
>) {
  const ref = useRef<THREE.Mesh>(null);
  const width = line * LINE_SCALE * useContext(LineScale);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh || width <= 0 || emissive) return;
    let src = mesh.geometry;
    const hull = new THREE.Mesh(hullGeometry(src), outlineMaterial(width, color));
    hull.raycast = noRaycast;
    hull.castShadow = false;
    hull.receiveShadow = false;
    hull.userData.outline = true;
    // geometry can be swapped when args change; follow it
    hull.onBeforeRender = () => {
      if (mesh.geometry !== src) {
        src = mesh.geometry;
        hull.geometry = hullGeometry(src);
      }
    };
    mesh.add(hull);
    return () => {
      mesh.remove(hull);
    };
  }, [width, color, emissive]);

  return (
    <mesh ref={ref} castShadow receiveShadow material={toon(color, emissive)} {...props}>
      {children}
    </mesh>
  );
}
