"use client";

import { useLayoutEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { extend, useThree, type ThreeElement } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { DepthOfField, EffectComposer, N8AO, SMAA, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { PAINT } from "./paint";
import { setOutlines } from "./toon";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* The shared look for every 3D space (lobby, rooms, campus): painterly toon materials (paint.ts),
   a warm key with painted cool shadows, a teal sky fill, a Lightformer studio environment,
   cool ambient occlusion so objects sit IN the room, neutral tone mapping, no bloom or vignette. Quality steps down by itself on slow devices (and the effects turn
   off entirely), so a Chromebook still gets a smooth, good-looking room.

   Kit for set builders:
     <P color=".." line={0.04}><roundedBoxGeometry args={[w, h, d, 4, r]} /></P>
   gives a soft-cornered box (furniture, cushions, panels) that reads hand-made, not blocky. */

extend({ RoundedBoxGeometry });
declare module "@react-three/fiber" {
  interface ThreeElements {
    roundedBoxGeometry: ThreeElement<typeof RoundedBoxGeometry>;
  }
}

export type Quality = "high" | "mid" | "low";

const PEACH = new THREE.Color("#ffd9a8");
const SKY_COOL = new THREE.Color("#bcd8dc");
const GROUND_TEAL = new THREE.Color("#5f8c88");

/** Renderer setup every stage shares: PCF shadows (PCFSoft is gone in three r186+), a neutral
    tone map that keeps the designed palette honest, and the painter's knobs for this tier. */
function useRendererLook(quality: Quality, key: number) {
  const get = useThree((s) => s.get);
  useLayoutEffect(() => {
    const gl = get().gl;
    gl.shadowMap.type = THREE.PCFShadowMap;
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 0.96;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    PAINT.uKey.value = key;
    PAINT.uGrain.value = quality === "low" ? 0.55 : 1;
    setOutlines(quality !== "low");
  }, [get, quality, key]);
}

/** Lights for a room of about `half` units across (half-width of the shadow area).
    Warm low key with painted shadows, a cool teal sky fill, and (above low) a soft studio
    environment built from Lightformers, so rounded things pick up gentle reflections. */
export function StageLights({ half = 9, depth = 8, warm = "#fff4e2", sky = "#f4f8f7", ground = "#cdd8d3", quality = "high" }: { half?: number; depth?: number; warm?: string; sky?: string; ground?: string; quality?: Quality }) {
  const map = quality === "high" ? 2048 : quality === "mid" ? 1024 : 512;
  const keyIntensity = 2.35;
  const keyColor = useMemo(() => new THREE.Color(warm).lerp(PEACH, 0.12), [warm]);
  const skyColor = useMemo(() => new THREE.Color(sky).lerp(SKY_COOL, 0.6), [sky]);
  const groundColor = useMemo(() => new THREE.Color(ground).lerp(GROUND_TEAL, 0.5), [ground]);
  // luminance of the key, so the shader knows what "fully lit" means
  const key = keyIntensity * (0.2126 * keyColor.r + 0.7152 * keyColor.g + 0.0722 * keyColor.b);
  useRendererLook(quality, key);
  return (
    <>
      <hemisphereLight args={[skyColor, groundColor, quality === "low" ? 1.15 : 0.78]} />
      <directionalLight
        position={[7, 10, 6.5]}
        intensity={keyIntensity}
        color={keyColor}
        castShadow={quality !== "low"}
        shadow-mapSize={[map, map]}
        shadow-camera-left={-half}
        shadow-camera-right={half}
        shadow-camera-top={depth}
        shadow-camera-bottom={-depth}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={quality === "high" ? 3 : 2}
        shadow-intensity={0.72}
      />
      {/* cool bounce from the other side, so shade sides keep their form */}
      <directionalLight position={[-7, 4, -4]} intensity={0.22} color="#b9d3db" />
      {quality !== "low" && (
        <Environment resolution={64} frames={1} environmentIntensity={0.36}>
          <color attach="background" args={["#6f9592"]} />
          <Lightformer form="rect" intensity={2.2} color="#fff0dc" position={[4, 6, 6]} scale={[10, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.2} color="#d6ecee" position={[-7, 3, -2]} scale={[8, 5, 1]} target={[0, 0, 0]} />
          <Lightformer form="circle" intensity={1.6} color="#ffffff" position={[0, 9, 0]} scale={4} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={0.6} color="#9ccfc2" position={[0, -3, 5]} scale={[12, 2, 1]} target={[0, 0, 0]} />
        </Environment>
      )}
    </>
  );
}

/** Post effects; off on low quality. Cool-tinted ambient occlusion so contact shade reads as
    painted teal, not grime; no bloom haze. `dof` adds a gentle depth of field for hero shots. */
export function StageFX({ quality, dof }: { quality: Quality; dof?: boolean | { focusDistance?: number; focalLength?: number; bokehScale?: number } }) {
  if (quality === "low") return null;
  const d = typeof dof === "object" ? dof : {};
  return (
    <EffectComposer multisampling={0}>
      <N8AO aoRadius={quality === "high" ? 1.1 : 0.8} intensity={quality === "high" ? 1.6 : 1.2} distanceFalloff={0.5} color="#1d4446" halfRes={quality !== "high"} />
      {dof ? <DepthOfField focusDistance={d.focusDistance ?? 0.02} focalLength={d.focalLength ?? 0.05} bokehScale={d.bokehScale ?? 2.5} /> : <></>}
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      <SMAA />
    </EffectComposer>
  );
}

/** Watches the frame rate and steps quality down (never back up mid-session, to avoid flicker). */
export function useStageQuality(): [Quality, (q: Quality) => void, React.ReactNode] {
  const [q, setQ] = useState<Quality>(() => {
    if (typeof navigator === "undefined") return "high";
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const touch = navigator.maxTouchPoints > 0;
    return mem <= 4 ? "low" : touch ? "mid" : "high";
  });
  const monitor = (
    <PerformanceMonitor
      onDecline={() => setQ((x) => (x === "high" ? "mid" : "low"))}
      flipflops={2}
    />
  );
  return [q, setQ, monitor];
}
