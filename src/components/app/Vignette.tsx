"use client";

import { useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { SETS } from "@/components/rooms/sets";
import { StageLights } from "@/components/world/Stage";
import type { RoomId } from "@/lib/rooms";

/* A small live render of one clinic room for a page header. Fixed, art-directed camera per room
   (a low, cinematic three-quarter view from inside the room on the props that matter), soft stage light, transparent
   background so the header's colour band shows through. Loaded lazily by RoomVignette. */

type V3 = [number, number, number];
export interface Shot {
  pos: V3;
  look: V3;
  fov: number;
}

/* Room coordinates: x -8..8, back wall face at z -4.6, floor at y 0. */
export const SHOTS: Partial<Record<RoomId, Shot>> = {
  // exam table, tray stand, supply cart and the evaluator's desk along the back wall
  skills: { pos: [5.9, 2.1, 3.1], look: [-0.2, 0.9, -2.5], fov: 44 },
  // two rows of desks and the proctor's desk
  exam: { pos: [6.2, 2.3, 4.4], look: [-1.5, 0.8, -1.8], fov: 44 },
  // the two beds, monitor and IV pole
  ward: { pos: [2.6, 2.3, 2.6], look: [-3.6, 0.8, -2.8], fov: 44 },
  // sofa, beanbags, card table and the term board
  nook: { pos: [0.8, 2.2, 3.6], look: [-5.0, 0.9, -1.0], fov: 44 },
  // shelves along the back, crash cart and boxes
  supply: { pos: [5.6, 2.3, 2.2], look: [-1.5, 1.1, -3.6], fov: 44 },
  // bookcases, reading table and chairs
  library: { pos: [5.0, 2.3, 3.2], look: [-1.0, 1.1, -3.0], fov: 44 },
  // trophy case, podium and the coach's desk
  trophy: { pos: [2.4, 2.3, 3.6], look: [-4.0, 1.1, -2.4], fov: 44 },
  buzz: { pos: [6.0, 6.0, 7.4], look: [0, 0.8, -1.6], fov: 38 },
};

function Rig({ shot, drift }: { shot: Shot; drift: boolean }) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    camera.position.set(...shot.pos);
    camera.lookAt(...shot.look);
    invalidate();
  }, [camera, shot, invalidate]);
  useFrame(({ clock }) => {
    if (!drift) return;
    // a very slow orbit of a few degrees, like a model turning on a stand
    const t = clock.elapsedTime;
    const [px, py, pz] = shot.pos;
    const [lx, , lz] = shot.look;
    const dx = px - lx;
    const dz = pz - lz;
    const a = Math.sin(t * 0.09) * 0.07;
    const c = Math.cos(a);
    const s = Math.sin(a);
    camera.position.set(lx + dx * c - dz * s, py + Math.sin(t * 0.13) * 0.12, lz + dx * s + dz * c);
    camera.lookAt(...shot.look);
  });
  return null;
}

export default function Vignette({ room, drift = true, onReady }: { room: RoomId; drift?: boolean; onReady?: () => void }) {
  const Set = SETS[room];
  const shot = SHOTS[room] ?? SHOTS.skills!;
  return (
    <Canvas
      shadows
      frameloop={drift ? "always" : "demand"}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      camera={{ fov: shot.fov, near: 0.1, far: 60, position: shot.pos }}
      onCreated={() => onReady?.()}
      style={{ background: "transparent" }}
    >
      <Rig shot={shot} drift={drift} />
      <StageLights half={9} depth={8} quality="mid" />
      <Set />
    </Canvas>
  );
}
