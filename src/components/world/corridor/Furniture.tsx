"use client";

import { P } from "../P";
import { INK, toon } from "../toon";
import { Cross, Label, Plant, RB } from "./kit";
import { BACK_Z, PROPS, WALL_ITEMS, type Prop, type WallItem } from "./layout";

const CREAM = "#fbfaf5";
const STEEL = "#c0c6cf";
const CORAL = "#c9403a";
const MINT = "#a6e3d3";
const SKY = "#a9d8e6";
const BUTTER = "#fbe38a";
const NAVY = "#1f2a3d";

/** Waiting chair, facing +z. Fits 0.52 wide by 0.55 deep. */
function Chair({ color }: { color: string }) {
  return (
    <group>
      <RB size={[0.48, 0.07, 0.46]} r={0.03} color={color} position={[0, 0.45, 0.02]} line={0.025} />
      <RB size={[0.48, 0.46, 0.06]} r={0.03} color={color} position={[0, 0.74, -0.24]} line={0.025} />
      {[[-0.2, -0.17], [0.2, -0.17], [-0.2, 0.19], [0.2, 0.19]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.21, z]} material={toon(STEEL)} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.42, 6]} />
        </mesh>
      ))}
    </group>
  );
}

function Cooler() {
  return (
    <group>
      <RB size={[0.4, 0.9, 0.38]} r={0.05} color={CREAM} position={[0, 0.45, 0]} line={0.03} />
      <RB size={[0.3, 0.1, 0.02]} r={0.01} color={SKY} position={[0, 0.7, 0.2]} line={0.01} />
      <mesh position={[-0.06, 0.62, 0.2]} material={toon(CORAL)}>
        <boxGeometry args={[0.05, 0.05, 0.04]} />
      </mesh>
      <mesh position={[0.06, 0.62, 0.2]} material={toon("#5aa9e6")}>
        <boxGeometry args={[0.05, 0.05, 0.04]} />
      </mesh>
      <RB size={[0.3, 0.04, 0.06]} r={0.01} color={STEEL} position={[0, 0.5, 0.19]} line={0.01} />
      <P color="#d6f3fa" position={[0, 1.15, 0]} line={0.02}>
        <cylinderGeometry args={[0.17, 0.17, 0.42, 14]} />
      </P>
      <P color="#d6f3fa" position={[0, 1.4, 0]} line={0.015}>
        <cylinderGeometry args={[0.07, 0.17, 0.08, 14]} />
      </P>
    </group>
  );
}

/** Wheelchair parked facing +z. Fits 0.72 by 0.94. */
function Wheelchair() {
  return (
    <group>
      {[-0.33, 0.33].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.26, -0.12]} rotation={[0, Math.PI / 2, 0]} material={toon(INK)} castShadow>
            <torusGeometry args={[0.24, 0.022, 6, 18]} />
          </mesh>
          <mesh position={[x, 0.26, -0.12]} rotation={[0, Math.PI / 2, 0]} material={toon(STEEL)}>
            <torusGeometry args={[0.18, 0.01, 4, 14]} />
          </mesh>
          <mesh position={[x * 0.67, 0.5, -0.02]} material={toon(STEEL)}>
            <boxGeometry args={[0.03, 0.03, 0.42]} />
          </mesh>
          <P color={INK} position={[x * 0.67, 0.06, 0.36]} line={0}>
            <sphereGeometry args={[0.06, 8, 6]} />
          </P>
        </group>
      ))}
      <RB size={[0.4, 0.06, 0.42]} r={0.02} color={SKY} position={[0, 0.5, -0.02]} line={0.025} />
      <RB size={[0.4, 0.48, 0.05]} r={0.02} color={SKY} position={[0, 0.78, -0.22]} line={0.025} />
      {[-0.2, 0.2].map((x) => (
        <mesh key={x} position={[x, 0.98, -0.3]} material={toon(INK)}>
          <boxGeometry args={[0.04, 0.04, 0.12]} />
        </mesh>
      ))}
      <RB size={[0.3, 0.03, 0.1]} r={0.01} color={STEEL} position={[0, 0.2, 0.4]} line={0.015} />
      {[-0.1, 0.1].map((x) => (
        <mesh key={x} position={[x, 0.36, 0.34]} material={toon(STEEL)}>
          <boxGeometry args={[0.02, 0.32, 0.02]} />
        </mesh>
      ))}
    </group>
  );
}

