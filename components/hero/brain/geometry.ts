import { SECTORS, type Vec3 } from "@/components/hero/data";

/**
 * Geometria fixa do cérebro (porta fiel do canvas 2D do protótipo).
 * Gerada uma vez, com semente fixa, para o desenho ser sempre o mesmo.
 */

export type Point = { p: Vec3; o: Vec3; c: string; k: 0 | 1; d: number };

export const BASE_Y = -1.22;
export const ARC_STEPS = 28;
export const SECTOR_RADIUS = 1.62;
export const SURFACE_POINTS = 780;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

const makeRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** Roxo → azul → ciano, como string "r,g,b". */
const gradient = (t: number) => {
  const A = [132, 104, 255];
  const B = [84, 130, 255];
  const C = [0, 212, 200];
  const [X, Y, u] = t < 0.5 ? [A, B, t / 0.5] : [B, C, (t - 0.5) / 0.5];
  return X.map((x, i) => Math.round(x + (Y[i] - x) * u)).join(",");
};

export const bezier = (A: Vec3, C: Vec3, B: Vec3, t: number): Vec3 => {
  const u = 1 - t;
  return [0, 1, 2].map((i) => u * u * A[i] + 2 * u * t * C[i] + t * t * B[i]) as Vec3;
};

/** Ponto num anel inclinado (usado pelas pessoas em órbita). */
export const ringPoint = (rad: number, tx: number, tz: number, an: number): Vec3 => {
  const x = Math.cos(an) * rad;
  const z = Math.sin(an) * rad;
  const y1 = -z * Math.sin(tx);
  const z1 = z * Math.cos(tx);
  return [x * Math.cos(tz) - y1 * Math.sin(tz), x * Math.sin(tz) + y1 * Math.cos(tz), z1];
};

const ring = (rad: number, tx: number, tz: number): Vec3[] =>
  Array.from({ length: 120 }, (_, q) => {
    const an = (q / 120) * Math.PI * 2;
    const x = Math.cos(an) * rad;
    const z = Math.sin(an) * rad;
    const y1 = -z * Math.sin(tx);
    const z1 = z * Math.cos(tx);
    return [x * Math.cos(tz) - y1 * Math.sin(tz), x * Math.sin(tz) + y1 * Math.cos(tz), z1] as Vec3;
  });

const flatRing = (rad: number, n: number): Vec3[] =>
  Array.from({ length: n }, (_, q) => {
    const an = (q / n) * Math.PI * 2;
    return [Math.cos(an) * rad, BASE_Y, Math.sin(an) * rad] as Vec3;
  });

/** Deformação do córtex: a mesma usada na nuvem 2D e na nuvem densa (WebGL). */
const cortexPoint = (x: number, y: number, z: number): Vec3 => {
  const g = 1 + 0.055 * Math.sin(11 * x + 3 * y) * Math.sin(9 * y + 4 * z) + 0.03 * Math.sin(17 * z + 5 * x);
  let Y = y * 0.8 * g;
  if (Y < -0.4) Y = -0.4 + (Y + 0.4) * 0.3;
  return [x * 0.95 * g * (1 - 0.1 * z) + (x > 0 ? 0.06 : -0.06), Y, z * 1.25 * g];
};

/**
 * Nuvem densa para o cérebro em WebGL (frente 6): ~30 mil pontos com a mesma
 * forma da nuvem 2D, em arrays prontos para a GPU.
 */
