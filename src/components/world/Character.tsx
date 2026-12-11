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
const BUTTER = "#e9d9a6";
const STEEL = "#c0c6cf";
const LINE_INK = "#173a3a";

/* Figurine proportions: the bean keeps its 0.25 radius but stands a little taller.
   Torso capsule centre and length inside the body group; the head is the top hemisphere. */
const BASE_Y = 0.46;
const TORSO_Y = 0.34;
const TORSO_LEN = 0.5;
const HEAD_Y = TORSO_Y + TORSO_LEN / 2; // centre of the top hemisphere
const NECK_Y = 0.47; // where skin meets the scrubs
const R = 0.25;

const SKIN = ["#efd3bd", "#e2b896", "#c99470", "#a8724f", "#7d5139"];
const HAIR = ["#2a201c", "#3f2c22", "#4b3227", "#6b4630", "#1f2124", "#7d5236"];
const HAIR_GREY = ["#8f8f8b", "#b3b1aa", "#5d5b58"];

/** Small deterministic hash so the same person always gets the same hair and skin. */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

let headGeo: THREE.LatheGeometry | null = null;
/** Skin shell over the top hemisphere and down to the neckline, a hair's breadth outside the bean. */
function getHeadGeo() {
  if (headGeo) return headGeo;
  const pts: THREE.Vector2[] = [];
  const r = R + 0.003;
  pts.push(new THREE.Vector2(r, NECK_Y - HEAD_Y));
  const n = 12;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.0001, r * Math.cos(a)), r * Math.sin(a)));
  }
  headGeo = new THREE.LatheGeometry(pts, 28);
  return headGeo;
}

const hairGeos = new Map<string, THREE.SphereGeometry>();
/** A sculpted hair cap: a slice of sphere hugging the skull, cut higher in front for the face. */
function hairCap(thetaLen: number) {
  const k = thetaLen.toFixed(2);
  let g = hairGeos.get(k);
  if (!g) {
    g = new THREE.SphereGeometry(R + 0.018, 24, 10, 0, Math.PI * 2, 0, thetaLen);
    hairGeos.set(k, g);
  }
  return g;
}

let coatGeo: THREE.LatheGeometry | null = null;
/** An open shell hugging the bean's capsule, from below the knees up to the collar. */
function getCoatGeo() {
  if (coatGeo) return coatGeo;
  const pts: THREE.Vector2[] = [];
  const Rc = 0.264;
  const bottom = -0.2;
  const top = NECK_Y - 0.04;
  const n = 16;
  for (let i = 0; i <= n; i++) {
    const y = bottom + ((top - bottom) * i) / n;
    const dy = Math.max(0, 0.09 - y);
    const r = Math.sqrt(Math.max(0.0004, Rc * Rc - dy * dy));
    pts.push(new THREE.Vector2(i === 0 ? 0.06 : r + (y < 0 ? 0.012 : 0), y));
  }
  // leave a front opening so the scrubs show through
  coatGeo = new THREE.LatheGeometry(pts, 28, 0.42, Math.PI * 2 - 0.84);
  return coatGeo;
}

/** Depth of the skin shell's front surface at (x, y above the head centre). */
function skinZ(x: number, y: number) {
  const r = R + 0.003;
  return Math.sqrt(Math.max(0, r * r - x * x - y * y));
}

/** Position and yaw for a flat detail sitting on the torso surface at height y, x across. */
function onChest(x: number, y: number, r = R, lift = 0.004): { position: [number, number, number]; rotation: [number, number, number] } {
  const z = Math.sqrt(Math.max(0, r * r - x * x)) + lift;
  return { position: [x, y, z], rotation: [0, Math.asin(x / r), 0] };
}

/** Stethoscope round the neck: a torus plus two tubes and a chest piece. */
function Stethoscope({ z }: { z: number }) {
  return (
    <group>
      <mesh position={[0, NECK_Y - 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(INK)}>
        <torusGeometry args={[0.262, 0.011, 6, 28]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.07, NECK_Y - 0.13, z + 0.012]} rotation={[0, 0, s * 0.18]} material={toon(INK)}>
          <cylinderGeometry args={[0.008, 0.008, 0.2, 6]} />
        </mesh>
      ))}
      <P color={STEEL} position={[0.045, NECK_Y - 0.25, z + 0.02]} rotation={[Math.PI / 2, 0, 0]} line={0.01}>
        <cylinderGeometry args={[0.033, 0.033, 0.016, 16]} />
      </P>
    </group>
  );
}

