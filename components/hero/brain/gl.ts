import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";
import { buildDenseCloud } from "@/components/hero/brain/geometry";

/** Estado de câmera que o motor 2D calcula a cada quadro e repassa à GPU. */
export type BrainView = {
  W: number;
  H: number;
  dpr: number;
  yaw: number;
  tilt: number;
  R: number;
  cx: number;
  cy: number;
  zoom: number;
  fx: number;
  fy: number;
  zf: number;
  ease: number;
  time: number;
  px: number;
  py: number;
  scanY: number;
  scanOn: boolean;
};

export type BrainGL = { render: (v: BrainView) => void; dispose: () => void };

/**
 * A projeção é a mesma do canvas 2D (giro, inclinação, perspectiva 3,6,
 * zoom e foco), feita no shader. Assim os pontos da GPU e os setores,
 * pessoas e arcos desenhados no 2D ficam alinhados.
 */
const vertexShader = /* glsl */ `
  attribute vec3 scatter;
  attribute vec3 tint;
  attribute float seed;
  uniform float uYaw, uTilt, uR, uZoom, uZf, uEase, uTime, uDpr, uM, uScanY, uScanOn;
  uniform vec2 uRes, uCenter, uFocus, uPointer;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBlur;

  void main() {
    vec3 p = mix(scatter, position, uEase);
    float c = cos(uYaw), s = sin(uYaw), ct = cos(uTilt), sn = sin(uTilt);
    float x1 = p.x * c + p.z * s;
    float z1 = -p.x * s + p.z * c;
    float y1 = p.y * ct - z1 * sn;
    float z2 = p.y * sn + z1 * ct;
    float f = 3.6 / (3.6 - z2);
    vec2 scr = uCenter + vec2(x1, -y1) * uR * f;
    scr = uCenter + (scr - uCenter - uFocus) * uZoom;

    float dep = clamp((z2 + 1.35) / 2.7, 0.0, 1.0);
    // Profundidade de campo leve: foco na frente do cérebro.
    float blur = clamp(abs(dep - 0.72) * 1.6, 0.0, 1.0);
    float tw = 0.72 + 0.28 * sin(uTime * 0.0022 + seed * 40.0);
    float glow = 0.0;
    if (uScanOn > 0.5) glow = max(0.0, 1.0 - abs(position.y - uScanY) / 0.05);
    float md = distance(scr, uPointer);
    glow = max(glow, max(0.0, 1.0 - md / 90.0));

    vColor = mix(tint, vec3(0.9, 0.98, 1.0), clamp(glow, 0.0, 1.0));
    // Muitos pontos somando luz: cada um contribui pouco, para não estourar.
    vAlpha = ((0.03 + 0.22 * dep * dep) * tw + glow * 0.35) * (0.3 + 0.7 * uEase) * (1.0 - blur * 0.6);
    vBlur = blur;

    float size = (0.45 + 0.8 * dep) * f * uZf * (uM / 620.0) * (1.0 + blur * 1.6) * (1.0 + glow * 0.6);
    gl_PointSize = max(1.0, size * 2.0 * uDpr);
    gl_Position = vec4(scr.x / uRes.x * 2.0 - 1.0, 1.0 - scr.y / uRes.y * 2.0, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBlur;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float edge = mix(0.04, 0.4, vBlur);
    float a = vAlpha * (1.0 - smoothstep(0.5 - edge, 0.5, d));
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor * a, a);
  }
`;

/** Cria o renderizador ou devolve null se não houver WebGL. */
export const createBrainGL = (canvas: HTMLCanvasElement): BrainGL | null => {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);

  const cloud = buildDenseCloud();
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(cloud.base, 3));
  geometry.setAttribute("scatter", new BufferAttribute(cloud.scatter, 3));
  geometry.setAttribute("tint", new BufferAttribute(cloud.color, 3));
  geometry.setAttribute("seed", new BufferAttribute(cloud.seed, 1));

  const uniforms = {
    uYaw: { value: 0 },
    uTilt: { value: 0 },
    uR: { value: 1 },
    uZoom: { value: 1 },
    uZf: { value: 1 },
    uEase: { value: 0 },
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uM: { value: 620 },
    uScanY: { value: 0 },
    uScanOn: { value: 0 },
    uRes: { value: new Vector2(1, 1) },
    uCenter: { value: new Vector2() },
    uFocus: { value: new Vector2() },
    uPointer: { value: new Vector2(-999, -999) },
  };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
    premultipliedAlpha: true,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const scene = new Scene();
  scene.add(points);
  const camera = new OrthographicCamera();

  let size = { w: 0, h: 0, dpr: 0 };

  return {
    render: (v) => {
      if (v.W !== size.w || v.H !== size.h || v.dpr !== size.dpr) {
        renderer.setPixelRatio(v.dpr);
        renderer.setSize(v.W, v.H, false);
        size = { w: v.W, h: v.H, dpr: v.dpr };
      }
      uniforms.uYaw.value = v.yaw;
      uniforms.uTilt.value = v.tilt;
      uniforms.uR.value = v.R;
      uniforms.uZoom.value = v.zoom;
      uniforms.uZf.value = v.zf;
      uniforms.uEase.value = v.ease;
      uniforms.uTime.value = v.time;
      uniforms.uDpr.value = v.dpr;
      uniforms.uM.value = Math.min(v.W, v.H);
      uniforms.uScanY.value = v.scanY;
      uniforms.uScanOn.value = v.scanOn ? 1 : 0;
      uniforms.uRes.value.set(v.W, v.H);
      uniforms.uCenter.value.set(v.cx, v.cy);
      uniforms.uFocus.value.set(v.fx, v.fy);
      uniforms.uPointer.value.set(v.px, v.py);
      renderer.render(scene, camera);
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
};
