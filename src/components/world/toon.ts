import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { paintify } from "./paint";

let gradient: THREE.DataTexture | null = null;

/** Three hard light bands: the cel-shaded, drawn-on-paper look. */
export function toonGradient() {
  if (gradient) return gradient;
  const data = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
  gradient = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.needsUpdate = true;
  return gradient;
}

const cache = new Map<string, THREE.MeshStandardMaterial>();

/* Revision 2 palette: one deep clinical teal field, warm accents (sun, coral), and everything else
   desaturated toward linen, mint, steel and warm wood. Old candy colours from the sets map here. */
const MUTED: Record<string, string> = {
  // sun / butter
  "#fbe38a": "#ead7a2",
  "#f7c948": "#eabf55",
  "#f4cf5e": "#e6c56c",
  "#e8bd45": "#dcb254",
  "#e0a92b": "#d4a648",
  "#c9a227": "#b99a4e",
  "#e9d9a6": "#e6d6a8",
  "#fff4c2": "#f3ecd6",
  "#fff3c4": "#f3ecd6",
  "#fff0b3": "#efe4c4",
  "#fff3b0": "#efe4c4",
  // coral / rose
  "#d9463f": "#d8634d",
  "#c9403a": "#cc5a46",
  "#cc4436": "#cc5a46",
  "#e86f5b": "#df705a",
  "#f28b82": "#dc8f84",
  "#f6a6a6": "#e2b0a7",
  "#ffb27a": "#e6b38e",
  "#f7a57a": "#e2a98a",
  // lilac, kept quiet
  "#c9bff0": "#cdc9dc",
  "#b8a9e8": "#bdb7d2",
  "#d6cdf5": "#dbd8e7",
  "#a898dc": "#aea8c6",
  // mint / green
  "#a6e3d3": "#b5d9cd",
  "#b4dcd0": "#b9d9cf",
  "#8fd1a6": "#a8cab5",
  "#6fbf8f": "#84ad96",
  "#4fa879": "#5f977e",
  "#5fae8f": "#6fa18c",
  // blue -> steel teal
  "#a9d8e6": "#b6cfd5",
  "#9fd6e8": "#afcdd6",
  "#9fd6f5": "#acc9da",
  "#8fb8f5": "#a0b4cd",
  "#5aa9e6": "#7099ba",
  "#6aa2d8": "#7b9dbd",
  "#6fb6e0": "#84a8c0",
  "#7fb8e6": "#8aaec8",
  // paper, steel, wood, ink
  "#ffffff": "#f8f6f0",
  "#fbfaf5": "#f5f2ea",
  "#f3f8f6": "#eef0ea",
  "#f4f6f5": "#eff0eb",
  "#c0c6cf": "#c5cfce",
  "#c9a27a": "#c8a27a",
  "#1f2a3d": "#21393a",
  "#2b3447": "#2b4243",
  "#3a4a63": "#3c5455",
};

/** Pull a colour into the revision 2 palette, so nothing reads as candy. */
export function clay(hex: string) {
  const key = hex.toLowerCase();
  const mapped = MUTED[key];
  const c = new THREE.Color(mapped ?? key);
  if (!mapped) {
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);
    c.setHSL(hsl.h, hsl.s * 0.8, hsl.l);
  }
  return c;
}

/** The painterly material for a colour (cached). `emissive` lights it from inside (screens, lamps). */
export function toon(color: string, emissive?: string) {
  const k = color + (emissive ?? "");
  let m = cache.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color: clay(color), roughness: 0.86, metalness: 0, envMapIntensity: 0.55 });
    if (emissive) {
      m.emissive = clay(emissive);
      m.emissiveIntensity = 0.55;
    }
    paintify(m);
    cache.set(k, m);
  }
  return m;
}

export const INK = "#1f2a3d";
/** Drawn-line ink: a deep blue-teal, never black. */
export const LINE_INK = "#173a3a";

