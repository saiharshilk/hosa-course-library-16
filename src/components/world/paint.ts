import * as THREE from "three";

/* Painterly shading for every toon() material (revision 2: award-level craft).

   It is still a MeshStandardMaterial, so scene lights, shadows, the Lightformer environment and
   emissive all keep working. onBeforeCompile layers on:
     - a soft 4-band toon ramp on the direct light, with band edges wobbled by brush noise
     - warm lit side, cool teal-grey shadow side, never pure black
     - world-space paper grain + directional brush strokes + a large slow "wash" (all procedural)
     - a small value/hue jitter per object, seeded from the object's world position
     - a faint warm rim
   All materials share one program (customProgramCacheKey), so hundreds of colours cost one compile. */

/** Shared uniforms: the stage sets these once, every material reads them. */
export const PAINT = {
  /** luminance of the key light at full strength, so the lit/shadow grade is normalised */
  uKey: { value: 2.4 },
  /** 0..1, how much paper grain and brush texture to paint (low quality turns it down) */
  uGrain: { value: 1 },
  uWarm: { value: new THREE.Color("#fffbf4") },
  uCool: { value: new THREE.Color("#a9c7cc") },
  uShadowFloor: { value: new THREE.Color("#2b4e4f") },
};

const NOISE = /* glsl */ `
float pHash3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float pNoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(pHash3(i + vec3(0, 0, 0)), pHash3(i + vec3(1, 0, 0)), f.x),
                 mix(pHash3(i + vec3(0, 1, 0)), pHash3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(pHash3(i + vec3(0, 0, 1)), pHash3(i + vec3(1, 0, 1)), f.x),
                 mix(pHash3(i + vec3(0, 1, 1)), pHash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`;

const VERT_PARS = /* glsl */ `
varying vec3 vPaintW;
varying vec3 vPaintN;
varying float vPaintSeed;
`;

const VERT_MAIN = /* glsl */ `
{
  mat4 pM = modelMatrix;
  #ifdef USE_INSTANCING
    pM = modelMatrix * instanceMatrix;
  #endif
  vPaintW = (pM * vec4(transformed, 1.0)).xyz;
  vPaintN = normalize(mat3(pM) * objectNormal);
  vec3 o = pM[3].xyz;
  vPaintSeed = fract(sin(dot(o, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
}
`;

const FRAG_PARS = /* glsl */ `
uniform float uKey;
uniform float uGrain;
uniform vec3 uWarm;
uniform vec3 uCool;
uniform vec3 uShadowFloor;
varying vec3 vPaintW;
varying vec3 vPaintN;
varying float vPaintSeed;
float pLit = 0.0;
float pJitter = 0.0;
${NOISE}
/* four soft bands: deep shade, shade, light, full light */
float paintRamp(float x) {
  return 0.16
    + 0.34 * smoothstep(-0.02, 0.04, x)
    + 0.30 * smoothstep(0.22, 0.28, x)
    + 0.20 * smoothstep(0.52, 0.58, x);
}
/* cast shadows become painted shapes: a firm, brush-wobbled edge instead of a soft gradient */
float paintBand(float s, float intensity) {
  float lo = 1.0 - intensity;
  float t = (s - lo) / max(intensity, 1e-3);
  t = smoothstep(0.38, 0.62, t + pJitter * 0.9);
  return mix(lo, 1.0, t);
}
`;

/* paints the base colour before any lighting */
const FRAG_COLOR = /* glsl */ `
{
  vec3 an = abs(normalize(vPaintN));
  // project onto the dominant plane so strokes run along surfaces, not through them
  vec2 uv = an.y > max(an.x, an.z) ? vPaintW.xz : (an.x > an.z ? vPaintW.zy : vPaintW.xy);
  float ang = (vPaintSeed - 0.5) * 0.7; // strokes run roughly level, like a painter working across
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 su = rot * uv;
  float fade = clamp(1.4 - length(fwidth(vPaintW)) * 9.0, 0.0, 1.0);
  float grain = pNoise3(vPaintW * 38.0) * 0.5 + pNoise3(vPaintW * 83.0) * 0.5;
  float brush = pNoise3(vec3(su.x * 1.1, su.y * 5.5, vPaintSeed * 7.0)) * 0.7 + pNoise3(vec3(su.x * 2.6, su.y * 12.0, vPaintSeed * 3.0)) * 0.3;
  float wash = pNoise3(vPaintW * 0.42 + vPaintSeed);
  float g = uGrain * fade;
  float tex = (grain - 0.5) * 0.05 * g + (brush - 0.5) * 0.04 * g + (wash - 0.5) * 0.06;
  pJitter = ((brush - 0.5) * 0.24 + (wash - 0.5) * 0.08) * max(g, 0.35);
  // per-object value and temperature jitter, like hand-mixed paint
  float s = vPaintSeed - 0.5;
  vec3 temp = s > 0.0 ? vec3(1.0 + s * 0.05, 1.0, 1.0 - s * 0.06) : vec3(1.0 + s * 0.04, 1.0, 1.0 - s * 0.03);
  diffuseColor.rgb *= temp * (1.0 + tex + s * 0.05);
}
`;

