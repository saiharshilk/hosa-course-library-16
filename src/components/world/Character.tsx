"use client";

import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";
import { P } from "./P";
import { toon, INK } from "./toon";
import { lookOf, type Look } from "@/lib/profile";

export interface CharacterHandle {
  root: THREE.Group;
  /** phase advances with distance walked; amount = 0..1 how much it's walking */
  pose: (phase: number, amount: number, time: number) => void;
}

/** scrubs: you and your partner. labcoat: the evaluator. coach: nurse educator. patient: a gown. */
export type Costume = "scrubs" | "labcoat" | "coach" | "patient";

const CREAM = "#fbfaf5";
const BUTTER = "#fbe38a";
const STEEL = "#c0c6cf";

let coatGeo: THREE.LatheGeometry | null = null;
/** An open shell hugging the bean's capsule, from below the knees up to the collar. */
function getCoatGeo() {
  if (coatGeo) return coatGeo;
  const pts: THREE.Vector2[] = [];
  const R = 0.264;
  const bottom = -0.2;
  const top = 0.31;
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const y = bottom + ((top - bottom) * i) / n;
    const dy = Math.max(0, 0.09 - y);
    const r = Math.sqrt(Math.max(0.0004, R * R - dy * dy));
    pts.push(new THREE.Vector2(i === 0 ? 0.06 : r + (y < 0 ? 0.012 : 0), y));
  }
  // leave a front opening so the scrubs show through
  coatGeo = new THREE.LatheGeometry(pts, 28, 0.42, Math.PI * 2 - 0.84);
  return coatGeo;
}

/** Stethoscope round the neck: a torus plus two tubes and a chest piece. */
function Stethoscope({ z }: { z: number }) {
  return (
    <group>
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(INK)}>
        <torusGeometry args={[0.262, 0.012, 6, 28]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.07, 0.19, z + 0.012]} rotation={[0, 0, s * 0.18]} material={toon(INK)}>
          <cylinderGeometry args={[0.009, 0.009, 0.2, 6]} />
        </mesh>
      ))}
      <P color={STEEL} position={[0.045, 0.08, z + 0.02]} rotation={[Math.PI / 2, 0, 0]} line={0.01}>
        <cylinderGeometry args={[0.035, 0.035, 0.016, 14]} />
      </P>
    </group>
  );
}

function Glasses({ kind }: { kind: "round" | "square" }) {
  const sq = kind === "square";
  return (
    <group position={[0, 0.5, 0.238]}>
      {[-0.085, 0.085].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, sq ? Math.PI / 4 : 0]} material={toon(INK)}>
          <torusGeometry args={sq ? [0.058, 0.009, 6, 4] : [0.052, 0.009, 6, 18]} />
        </mesh>
      ))}
      <mesh position={[0, 0.005, 0]} material={toon(INK)}>
        <boxGeometry args={[0.04, 0.01, 0.01]} />
      </mesh>
    </group>
  );
}

/** Surgical cap (snug) or bouffant (puffy). */
function Cap({ kind, color }: { kind: "surgical" | "bouffant"; color: string }) {
  if (kind === "bouffant")
    return (
      <P color={color} position={[0, 0.56, 0]} scale={[1.08, 0.85, 1.08]} line={0.02}>
        <sphereGeometry args={[0.27, 18, 10, 0, Math.PI * 2, 0, 1.35]} />
      </P>
    );
  return (
    <group>
      <P color={color} position={[0, 0.53, 0]} line={0.02}>
        <sphereGeometry args={[0.262, 18, 10, 0, Math.PI * 2, 0, 1.15]} />
      </P>
      <P color={color} position={[0, 0.63, -0.26]} rotation={[0.5, 0, 0]} line={0.012}>
        <boxGeometry args={[0.06, 0.07, 0.02]} />
      </P>
    </group>
  );
}

/** A slim bean health-care worker. Original design, built from primitives.
    `costume` picks the outfit; `look` adds the player's choices (glasses, cap, stethoscope). */
export const Character = forwardRef<
  CharacterHandle,
  { color: string; scale?: number; costume?: Costume; clipboard?: boolean; look?: Partial<Look> | null; children?: React.ReactNode }