export const buildDenseCloud = (surface = 26000, cerebellum = 3600, inner = 2400) => {
  const rnd = makeRandom(29);
  const total = surface + cerebellum + inner;
  const base = new Float32Array(total * 3);
  const scatter = new Float32Array(total * 3);
  const color = new Float32Array(total * 3);
  const seed = new Float32Array(total);
  let n = 0;
  const push = ([x, y, z]: Vec3) => {
    const m = 2.2 + rnd() * 2;
    base.set([x, y, z], n * 3);
    scatter.set([x * m + rnd() - 0.5, y * m + rnd() - 0.5, z * m + rnd() - 0.5], n * 3);
    const rgb = gradient(clamp01((x * 0.55 + y * 0.5 + z * 0.25 + 1.2) / 2.4)).split(",").map((v) => Number(v) / 255);
    color.set(rgb, n * 3);
    seed[n] = rnd();
    n++;
  };
  const golden = Math.PI * (3 - Math.sqrt(5));
  // Córtex com espessura leve (pontos um pouco para dentro da superfície).
  for (let i = 0; i < surface; i++) {
    const y = 1 - (2 * (i + 0.5)) / surface;
    const r = Math.sqrt(1 - y * y);
    const x = Math.cos(i * golden) * r;
    if (Math.abs(x) < 0.05) continue;
    const depth = 1 - rnd() * 0.06;
    push(cortexPoint(x * depth, y * depth, Math.sin(i * golden) * r * depth));
  }
  for (let i = 0; i < cerebellum; i++) {
    const y = 1 - (2 * (i + 0.5)) / cerebellum;
    const r = Math.sqrt(1 - y * y);
    push([Math.cos(i * golden) * r * 0.5, -0.54 + y * 0.2, -0.8 + Math.sin(i * golden) * r * 0.34]);
  }
  let k = 0;
  while (k < inner) {
    const a = rnd() * 2 - 1;
    const b = rnd() * 2 - 1;
    const c = rnd() * 2 - 1;
    if (a * a + b * b + c * c > 1) continue;
    push([a * 0.72, b * 0.5, c * 0.95]);
    k++;
  }
  return { count: n, base: base.subarray(0, n * 3), scatter: scatter.subarray(0, n * 3), color: color.subarray(0, n * 3), seed: seed.subarray(0, n) };
};

const buildPoints = (rnd: () => number) => {
  const pts: Point[] = [];
  const add = (x: number, y: number, z: number, k: 0 | 1) => {
    const m = 2.2 + rnd() * 2;
    pts.push({
      p: [x, y, z],
      o: [x * m + rnd() - 0.5, y * m + rnd() - 0.5, z * m + rnd() - 0.5],
      c: gradient(clamp01((x * 0.55 + y * 0.5 + z * 0.25 + 1.2) / 2.4)),
      k,
      d: rnd(),
    });
  };
  const golden = Math.PI * (3 - Math.sqrt(5));
  // Córtex: esfera de Fibonacci deformada, com a fenda entre os hemisférios.
  for (let i = 0; i < SURFACE_POINTS; i++) {
    const y = 1 - (2 * (i + 0.5)) / SURFACE_POINTS;
    const r = Math.sqrt(1 - y * y);
    const th = i * golden;
    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;
    if (Math.abs(x) < 0.05) continue;
    add(...cortexPoint(x, y, z), 0);
  }
  // Cerebelo
  for (let i = 0; i < 110; i++) {
    const y = 1 - (2 * (i + 0.5)) / 110;
    const r = Math.sqrt(1 - y * y);
    const t = i * golden;
    add(Math.cos(t) * r * 0.5, -0.54 + y * 0.2, -0.8 + Math.sin(t) * r * 0.34, 0);
  }
  // Tronco
  for (let i = 0; i < 14; i++) add((rnd() - 0.5) * 0.1, -0.64 - i * 0.035, -0.45 + (rnd() - 0.5) * 0.08, 0);
  // Núcleo interno
  let inner = 0;
  while (inner < 130) {
    const a = rnd() * 2 - 1;
    const b = rnd() * 2 - 1;
    const c = rnd() * 2 - 1;
    if (a * a + b * b + c * c > 1) continue;
    add(a * 0.72, b * 0.5, c * 0.95, 1);
    inner++;
  }
  return pts;
};