function Glasses({ kind }: { kind: "round" | "square" }) {
  const sq = kind === "square";
  return (
    <group position={[0, HEAD_Y + 0.01, 0.262]}>
      {[-0.08, 0.08].map((x) => (
        <mesh key={x} position={[x, 0, -Math.abs(x) * 0.18]} rotation={[0, x * 1.6, sq ? Math.PI / 4 : 0]} material={toon(INK)}>
          <torusGeometry args={sq ? [0.05, 0.007, 6, 4] : [0.045, 0.007, 6, 18]} />
        </mesh>
      ))}
      <mesh position={[0, 0.005, 0.002]} material={toon(INK)}>
        <boxGeometry args={[0.04, 0.008, 0.008]} />
      </mesh>
    </group>
  );
}

/** Surgical cap (snug) or bouffant (puffy). */
function Cap({ kind, color }: { kind: "surgical" | "bouffant"; color: string }) {
  if (kind === "bouffant")
    return (
      <P color={color} position={[0, HEAD_Y + 0.05, 0]} scale={[1.08, 0.85, 1.08]} line={0.016}>
        <sphereGeometry args={[0.27, 20, 10, 0, Math.PI * 2, 0, 1.35]} />
      </P>
    );
  return (
    <group>
      <P color={color} position={[0, HEAD_Y + 0.02, 0]} line={0.016}>
        <sphereGeometry args={[0.262, 20, 10, 0, Math.PI * 2, 0, 1.15]} />
      </P>
      <P color={color} position={[0, HEAD_Y + 0.12, -0.26]} rotation={[0.5, 0, 0]} line={0.01}>
        <boxGeometry args={[0.06, 0.07, 0.02]} />
      </P>
    </group>
  );
}

/** Hair, picked from a seed: a short crop, a side part, or a low bun. */
function Hair({ seed, color }: { seed: number; color: string }) {
  const style = seed % 3;
  return (
    <group position={[0, HEAD_Y, 0]}>
      {/* the cap sits tilted back so the hairline clears the eyes and drops lower behind */}
      <P color={color} rotation={[-0.42, 0, 0]} line={0.014}>
        <primitive object={hairCap(style === 1 ? 1.3 : 1.18)} attach="geometry" />
      </P>
      {style === 0 && (
        // short crop: a soft swept fringe over one brow
        <P color={color} position={[0.05, 0.17, 0.15]} rotation={[0.75, -0.3, -0.35]} scale={[1.7, 0.42, 0.9]} line={0.01}>
          <sphereGeometry args={[0.07, 12, 8]} />
        </P>
      )}
      {style === 1 && (
        // side part: a swept fringe
        <P color={color} position={[-0.07, 0.19, 0.12]} rotation={[0.5, 0.2, 0.55]} scale={[1.6, 0.45, 0.8]} line={0.01}>
          <sphereGeometry args={[0.07, 12, 8]} />
        </P>
      )}
      {style === 2 && (
        // low bun at the back
        <P color={color} position={[0, -0.02, -0.27]} line={0.012}>
          <sphereGeometry args={[0.075, 14, 10]} />
        </P>
      )}
    </group>
  );
}

