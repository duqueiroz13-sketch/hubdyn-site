import { BufferAttribute, BufferGeometry, NormalBlending, OrthographicCamera, Points, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer } from "three";
import type { CloudData } from "@/components/cloud/shapes";
import { CAMERA, HIGHLIGHT, STAGGER, type CloudRenderer, type CloudView } from "@/components/cloud/view";

const vertexShader = /* glsl */ `
  attribute vec3 s1;
  attribute vec3 s2;
  attribute vec3 s3;
  attribute vec3 s4;
  attribute vec3 s5;
  attribute float tone;
  attribute float seed;
  attribute vec3 meta;
  uniform float uA, uB, uT, uRadius, uEase, uTime, uDpr, uAlpha, uSize, uHiSector, uHiBlock, uHourAng, uMinAng;
  uniform vec2 uRes, uCenter, uPointer, uRotA, uRotB;
  uniform vec3 uC0, uC1, uC2;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 shape(float k) {
    if (k < 0.5) return position;
    if (k < 1.5) return s1;
    if (k < 2.5) {
      // Os ponteiros do relógio giram até a hora do dia simulado.
      if (meta.y < 1.5) return s2;
      float a = meta.y > 2.5 ? uMinAng : uHourAng;
      return vec3(s2.x * cos(a) + s2.y * sin(a), -s2.x * sin(a) + s2.y * cos(a), s2.z);
    }
    if (k < 3.5) return s3;
    if (k < 4.5) return s4;
    return s5;
  }

  // 1 = ponto do grupo em destaque, -1 = fora dele, 0 = forma sem destaque.
  float highlight(float k) {
    if (k < 0.5 && uHiSector > -0.5) return abs(meta.x - uHiSector) < 0.5 ? 1.0 : -1.0;
    if (k > 2.5 && k < 3.5 && uHiBlock > -0.5) return abs(meta.z - uHiBlock) < 0.5 ? 1.0 : -1.0;
    return 0.0;
  }

  vec3 turn(vec3 p, vec2 rot) {
    float c = cos(rot.x), s = sin(rot.x), ct = cos(rot.y), st = sin(rot.y);
    float x1 = p.x * c + p.z * s;
    float z1 = -p.x * s + p.z * c;
    return vec3(x1, p.y * ct - z1 * st, p.y * st + z1 * ct);
  }

  void main() {
    float tt = clamp(uT * (1.0 + ${STAGGER.toFixed(2)}) - seed * ${STAGGER.toFixed(2)}, 0.0, 1.0);
    tt = tt * tt * (3.0 - 2.0 * tt);
    vec3 p = mix(turn(shape(uA), uRotA), turn(shape(uB), uRotB), tt);
    // No meio do caminho os pontos se abrem um pouco, cada um para um lado.
    float fly = sin(tt * 3.14159);
    vec3 drift = vec3(sin(seed * 91.0), cos(seed * 57.0), sin(seed * 33.0));
    p += drift * fly * 0.22;
    p = mix(p * 2.4 + drift * 0.9, p, uEase);

    float f = ${CAMERA.toFixed(1)} / (${CAMERA.toFixed(1)} - p.z);
    vec2 scr = uCenter + vec2(p.x, -p.y) * uRadius * f;
    float dep = clamp((p.z + 1.3) / 2.6, 0.0, 1.0);
    float tw = 0.78 + 0.22 * sin(uTime * 0.002 + seed * 40.0);
    float glow = max(0.0, 1.0 - distance(scr, uPointer) / 110.0);

    vec3 col = tone < 0.5 ? mix(uC0, uC1, tone * 2.0) : mix(uC1, uC2, tone * 2.0 - 2.0 + 1.0);
    float hi = mix(highlight(uA), highlight(uB), tt);
    float on = max(hi, 0.0);
    float off = max(-hi, 0.0);
    vColor = mix(col, uC2, max(glow * 0.6, on * 0.75));
    vAlpha = uAlpha * (0.35 + 0.65 * dep) * tw * (0.25 + 0.75 * uEase) * (1.0 + on * ${HIGHLIGHT.lift.toFixed(2)} - off * ${HIGHLIGHT.dim.toFixed(2)}) + glow * 0.3;
    gl_PointSize = max(1.0, uSize * (0.7 + 0.6 * dep) * f * (1.0 + glow) * (1.0 + on * ${HIGHLIGHT.grow.toFixed(2)}) * uDpr);
    gl_Position = vec4(scr.x / uRes.x * 2.0 - 1.0, 1.0 - scr.y / uRes.y * 2.0, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = vAlpha * (1.0 - smoothstep(0.34, 0.5, d));
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

/** Nuvem em WebGL (three.js). Devolve null se não houver WebGL. */
export const createCloudGL = (canvas: HTMLCanvasElement, data: CloudData): CloudRenderer | null => {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(data.positions[0], 3));
  for (let i = 1; i < data.positions.length; i++) geometry.setAttribute(`s${i}`, new BufferAttribute(data.positions[i], 3));
  geometry.setAttribute("tone", new BufferAttribute(data.tone, 1));
  geometry.setAttribute("seed", new BufferAttribute(data.seed, 1));
  geometry.setAttribute("meta", new BufferAttribute(data.meta, 3));

  const uniforms = {
    uA: { value: 0 },
    uB: { value: 0 },
    uT: { value: 0 },
    uRadius: { value: 1 },
    uEase: { value: 0 },
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uAlpha: { value: 1 },
    uSize: { value: 2 },
    uHiSector: { value: -1 },
    uHiBlock: { value: -1 },
    uHourAng: { value: 0 },
    uMinAng: { value: 0 },
    uRes: { value: new Vector2(1, 1) },
    uCenter: { value: new Vector2() },
    uPointer: { value: new Vector2(-999, -999) },
    uRotA: { value: new Vector2() },
    uRotB: { value: new Vector2() },
    uC0: { value: new Vector3() },
    uC1: { value: new Vector3() },
    uC2: { value: new Vector3() },
  };
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthTest: false, depthWrite: false, blending: NormalBlending });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const scene = new Scene();
  scene.add(points);
  const camera = new OrthographicCamera();
  let size = { w: 0, h: 0, dpr: 0 };

  return {
    render: (v: CloudView) => {
      if (v.w !== size.w || v.h !== size.h || v.dpr !== size.dpr) {
        renderer.setPixelRatio(v.dpr);
        renderer.setSize(v.w, v.h, false);
        size = { w: v.w, h: v.h, dpr: v.dpr };
      }
      uniforms.uA.value = v.a;
      uniforms.uB.value = v.b;
      uniforms.uT.value = v.t;
      uniforms.uRadius.value = v.radius;
      uniforms.uEase.value = v.ease;
      uniforms.uTime.value = v.time;
      uniforms.uDpr.value = v.dpr;
      uniforms.uAlpha.value = v.alpha;
      uniforms.uSize.value = v.size;
      uniforms.uHiSector.value = v.hiSector;
      uniforms.uHiBlock.value = v.hiBlock;
      uniforms.uHourAng.value = v.hourAngle;
      uniforms.uMinAng.value = v.minuteAngle;
      uniforms.uRes.value.set(v.w, v.h);
      uniforms.uCenter.value.set(v.cx, v.cy);
      uniforms.uPointer.value.set(v.px, v.py);
      uniforms.uRotA.value.set(v.yawA, v.tiltA);
      uniforms.uRotB.value.set(v.yawB, v.tiltB);
      uniforms.uC0.value.fromArray(v.colors[0]);
      uniforms.uC1.value.fromArray(v.colors[1]);
      uniforms.uC2.value.fromArray(v.colors[2]);
      renderer.render(scene, camera);
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
};
