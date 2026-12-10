import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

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

/** Loud candy colours -> muted, adult clay versions. */
const MUTED: Record<string, string> = {
  "#fbe38a": "#e9d9a6",
  "#ffb27a": "#e6bf9c",
  "#f7a57a": "#e2b496",
  "#f6a6a6": "#e3b9b4",
  "#c9bff0": "#cfcbe3",
  "#b8a9e8": "#c3bddb",
  "#d6cdf5": "#dcd8ea",
  "#a898dc": "#b4abd2",
  "#d9463f": "#c9564a",
  "#c9403a": "#c9564a",
  "#e86f5b": "#cf6a5c",
  "#f28b82": "#d9948c",
  "#f7c948": "#dcbf6c",
  "#f4cf5e": "#dcc47a",
  "#e8bd45": "#d6b663",
  "#e0a92b": "#cfae5a",
  "#c9a227": "#bfa24e",
  "#a6e3d3": "#b4dcd0",
  "#a9d8e6": "#b7d6df",
  "#9fd6e8": "#b2d4df",
  "#9fd6f5": "#b4d4e6",
  "#8fb8f5": "#a3bddd",
  "#5aa9e6": "#7fa9cc",
  "#6aa2d8": "#86a9ca",
  "#6fb6e0": "#8db4cc",
  "#6fbf8f": "#8cb8a0",
  "#8fd1a6": "#a6c8b4",
  "#4fa879": "#6d9f86",
  "#5fae8f": "#7fa896",
  "#fff4c2": "#f3ead0",
  "#fff3c4": "#f3ead0",
  "#fff0b3": "#f1e6c2",
  "#fff3b0": "#f1e6c2",
  "#c9a27a": "#c8a27a",
  "#f3f8f6": "#f4f6f5",
  "#fbfaf5": "#f4f6f5",
  "#1f2a3d": "#34444a",
  "#2b3447": "#3d4b52",
  "#3a4a63": "#4a5a62",
};

/** Pull a colour toward grey a little, so nothing reads as candy. */
function clay(hex: string) {
  const key = hex.toLowerCase();
  const mapped = MUTED[key] ?? key;
  const c = new THREE.Color(mapped);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s * (MUTED[key] ? 0.95 : 0.8), hsl.l);
  return c;
}

export function toon(color: string, emissive?: string) {
  const k = color + (emissive ?? "");
  let m = cache.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color: clay(color), roughness: 0.85, metalness: 0 });
    if (emissive) {
      m.emissive = clay(emissive);
      m.emissiveIntensity = 0.6;
    }
    cache.set(k, m);
  }
  return m;
}

export const INK = "#1f2a3d";

/* ---- ink outlines: inverted hull with welded normals so box corners stay closed ---- */

const outlineMats = new Map<number, THREE.ShaderMaterial>();
export function outlineMaterial(width: number) {
  let m = outlineMats.get(width);
  if (!m) {
    m = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uWidth: { value: width }, uColor: { value: new THREE.Color(INK) } },
      vertexShader: /* glsl */ `
        uniform float uWidth;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          // keep the line roughly the same width on screen at any distance
          mv.xyz += n * uWidth * clamp(-mv.z / 12.0, 0.55, 1.5);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        void main() { gl_FragColor = vec4(uColor, 1.0); }
      `,
    });
    outlineMats.set(width, m);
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