const buildEdges = (pts: Point[]) => {
  const edges: [number, number][] = [];
  const adj: number[][] = pts.map(() => []);
  const seen = new Set<string>();
  for (let i = 0; i < pts.length; i++) {
    const best: [number, number][] = [[9, -1], [9, -1], [9, -1]];
    const A = pts[i];
    for (let j = 0; j < pts.length; j++) {
      const B = pts[j];
      if (i === j || A.k !== B.k) continue;
      if (A.k === 0 && A.p[0] > 0 !== B.p[0] > 0) continue;
      const dx = A.p[0] - B.p[0];
      const dy = A.p[1] - B.p[1];
      const dz = A.p[2] - B.p[2];
      const dd = dx * dx + dy * dy + dz * dz;
      if (dd < best[2][0]) {
        best[2] = [dd, j];
        best.sort((m, n) => m[0] - n[0]);
      }
    }
    const count = A.k === 0 ? 3 : 2;
    for (let j = 0; j < count; j++) {
      if (best[j][1] < 0 || best[j][0] > 0.16) continue;
      const e1 = Math.min(i, best[j][1]);
      const e2 = Math.max(i, best[j][1]);
      const key = `${e1}_${e2}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([e1, e2]);
      adj[e1].push(e2);
      adj[e2].push(e1);
    }
  }
  return { edges, adj };
};

const buildIcosahedron = () => {
  const g = 1.618;
  const vertices: Vec3[] = [
    [0, 1, g], [0, -1, g], [0, 1, -g], [0, -1, -g], [1, g, 0], [-1, g, 0],
    [1, -g, 0], [-1, -g, 0], [g, 0, 1], [-g, 0, 1], [g, 0, -1], [-g, 0, -1],
  ];
  const edges: [number, number][] = [];
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++) {
      const d = vertices[i].reduce((sum, v, k) => sum + (v - vertices[j][k]) ** 2, 0);
      if (Math.abs(d - 4) < 0.01) edges.push([i, j]);
    }
  return { vertices, edges };
};

export const buildGeometry = () => {
  const rnd = makeRandom(11);
  const points = buildPoints(rnd);
  const { edges, adj } = buildEdges(points);

  const sectors = SECTORS.map((o) => {
    const l = Math.hypot(...o.p);
    return { links: o.links, p: o.p.map((v) => (v / l) * SECTOR_RADIUS) as Vec3 };
  });

  const coreArcs = sectors.map((o) => {
    const C: Vec3 = [o.p[0] * 0.5, o.p[1] * 0.5 + 0.4, o.p[2] * 0.5];
    return Array.from({ length: ARC_STEPS + 1 }, (_, q) => bezier([0, 0, 0], C, o.p, q / ARC_STEPS));
  });

  const linkCache = new Map<string, Vec3[]>();
  const linkArc = (a: number, b: number) => {
    const key = `${a}_${b}`;
    const cached = linkCache.get(key);
    if (cached) return cached;
    const A = sectors[a].p;
    const B = sectors[b].p;
    const m: Vec3 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 0.001, (A[2] + B[2]) / 2];
    const l = Math.hypot(...m) || 1;
    const C = m.map((v) => (v / l) * 2.1) as Vec3;
    const arc = Array.from({ length: ARC_STEPS + 1 }, (_, q) => bezier(A, C, B, q / ARC_STEPS));
    linkCache.set(key, arc);
    return arc;
  };

  const dust = Array.from({ length: 180 }, () => {
    const u = rnd() * 2 - 1;
    const th = rnd() * 6.2832;
    const r = 2.7 + rnd() * 2.2;
    const q = Math.sqrt(1 - u * u);
    return { p: [Math.cos(th) * q * r * 1.5, u * r * 0.8, Math.sin(th) * q * r] as Vec3, d: rnd() };
  });

  // Fibras do corpo caloso, ligando os hemisférios.
  const fibers: Vec3[][] = [];
  for (let i = 0; i < points.length && fibers.length < 48; i += 7) {
    const f = points[i].p;
    if (points[i].k !== 0 || f[0] < 0.3 || f[1] < -0.3) continue;
    const c: Vec3 = [0, f[1] * 0.25 + 0.12, f[2] * 0.55];
    fibers.push(Array.from({ length: 13 }, (_, j) => bezier(f, c, [-f[0], f[1], f[2]], j / 12)));
  }

  return {
    points,
    edges,
    adj,
    sectors,
    coreArcs,
    linkArc,
    dust,
    fibers,
    rings: [ring(1.95, 0.35, 0.18), ring(2.35, -0.5, -0.3)],
    baseRings: [flatRing(0.7, 48), flatRing(1.4, 72), flatRing(2.1, 96)],
    ico: buildIcosahedron(),
  };
};

export type BrainGeometry = ReturnType<typeof buildGeometry>;