function Station() {
  return (
    <group>
      <RB size={[3.6, 1.0, 0.8]} r={0.08} color={MINT} position={[0, 0.5, 0]} />
      {[-1.35, -0.45, 0.45, 1.35].map((x) => (
        <RB key={x} size={[0.8, 0.62, 0.03]} r={0.02} color={CREAM} position={[x, 0.5, 0.41]} line={0.015} />
      ))}
      <RB size={[3.6, 0.08, 0.95]} r={0.03} color={CREAM} position={[0, 1.04, 0]} line={0.03} />
      <Label w={1.6} h={0.28} lines={[{ t: "Nurses' station", size: 0.62 }]} bg={CREAM} position={[0, 0.5, 0.428]} />
      {/* two monitors, a tray of charts, a mug */}
      {[-0.9, 0.5].map((x, i) => (
        <group key={x} position={[x, 1.08, -0.15]} rotation={[0, i ? -0.2 : 0.15, 0]}>
          <RB size={[0.3, 0.04, 0.2]} r={0.015} color={STEEL} position={[0, 0.02, 0]} line={0.015} />
          <RB size={[0.05, 0.18, 0.05]} r={0.015} color={STEEL} position={[0, 0.12, 0]} line={0.01} />
          <RB size={[0.52, 0.34, 0.04]} r={0.02} color={NAVY} position={[0, 0.38, 0]} line={0.02} />
          <mesh position={[0, 0.38, 0.025]} material={toon("#1c4a4a", "#7fd6c0")}>
            <planeGeometry args={[0.44, 0.26]} />
          </mesh>
        </group>
      ))}
      <RB size={[0.4, 0.05, 0.3]} r={0.01} color={BUTTER} position={[1.3, 1.105, 0.08]} rotation={[0, 0.25, 0]} line={0.015} />
      <RB size={[0.3, 0.03, 0.22]} r={0.01} color={CREAM} position={[1.3, 1.14, 0.08]} rotation={[0, 0.25, 0]} line={0.01} />
      <P color={CREAM} position={[-1.5, 1.14, 0.1]} line={0.015}>
        <cylinderGeometry args={[0.06, 0.05, 0.1, 12]} />
      </P>
      <group position={[-1.5, 1.34, -0.1]}>
        <Cross size={0.18} t={0.06} />
      </group>
    </group>
  );
}

function Stool() {
  return (
    <group>
      <P color={SKY} position={[0, 0.66, 0]} line={0.025}>
        <cylinderGeometry args={[0.22, 0.22, 0.08, 16]} />
      </P>
      <mesh position={[0, 0.32, 0]} material={toon(STEEL)} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.62, 6]} />
      </mesh>
      <P color={STEEL} position={[0, 0.03, 0]} line={0.015}>
        <cylinderGeometry args={[0.22, 0.22, 0.05, 14]} />
      </P>
    </group>
  );
}

function IvPole() {
  return (
    <group>
      <P color={STEEL} position={[0, 0.03, 0]} line={0.02}>
        <cylinderGeometry args={[0.27, 0.27, 0.05, 14]} />
      </P>
      <mesh position={[0, 1.0, 0]} material={toon(STEEL)} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 1.9, 6]} />
      </mesh>
      <mesh position={[0, 1.93, 0]} material={toon(STEEL)}>
        <boxGeometry args={[0.4, 0.03, 0.03]} />
      </mesh>
      {[-0.17, 0.17].map((x) => (
        <group key={x} position={[x, 1.78, 0]}>
          <RB size={[0.14, 0.2, 0.05]} r={0.03} color={x < 0 ? "#d6f3fa" : "#fff0b3"} line={0.02} />
        </group>
      ))}
    </group>
  );
}