/** A slim health-care figurine. Original design, built from primitives.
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
  const bodyColor = gown ? "#b7d6df" : costume === "coach" ? "#b4dcd0" : color;
  const sleeve = coat ? CREAM : bodyColor;
  const front = coat ? 0.266 : 0.252;
  const holds = clipboard ?? !gown;
  const steth = coat || costume === "coach" || (costume === "scrubs" && L.stethoscope);
  const glasses = coat ? "round" : L.glasses;
  const capped = costume === "scrubs" && L.cap !== "none";

  const seed = useMemo(() => hash(color + costume), [color, costume]);
  const skin = SKIN[seed % SKIN.length];
  const hair = coat ? HAIR_GREY[(seed >>> 3) % HAIR_GREY.length] : HAIR[(seed >>> 3) % HAIR.length];
  // trims and pocket in a slightly deeper shade of the scrubs
  const trim = useMemo(() => "#" + new THREE.Color(bodyColor).multiplyScalar(0.82).getHexString(), [bodyColor]);

  useImperativeHandle(ref, () => ({
    get root() {
      return root.current!;
    },
    pose(phase, amount, time) {
      const swing = Math.sin(phase) * 0.62 * amount;
      if (legL.current) legL.current.rotation.x = swing;
      if (legR.current) legR.current.rotation.x = -swing;
      if (armL.current) armL.current.rotation.x = -swing * 0.8;
      if (armR.current) armR.current.rotation.x = swing * 0.4;
      if (body.current) {
        body.current.position.y = BASE_Y + Math.abs(Math.sin(phase)) * 0.05 * amount + Math.sin(time * 2) * 0.01 * (1 - amount);
        body.current.rotation.z = Math.sin(phase) * 0.045 * amount;
        body.current.rotation.x = 0.08 * amount;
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
        <group key={x as number} ref={r as React.RefObject<THREE.Group>} position={[x as number, 0.36, 0]}>
          {/* scrub trousers in the top's colour, then a clog */}
          <P color={gown ? "#b7d6df" : bodyColor} position={[0, -0.17, 0]} line={0}>
            <capsuleGeometry args={[0.056, 0.21, 4, 10]} />
          </P>
          <P color={CREAM} position={[0, -0.29, 0.035]} scale={[1, 0.72, 1.3]} line={0.012}>
            <sphereGeometry args={[0.07, 14, 10]} />
          </P>
        </group>
      ))}
      <group ref={body} position={[0, BASE_Y, 0]}>
        <P color={bodyColor} position={[0, TORSO_Y, 0]} line={0.024}>
          <capsuleGeometry args={[R, TORSO_LEN, 8, 24]} />
        </P>
        {/* head: skin over the top of the bean */}
        <P color={skin} position={[0, HEAD_Y, 0]} line={0}>
          <primitive object={getHeadGeo()} attach="geometry" />
        </P>
        {/* face: small dark eyes, a hint of brow */}
        <group ref={eyes} position={[0, HEAD_Y + 0.005, 0]}>
          {[-0.08, 0.08].map((x) => (
            <mesh key={x} position={[x, 0, skinZ(x, 0.005) - 0.004]} material={toon(LINE_INK)} scale={[1, 1.3, 0.5]}>
              <sphereGeometry args={[0.022, 10, 10]} />
            </mesh>
          ))}
        </group>
        {[-0.08, 0.08].map((x) => (
          <mesh key={x} position={[x, HEAD_Y + 0.058, skinZ(x, 0.058) + 0.002]} rotation={[0, x * 1.5, x > 0 ? -0.08 : 0.08]} material={toon(hair)}>
            <boxGeometry args={[0.05, 0.009, 0.008]} />
          </mesh>
        ))}

        {!capped && <Hair seed={seed} color={hair} />}

        {/* scrubs V-neck: skin wedge with a deeper trim along both edges */}
        {!gown && !coat && (
          <group position={[0, NECK_Y - 0.035, R + 0.004]}>
            <mesh rotation={[0, 0, -Math.PI / 2]} scale={[1, 0.9, 1]} material={toon(skin)}>
              <circleGeometry args={[0.062, 3]} />
            </mesh>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.026, -0.006, 0.002]} rotation={[0, 0, s * 0.52]} material={toon(trim)}>
                <boxGeometry args={[0.014, 0.115, 0.005]} />
              </mesh>
            ))}
          </group>
        )}
        {/* chest pocket with a pen (scrubs and coach) */}
        {(costume === "scrubs" || costume === "coach") && (
          <group {...onChest(-0.13, 0.22)}>
            <mesh material={toon(trim)}>
              <boxGeometry args={[0.085, 0.075, 0.008]} />
            </mesh>
            <mesh position={[0.018, 0.045, 0.004]} material={toon(INK)}>
              <boxGeometry args={[0.009, 0.04, 0.009]} />
            </mesh>
          </group>
        )}
        {/* gown ties */}
        {gown && (
          <mesh position={[0, NECK_Y - 0.06, 0.252]} material={toon(CREAM)}>
            <boxGeometry args={[0.22, 0.02, 0.006]} />
          </mesh>
        )}

        {coat && (
          <group>
            <P color={CREAM} line={0.022}>
              <primitive object={getCoatGeo()} attach="geometry" />
            </P>
            {/* notched lapels, a collar, a breast pocket with a pen, two buttons */}
            {[-1, 1].map((s) => (
              <group key={s}>
                <P color={CREAM} position={[s * 0.095, NECK_Y - 0.13, front - 0.008]} rotation={[0, -s * 0.36, s * -0.3]} line={0.01}>
                  <boxGeometry args={[0.06, 0.2, 0.016]} />
                </P>
                <P color={CREAM} position={[s * 0.15, NECK_Y - 0.03, 0.19]} rotation={[0, -s * 0.7, s * -0.5]} line={0.008}>
                  <boxGeometry args={[0.1, 0.05, 0.014]} />
                </P>
              </group>
            ))}
            <group {...onChest(-0.14, 0.2, 0.264, 0.006)}>
              <P color={CREAM} line={0.008}>
                <boxGeometry args={[0.075, 0.065, 0.01]} />
              </P>
              <mesh position={[0.02, 0.045, 0.004]} material={toon("#c9403a")}>
                <boxGeometry args={[0.01, 0.05, 0.01]} />
              </mesh>
            </group>
            {[0.12, 0.0].map((y) => (
              <mesh key={y} {...onChest(0.07, y, 0.264, 0.008)} material={toon(STEEL)}>
                <cylinderGeometry args={[0.011, 0.011, 0.006, 10]} />
              </mesh>
            ))}
          </group>
        )}

        {/* lanyard and badge (scrubs and coach) */}
        {(costume === "scrubs" || costume === "coach") && (
          <group>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.055, NECK_Y - 0.13, front + 0.004]} rotation={[0, 0, s * 0.3]} material={toon(INK)}>
                <boxGeometry args={[0.01, 0.17, 0.005]} />
              </mesh>
            ))}
            <P color={CREAM} position={[0.0, NECK_Y - 0.26, front + 0.008]} line={0.008}>
              <boxGeometry args={[0.075, 0.095, 0.01]} />
            </P>
            <mesh position={[0, NECK_Y - 0.24, front + 0.014]} material={toon(L.badge)}>
              <boxGeometry args={[0.058, 0.022, 0.004]} />
            </mesh>
          </group>
        )}

        {steth && <Stethoscope z={front} />}
        {glasses !== "none" && <Glasses kind={glasses} />}
        {capped && <Cap kind={L.cap as "surgical" | "bouffant"} color={L.capColor} />}

        {/* arms, with hands */}
        <group ref={armL} position={[-0.272, 0.33, 0]}>
          <P color={sleeve} position={[0, -0.13, 0]} line={0.016}>
            <capsuleGeometry args={[0.046, 0.2, 4, 10]} />
          </P>
          <P color={skin} position={[0, -0.29, 0]} line={0}>
            <sphereGeometry args={[0.042, 12, 10]} />
          </P>
          {/* coach's watch */}
          {costume === "coach" && (
            <mesh position={[0, -0.23, 0]} material={toon(INK)}>
              <torusGeometry args={[0.048, 0.011, 6, 16]} />
            </mesh>
          )}
        </group>
        <group ref={armR} position={[0.272, 0.33, 0]}>
          <P color={sleeve} position={[0, -0.13, 0]} line={0.016}>
            <capsuleGeometry args={[0.046, 0.2, 4, 10]} />
          </P>
          <P color={skin} position={[0, -0.29, 0]} line={0}>
            <sphereGeometry args={[0.042, 12, 10]} />
          </P>
          {/* clipboard: butter board, cream sheet, ink clip */}
          <group position={[0.035, -0.29, 0.08]} rotation={[-0.35, 0, 0]} visible={holds}>
            <P color={BUTTER} line={0.012}>
              <boxGeometry args={[0.02, 0.2, 0.15]} />
            </P>
            <mesh position={[0.012, -0.01, 0]} material={toon(CREAM)}>
              <boxGeometry args={[0.006, 0.16, 0.12]} />
            </mesh>
            {[0.03, 0.0, -0.03].map((y) => (
              <mesh key={y} position={[0.016, y - 0.01, 0]} material={toon(STEEL)}>
                <boxGeometry args={[0.003, 0.006, 0.09]} />
              </mesh>
            ))}
            <mesh position={[0.012, 0.09, 0]} material={toon(INK)}>
              <boxGeometry args={[0.012, 0.025, 0.05]} />
            </mesh>
          </group>
        </group>
        {children}
      </group>
      {/* soft contact shadow in cool teal */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.3, 24]} />
        <meshBasicMaterial color={LINE_INK} transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
  );
});