>(function Character({ color, scale = 1, costume = "scrubs", clipboard, look, children }, ref) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);

  const L = useMemo(() => lookOf(look), [look]);
  const coat = costume === "labcoat";
  const gown = costume === "patient";
  const bodyColor = gown ? "#a9d8e6" : costume === "coach" ? "#a6e3d3" : color;
  const sleeve = coat ? CREAM : bodyColor;
  const front = coat ? 0.266 : 0.252;
  const holds = clipboard ?? !gown;
  const steth = coat || costume === "coach" || (costume === "scrubs" && L.stethoscope);
  const glasses = coat ? "round" : L.glasses;

  useImperativeHandle(ref, () => ({
    get root() {
      return root.current!;
    },
    pose(phase, amount, time) {
      const swing = Math.sin(phase) * 0.7 * amount;
      if (legL.current) legL.current.rotation.x = swing;
      if (legR.current) legR.current.rotation.x = -swing;
      if (armL.current) armL.current.rotation.x = -swing * 0.8;
      if (armR.current) armR.current.rotation.x = swing * 0.4;
      if (body.current) {
        body.current.position.y = 0.42 + Math.abs(Math.sin(phase)) * 0.07 * amount + Math.sin(time * 2) * 0.012 * (1 - amount);
        body.current.rotation.z = Math.sin(phase) * 0.06 * amount;
        body.current.rotation.x = 0.1 * amount;
      }
      if (eyes.current) eyes.current.scale.y = time % 3.6 < 0.12 ? 0.1 : 1;
    },
  }));

  return (
    <group ref={root} scale={scale}>
      {[
        [legL, -0.1],
        [legR, 0.1],
      ].map(([r, x]) => (
        <group key={x as number} ref={r as React.RefObject<THREE.Group>} position={[x as number, 0.32, 0]}>
          {/* scrub trousers in the top's colour, then a clog */}
          <P color={gown ? "#a9d8e6" : bodyColor} position={[0, -0.15, 0]} line={0}>
            <capsuleGeometry args={[0.055, 0.17, 4, 8]} />
          </P>
          <P color={CREAM} position={[0, -0.25, 0.04]} scale={[1, 0.8, 1.25]} line={0.015}>
            <sphereGeometry args={[0.07, 12, 10]} />
          </P>
        </group>
      ))}
      <group ref={body} position={[0, 0.42, 0]}>
        <P color={bodyColor} position={[0, 0.3, 0]} line={0.026}>
          <capsuleGeometry args={[0.25, 0.42, 8, 20]} />
        </P>
        {/* face */}
        <group ref={eyes} position={[0, 0.5, 0.225]}>
          {[-0.085, 0.085].map((x) => (
            <mesh key={x} position={[x, 0, 0]} material={toon(INK)} scale={[1, 1.35, 0.6]}>
              <sphereGeometry args={[0.04, 12, 12]} />
            </mesh>
          ))}
        </group>
        <mesh position={[0, 0.38, 0.245]} material={toon("#f28b82")} scale={[1.6, 0.6, 0.5]}>
          <sphereGeometry args={[0.03, 10, 10]} />
        </mesh>

        {/* scrubs V-neck */}
        {!gown && (
          <group position={[0, 0.2, 0.251]}>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.035, 0.03, 0]} rotation={[0, 0, s * 0.5]} material={toon(CREAM)}>
                <boxGeometry args={[0.022, 0.13, 0.006]} />
              </mesh>
            ))}
          </group>
        )}
        {/* gown ties */}
        {gown && (
          <mesh position={[0, 0.27, 0.252]} material={toon(CREAM)}>
            <boxGeometry args={[0.22, 0.02, 0.006]} />
          </mesh>
        )}

        {coat && (
          <group>
            <P color={CREAM} line={0.03}>
              <primitive object={getCoatGeo()} attach="geometry" />
            </P>
            {/* lapels and a breast pocket with a pen */}
            {[-1, 1].map((s) => (
              <P key={s} color={CREAM} position={[s * 0.1, 0.19, front - 0.01]} rotation={[0, -s * 0.33, s * -0.24]} line={0.012}>
                <boxGeometry args={[0.065, 0.22, 0.018]} />
              </P>
            ))}
            <P color={CREAM} position={[-0.13, 0.05, front - 0.005]} rotation={[0, 0.45, 0]} line={0.01}>
              <boxGeometry args={[0.07, 0.06, 0.012]} />
            </P>
            <mesh position={[-0.12, 0.1, front]} rotation={[0, 0.45, 0]} material={toon("#c9403a")}>
              <boxGeometry args={[0.01, 0.06, 0.01]} />
            </mesh>
          </group>
        )}

        {/* lanyard and badge (scrubs and coach) */}
        {(costume === "scrubs" || costume === "coach") && (
          <group>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.06, 0.2, front + 0.004]} rotation={[0, 0, s * 0.32]} material={toon(INK)}>
                <boxGeometry args={[0.012, 0.18, 0.006]} />
              </mesh>
            ))}
            <P color={CREAM} position={[0.0, 0.07, front + 0.008]} line={0.01}>
              <boxGeometry args={[0.08, 0.1, 0.01]} />
            </P>
            <mesh position={[0, 0.09, front + 0.014]} material={toon(L.badge)}>
              <boxGeometry args={[0.06, 0.025, 0.004]} />
            </mesh>
          </group>
        )}

        {steth && <Stethoscope z={front} />}
        {glasses !== "none" && <Glasses kind={glasses} />}
        {costume === "scrubs" && L.cap !== "none" && <Cap kind={L.cap} color={L.capColor} />}

        {/* arms */}
        <group ref={armL} position={[-0.275, 0.25, 0]}>
          <P color={sleeve} position={[0, -0.12, 0]} line={0.02}>
            <capsuleGeometry args={[0.045, 0.17, 4, 8]} />
          </P>
          {/* coach's watch */}
          {costume === "coach" && (
            <mesh position={[0, -0.2, 0]} rotation={[0, 0, 0]} material={toon(INK)}>
              <torusGeometry args={[0.048, 0.012, 6, 14]} />
            </mesh>
          )}
        </group>
        <group ref={armR} position={[0.275, 0.25, 0]}>
          <P color={sleeve} position={[0, -0.12, 0]} line={0.02}>
            <capsuleGeometry args={[0.045, 0.17, 4, 8]} />
          </P>
          {/* clipboard: butter board, cream sheet, ink clip */}
          <group position={[0.03, -0.26, 0.08]} rotation={[-0.35, 0, 0]} visible={holds}>
            <P color={BUTTER} line={0.015}>
              <boxGeometry args={[0.02, 0.2, 0.15]} />
            </P>
            <mesh position={[0.012, -0.01, 0]} material={toon(CREAM)}>
              <boxGeometry args={[0.006, 0.16, 0.12]} />
            </mesh>
            <mesh position={[0.012, 0.09, 0]} material={toon(INK)}>
              <boxGeometry args={[0.012, 0.025, 0.05]} />
            </mesh>
          </group>
        </group>
        {children}
      </group>
      {/* soft blob shadow */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.3, 24]} />
        <meshBasicMaterial color={INK} transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </group>
  );
});