function SideTable() {
  return (
    <group>
      <RB size={[0.5, 0.05, 0.5]} r={0.02} color={CREAM} position={[0, 0.5, 0]} line={0.025} />
      {[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.24, z]} material={toon(STEEL)}>
          <cylinderGeometry args={[0.02, 0.02, 0.48, 6]} />
        </mesh>
      ))}
      <RB size={[0.26, 0.015, 0.34]} r={0.005} color={SKY} position={[-0.04, 0.534, 0]} rotation={[0, 0.3, 0]} line={0.01} />
      <RB size={[0.2, 0.015, 0.28]} r={0.005} color={BUTTER} position={[0.06, 0.55, 0.02]} rotation={[0, -0.2, 0]} line={0.01} />
    </group>
  );
}

function SanitiserStand() {
  return (
    <group>
      <P color={STEEL} position={[0, 0.02, 0]} line={0.015}>
        <cylinderGeometry args={[0.17, 0.17, 0.04, 14]} />
      </P>
      <mesh position={[0, 0.5, 0]} material={toon(STEEL)} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.96, 6]} />
      </mesh>
      <RB size={[0.16, 0.3, 0.12]} r={0.03} color={CREAM} position={[0, 0.9, 0]} line={0.02} />
      <RB size={[0.05, 0.04, 0.1]} r={0.01} color={CORAL} position={[0, 1.01, 0.06]} line={0.012} />
    </group>
  );
}

function PropMesh({ p }: { p: Prop }) {
  switch (p.kind) {
    case "plant":
      return <Plant />;
    case "chair":
      return <Chair color={p.id.endsWith("a") ? MINT : SKY} />;
    case "chairBack":
      return (
        <group rotation={[0, Math.PI, 0]}>
          <Chair color={SKY} />
        </group>
      );
    case "cooler":
      return <Cooler />;
    case "wheelchair":
      return <Wheelchair />;
    case "station":
      return <Station />;
    case "stool":
      return <Stool />;
    case "ivPole":
      return <IvPole />;
    case "sideTable":
      return <SideTable />;
    case "sanitiser":
      return <SanitiserStand />;
  }
}

/* ---------- wall items (flat, facing +z; origin at the wall face) ---------- */

function Frame({ w, h, children }: { w: number; h: number; children?: React.ReactNode }) {
  return (
    <group>
      <RB size={[w, h, 0.06]} r={0.03} color={CREAM} position={[0, 0, 0.03]} line={0.03} />
      {children}
    </group>
  );
}

