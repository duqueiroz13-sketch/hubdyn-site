import { RING_PART, type CloudData } from "@/components/cloud/shapes";
import { CAMERA, HIGHLIGHT, SHAPE_INDEX, STAGGER, type CloudRenderer, type CloudView } from "@/components/cloud/view";

const turn = (x: number, y: number, z: number, yaw: number, tilt: number): [number, number, number] => {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const x1 = x * c + z * s;
  const z1 = -x * s + z * c;
  return [x1, y * ct - z1 * st, y * st + z1 * ct];
};

const mix3 = (a: number[], b: number[], u: number) => a.map((v, i) => Math.round((v + (b[i] - v) * u) * 255));

/** Faixas de cor: os pontos são desenhados em grupos para trocar pouco de estilo. */
const BANDS = 6;

/**
 * Nuvem em canvas 2D: a reserva para quando não há WebGL ou o aparelho é
 * fraco. Mesma projeção do shader, com menos pontos.
 */
export const createCloud2D = (canvas: HTMLCanvasElement, data: CloudData): CloudRenderer | null => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  let size = { w: 0, h: 0, dpr: 0 };
  const xs = new Float32Array(data.count);
  const ys = new Float32Array(data.count);
  /** Destaque por ponto: 1 no grupo escolhido, -1 fora dele, 0 sem destaque. */
  const his = new Float32Array(data.count);

  const highlight = (shape: number, i: number, v: CloudView) => {
    if (shape === SHAPE_INDEX.brain && v.hiSector >= 0) return data.meta[i * 3] === v.hiSector ? 1 : -1;
    if (shape === SHAPE_INDEX.blocks && v.hiBlock >= 0) return data.meta[i * 3 + 2] === v.hiBlock ? 1 : -1;
    return 0;
  };

  /** Posição do ponto na forma; no relógio, os ponteiros giram até a hora. */
  const shapePoint = (shape: number, i: number, v: CloudView): [number, number, number] => {
    const P = data.positions[shape];
    const o = i * 3;
    const part = data.meta[o + 1];
    if (shape !== SHAPE_INDEX.ring || part < RING_PART.hourHand) return [P[o], P[o + 1], P[o + 2]];
    const a = part === RING_PART.minuteHand ? v.minuteAngle : v.hourAngle;
    return [P[o] * Math.cos(a) + P[o + 1] * Math.sin(a), -P[o] * Math.sin(a) + P[o + 1] * Math.cos(a), P[o + 2]];
  };

  return {
    render: (v: CloudView) => {
      if (v.w !== size.w || v.h !== size.h || v.dpr !== size.dpr) {
        canvas.width = Math.round(v.w * v.dpr);
        canvas.height = Math.round(v.h * v.dpr);
        size = { w: v.w, h: v.h, dpr: v.dpr };
      }
      ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
      ctx.clearRect(0, 0, v.w, v.h);
      for (let i = 0; i < data.count; i++) {
        let tt = Math.min(1, Math.max(0, v.t * (1 + STAGGER) - data.seed[i] * STAGGER));
        tt = tt * tt * (3 - 2 * tt);
        const pa = turn(...shapePoint(v.a, i, v), v.yawA, v.tiltA);
        const pb = turn(...shapePoint(v.b, i, v), v.yawB, v.tiltB);
        his[i] = highlight(v.a, i, v) * (1 - tt) + highlight(v.b, i, v) * tt;
        const spread = 1 + (1 - v.ease) * 1.4;
        const x = (pa[0] + (pb[0] - pa[0]) * tt) * spread;
        const y = (pa[1] + (pb[1] - pa[1]) * tt) * spread;
        const z = pa[2] + (pb[2] - pa[2]) * tt;
        const f = CAMERA / (CAMERA - z);
        xs[i] = v.cx + x * v.radius * f;
        ys[i] = v.cy - y * v.radius * f;
      }
      const dot = Math.max(1.2, v.size * 0.8);
      ctx.globalAlpha = Math.min(1, v.alpha * (0.3 + 0.7 * v.ease));
      for (let band = 0; band < BANDS; band++) {
        const u = (band + 0.5) / BANDS;
        const rgb = u < 0.5 ? mix3(v.colors[0], v.colors[1], u * 2) : mix3(v.colors[1], v.colors[2], u * 2 - 1);
        ctx.fillStyle = `rgb(${rgb.join(",")})`;
        for (let i = 0; i < data.count; i++) {
          if (Math.min(BANDS - 1, Math.floor(data.tone[i] * BANDS)) !== band) continue;
          const d = dot * (his[i] > 0 ? 1 + his[i] * HIGHLIGHT.grow * 2 : 1 + his[i] * HIGHLIGHT.dim);
          ctx.fillRect(xs[i] - d / 2, ys[i] - d / 2, d, d);
        }
      }
      ctx.globalAlpha = 1;
    },
    dispose: () => ctx.clearRect(0, 0, canvas.width, canvas.height),
  };
};
