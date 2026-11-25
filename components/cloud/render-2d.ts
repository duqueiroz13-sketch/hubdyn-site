import type { CloudData } from "@/components/cloud/shapes";
import { CAMERA, STAGGER, type CloudRenderer, type CloudView } from "@/components/cloud/view";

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

  return {
    render: (v: CloudView) => {
      if (v.w !== size.w || v.h !== size.h || v.dpr !== size.dpr) {
        canvas.width = Math.round(v.w * v.dpr);
        canvas.height = Math.round(v.h * v.dpr);
        size = { w: v.w, h: v.h, dpr: v.dpr };
      }
      ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
      ctx.clearRect(0, 0, v.w, v.h);
      const A = data.positions[v.a];
      const B = data.positions[v.b];
      for (let i = 0; i < data.count; i++) {
        const o = i * 3;
        let tt = Math.min(1, Math.max(0, v.t * (1 + STAGGER) - data.seed[i] * STAGGER));
        tt = tt * tt * (3 - 2 * tt);
        const pa = turn(A[o], A[o + 1], A[o + 2], v.yawA, v.tiltA);
        const pb = turn(B[o], B[o + 1], B[o + 2], v.yawB, v.tiltB);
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
          ctx.fillRect(xs[i] - dot / 2, ys[i] - dot / 2, dot, dot);
        }
      }
      ctx.globalAlpha = 1;
    },
    dispose: () => ctx.clearRect(0, 0, canvas.width, canvas.height),
  };
};