/* grades the lit result: warm light, cool teal shade, warm rim */
const FRAG_GRADE = /* glsl */ `
{
  vec3 base = outgoingLight - totalEmissiveRadiance;
  float lit = clamp(pLit / uKey, 0.0, 1.0);
  lit = smoothstep(0.06, 0.62, lit);
  vec3 grade = mix(uCool, uWarm, lit);
  base *= grade;
  // shade never drops to black: it bottoms out in a deep cool teal of the object's own colour
  base = max(base, diffuseColor.rgb * uShadowFloor * 0.55);
  vec3 vd = normalize(vViewPosition);
  float rim = pow(1.0 - clamp(dot(normal, vd), 0.0, 1.0), 3.0);
  base += diffuseColor.rgb * uWarm * rim * (0.05 + 0.10 * lit);
  outgoingLight = base + totalEmissiveRadiance;
}
`;

const RAMP_LINE = "vec3 irradiance = dotNL * directLight.color;";
const RAMPED = /* glsl */ `
float pR = paintRamp(dot(geometryNormal, directLight.direction) + pJitter) - 0.16;
pR = max(pR, 0.0) / 0.84;
vec3 irradiance = pR * directLight.color;
pLit = max(pLit, pR * dot(directLight.color, vec3(0.2126, 0.7152, 0.0722)));
`;

const SHADOW_CALL = "? getShadow( directionalShadowMap[ i ],";
const SHADOW_END = "vDirectionalShadowCoord[ i ] ) : 1.0;";
let lightsBegin: string | null = null;
function bandedLightsBegin() {
  if (lightsBegin) return lightsBegin;
  const src = THREE.ShaderChunk.lights_fragment_begin;
  lightsBegin =
    src.includes(SHADOW_CALL) && src.includes(SHADOW_END)
      ? src.replace(SHADOW_CALL, "? paintBand( getShadow( directionalShadowMap[ i ],").replace(SHADOW_END, "vDirectionalShadowCoord[ i ] ), directionalLightShadow.shadowIntensity ) : 1.0;")
      : src;
  return lightsBegin;
}

let physPars: string | null = null;
function rampedPhysicalPars() {
  if (physPars) return physPars;
  const src = THREE.ShaderChunk.lights_physical_pars_fragment;
  physPars = src.includes(RAMP_LINE) ? src.replace(RAMP_LINE, RAMPED) : src;
  return physPars;
}

/** Turn a MeshStandardMaterial into the painterly look. Safe to call once per material. */
export function paintify(m: THREE.MeshStandardMaterial) {
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uKey = PAINT.uKey;
    shader.uniforms.uGrain = PAINT.uGrain;
    shader.uniforms.uWarm = PAINT.uWarm;
    shader.uniforms.uCool = PAINT.uCool;
    shader.uniforms.uShadowFloor = PAINT.uShadowFloor;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${VERT_PARS}`)
      .replace("#include <project_vertex>", `#include <project_vertex>\n${VERT_MAIN}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${FRAG_PARS}`)
      .replace("#include <lights_physical_pars_fragment>", rampedPhysicalPars())
      .replace("#include <lights_fragment_begin>", bandedLightsBegin())
      .replace("#include <color_fragment>", `#include <color_fragment>\n${FRAG_COLOR}`)
      .replace("#include <opaque_fragment>", `${FRAG_GRADE}\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => "paint-v2";
  return m;
}
