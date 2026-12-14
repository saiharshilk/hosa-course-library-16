"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { StageFX, StageLights, useStageQuality } from "@/components/world/Stage";
import { LineScale } from "@/components/world/P";
import { Buildings } from "./Buildings";
import { Grounds } from "./Grounds";
import { Interiors } from "./Interiors";
import { Life } from "./Life";
import { overlapReport } from "./layout";
import { rig, SHOTS } from "./rig";

/* The campus scene: a teaching-hospital block floating in the teal field. */

export const FIELD = "#0f5c57";

const ease = (t: number) => t * t * (3 - 2 * t);
const v = new THREE.Vector3();
const a = new THREE.Vector3();
const b = new THREE.Vector3();

function CameraRig() {
  const cur = useRef(rig.f);
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock, camera, size }, dt) => {
    const cam = camera as THREE.PerspectiveCamera;
    const phone = size.width / size.height < 0.8;
    if (rig.reduced) cur.current = Math.round(rig.f);
    else cur.current += (rig.f - cur.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 2.6));
    const f = THREE.MathUtils.clamp(cur.current, 0, SHOTS.length - 1);
    const i = Math.min(Math.floor(f), SHOTS.length - 2);
    const t = ease(f - i);
    const s0 = SHOTS[i];
    const s1 = SHOTS[i + 1];
    const place = (s: typeof s0, out: THREE.Vector3) => {
      out.set(...s.pos);
      if (phone) {
        const tg = v.set(...s.look);
        out.sub(tg).multiplyScalar(s.m).add(tg);
      }
      return out;
    };
    place(s0, a);
    place(s1, b);
    cam.position.lerpVectors(a, b, t);
    look.lerpVectors(a.set(...s0.look), b.set(...s1.look), t);
    if (!rig.reduced) {
      const k = clock.elapsedTime;
      cam.position.x += Math.sin(k * 0.13) * 0.18;
      cam.position.y += Math.sin(k * 0.17) * 0.08;
    }
    cam.lookAt(look);
    const fov = phone ? 42 : 30;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    // slide the subject clear of the panel: sideways on wide screens, upward on phones
    const sx = phone ? 0 : THREE.MathUtils.lerp(s0.sx, s1.sx, t);
    // on narrower desktop windows the hero type stacks taller, so lift the opening shot further
    const narrow = THREE.MathUtils.clamp((1.6 - size.width / size.height) / 0.5, 0, 1) * THREE.MathUtils.clamp(1 - f, 0, 1) * 0.09;
    const sy = phone ? THREE.MathUtils.lerp(s0.my, s1.my, t) : THREE.MathUtils.lerp(s0.dy ?? 0, s1.dy ?? 0, t) + narrow;
    cam.setViewOffset(size.width, size.height, -sx * size.width, sy * size.height, size.width, size.height);
  });
  return null;
}

/** A soft, darker pool in the field under the island so it reads as floating. */
function FloatShadow() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, "rgba(6,40,38,0.55)");
    grd.addColorStop(1, "rgba(6,40,38,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh position={[0, -9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[70, 56]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} fog={false} />
    </mesh>
  );
}

function Ready({ onReady }: { onReady?: () => void }) {
  const n = useRef(0);
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    if (++n.current > 6) {
      done.current = true;
      onReady?.();
    }
  });
  return null;
}

export default function Campus({ onReady, animate = true }: { onReady?: () => void; animate?: boolean }) {
  const [quality, , monitor] = useStageQuality();
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      const r = overlapReport();
      if (r.length) console.error(`[campus] ${r.length} overlaps:\n${r.join("\n")}`);
      else console.info("[campus] overlap check: clear");
    }
  }, []);
  return (
    <Canvas
      shadows={quality !== "low"}
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      gl={{ antialias: quality === "low", powerPreference: "high-performance" }}
      camera={{ fov: 30, near: 0.3, far: 220, position: SHOTS[0].pos }}
    >
      {monitor}
      <color attach="background" args={[FIELD]} />
      <fog attach="fog" args={[FIELD, 70, 150]} />
      {/* the kit's key light sits close for a room; scaled up so its shadow camera clears the whole block */}
      <group scale={3}>
        <StageLights half={23} depth={21} quality={quality} sky="#f4f1e8" ground="#5f8f86" warm="#fff1dc" />
      </group>
      <CameraRig />
      {/* seen from far away, so drawn lines are heavier than in a room */}
      <LineScale.Provider value={3.6}>
        <Grounds animate={animate} />
        <Buildings />
        <Interiors />
        <Life animate={animate} />
      </LineScale.Provider>
      <FloatShadow />
      <StageFX quality={quality} />
      <Ready onReady={onReady} />
    </Canvas>
  );
}