function WallArt({ item }: { item: WallItem }) {
  const z = 0.07;
  switch (item.id) {
    case "poster-heart":
      return (
        <Frame w={item.w} h={item.h}>
          <mesh position={[0, 0.05, z]} material={toon(SKY)} raycast={() => {}}>
            <planeGeometry args={[item.w - 0.14, item.h - 0.14]} />
          </mesh>
          {[-0.1, 0.1].map((x) => (
            <mesh key={x} position={[x, 0.18, z + 0.005]} material={toon(CORAL)}>
              <circleGeometry args={[0.15, 16]} />
            </mesh>
          ))}
          <mesh position={[0, 0.02, z + 0.005]} material={toon(CORAL)}>
            <circleGeometry args={[0.28, 3, -Math.PI / 2]} />
          </mesh>
        </Frame>
      );
    case "poster-lungs":
      return (
        <Frame w={item.w} h={item.h}>
          <mesh position={[0, 0.05, z]} material={toon(BUTTER)} raycast={() => {}}>
            <planeGeometry args={[item.w - 0.14, item.h - 0.14]} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.17, 0.0, z + 0.005]} scale={[0.7, 1.2, 1]} material={toon("#f6a6a6")}>
              <circleGeometry args={[0.2, 18]} />
            </mesh>
          ))}
          <mesh position={[0, 0.12, z + 0.008]} material={toon(NAVY)}>
            <boxGeometry args={[0.03, 0.4, 0.004]} />
          </mesh>
        </Frame>
      );
    case "poster-hands":
      return (
        <Frame w={item.w} h={item.h}>
          <mesh position={[0, 0, z]} material={toon(MINT)} raycast={() => {}}>
            <planeGeometry args={[item.w - 0.14, item.h - 0.14]} />
          </mesh>
          <Label w={item.w - 0.2} h={0.4} lines={[{ t: "Clean hands", size: 0.5 }]} bg={MINT} position={[0, 0.18, z + 0.004]} />
          <mesh position={[0, -0.14, z + 0.005]} material={toon("#5aa9e6")}>
            <circleGeometry args={[0.15, 14]} />
          </mesh>
        </Frame>
      );
    case "clock":
      return (
        <group>
          <P color={CREAM} position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]} line={0.03}>
            <cylinderGeometry args={[0.3, 0.3, 0.08, 20]} />
          </P>
          <mesh position={[0, 0.07, 0.085]} material={toon(INK)}>
            <boxGeometry args={[0.025, 0.16, 0.01]} />
          </mesh>
          <mesh position={[0.05, 0, 0.085]} material={toon(INK)}>
            <boxGeometry args={[0.12, 0.025, 0.01]} />
          </mesh>
        </group>
      );
    case "eye-chart":
      return (
        <Frame w={item.w} h={item.h}>
          <mesh position={[0, 0, z]} material={toon(CREAM)} raycast={() => {}}>
            <planeGeometry args={[item.w - 0.12, item.h - 0.12]} />
          </mesh>
          {[0.48, 0.3, 0.16, 0.04, -0.06, -0.15, -0.23].map((y, i) => (
            <mesh key={y} position={[0, y, z + 0.004]} material={toon(INK)}>
              <boxGeometry args={[0.46 - i * 0.05, 0.12 - i * 0.012, 0.004]} />
            </mesh>
          ))}
        </Frame>
      );
    case "corkboard":
      return (
        <Frame w={item.w} h={item.h}>
          <mesh position={[0, 0, z]} material={toon("#d9bf9a")} raycast={() => {}}>
            <planeGeometry args={[item.w - 0.12, item.h - 0.12]} />
          </mesh>
          {[[-0.3, 0.05, SKY], [0, -0.05, CREAM], [0.3, 0.08, BUTTER]].map(([x, y, c]) => (
            <mesh key={String(x)} position={[x as number, y as number, z + 0.005]} material={toon(c as string)}>
              <boxGeometry args={[0.24, 0.3, 0.006]} />
            </mesh>
          ))}
        </Frame>
      );
    case "first-aid":
      return (
        <group>
          <RB size={[item.w, item.h, 0.1]} r={0.04} color={CREAM} position={[0, 0, 0.05]} line={0.03} />
          <group position={[0, 0, 0.105]}>
            <Cross size={0.3} t={0.1} />
          </group>
        </group>
      );
    default:
      // hand-sanitiser dispensers
      return (
        <group>
          <RB size={[item.w, item.h, 0.1]} r={0.04} color={CREAM} position={[0, 0, 0.05]} line={0.03} />
          <RB size={[0.18, 0.05, 0.08]} r={0.015} color={STEEL} position={[0, -0.12, 0.12]} line={0.012} />
          <mesh position={[0, 0.1, 0.103]} material={toon(MINT)}>
            <boxGeometry args={[0.16, 0.14, 0.008]} />
          </mesh>
        </group>
      );
  }
}

export function Furniture() {
  return (
    <group>
      {PROPS.map((p) => (
        <group key={p.id} position={[p.x, 0, p.z]}>
          <PropMesh p={p} />
        </group>
      ))}
      {WALL_ITEMS.map((w) => (
        <group key={w.id} position={[w.x, w.y, BACK_Z]}>
          <WallArt item={w} />
        </group>
      ))}
    </group>
  );
}