/* ---- drawn outlines: inverted hull with welded normals so box corners stay closed.
   Weight varies like a pen line: heavier on silhouettes, lighter on creases, and wobbled by
   world-space noise so it never looks machine-even. Total growth with distance is capped at 1.5x. */

const outlineMats = new Map<string, THREE.ShaderMaterial>();
let outlinesOn = true;
/** Low quality turns the drawn lines off (one draw call fewer per prop). */
export function setOutlines(on: boolean) {
  outlinesOn = on;
  outlineMats.forEach((m) => (m.visible = on));
}
const ink = new THREE.Color(LINE_INK);
export function outlineMaterial(width: number, color?: string) {
  const key = width + "|" + (color ?? "");
  let m = outlineMats.get(key);
  if (!m) {
    const c = ink.clone();
    if (color) c.lerp(clay(color).multiplyScalar(0.42), 0.3);
    m = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uWidth: { value: width }, uColor: { value: c } },
      vertexShader: /* glsl */ `
        uniform float uWidth;
        float oHash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float oNoise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(oHash(i), oHash(i + vec3(1, 0, 0)), f.x), mix(oHash(i + vec3(0, 1, 0)), oHash(i + vec3(1, 1, 0)), f.x), f.y),
                     mix(mix(oHash(i + vec3(0, 0, 1)), oHash(i + vec3(1, 0, 1)), f.x), mix(oHash(i + vec3(0, 1, 1)), oHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
        }
        void main() {
          #ifdef USE_INSTANCING
            vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
            vec3 n = normalize(normalMatrix * (mat3(instanceMatrix) * normal));
          #else
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vec3 n = normalize(normalMatrix * normal);
          #endif
          vec4 mv = viewMatrix * wp;
          float facing = abs(dot(n, normalize(-mv.xyz)));
          float sil = mix(1.2, 0.5, facing);
          float wob = 0.6 + 0.75 * oNoise(wp.xyz * 5.0);
          float dist = clamp(-mv.z / 12.0, 0.55, 1.5);
          mv.xyz += n * uWidth * min(sil * wob * dist, 1.5);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        void main() {
          gl_FragColor = vec4(uColor, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });
    m.visible = outlinesOn;
    outlineMats.set(key, m);
  }
  return m;
}

const hullCache = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();
export function hullGeometry(g: THREE.BufferGeometry) {
  let h = hullCache.get(g);
  if (!h) {
    const pos = g.getAttribute("position");
    const base = new THREE.BufferGeometry();
    base.setAttribute("position", pos.clone());
    if (g.index) base.setIndex(g.index.clone());
    h = mergeVertices(base, 1e-4);
    h.computeVertexNormals();
    hullCache.set(g, h);
  }
  return h;
}

/** Quaternion that stands an object on a sphere at `normal`, facing `forward` (tangent). */
export function standOn(normal: THREE.Vector3, forward: THREE.Vector3) {
  const up = normal.clone().normalize();
  const f = forward.clone().sub(up.clone().multiplyScalar(forward.dot(up))).normalize();
  const right = new THREE.Vector3().crossVectors(up, f).normalize();
  const m = new THREE.Matrix4().makeBasis(right, up, f);
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

/** Point on the unit sphere `arc` degrees from the north pole along azimuth `az`. */
export function sphericalDir(az: number, arc: number) {
  const a = THREE.MathUtils.degToRad(az);
  const t = THREE.MathUtils.degToRad(arc);
  return new THREE.Vector3(Math.sin(t) * Math.sin(a), Math.cos(t), Math.sin(t) * Math.cos(a));
}

/** Tangent direction at `p` pointing toward `q` along the sphere. */
export function tangentToward(p: THREE.Vector3, q: THREE.Vector3) {
  const d = q.clone().sub(p.clone().multiplyScalar(q.dot(p)));
  if (d.lengthSq() < 1e-8) return new THREE.Vector3(1, 0, 0);
  return d.normalize();
}

export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
