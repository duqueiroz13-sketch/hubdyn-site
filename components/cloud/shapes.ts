import { buildBrain } from "@/components/cloud/brain";
import { SECTORS } from "@/components/hero/data";

/**
 * As seis formas da nuvem, uma por capítulo da home. Todas têm o mesmo número
 * de pontos: o ponto i de uma forma viaja até o ponto i da seguinte.
 * Coordenadas normalizadas (raio próximo de 1), y para cima.
 */
export const SHAPES = ["brain", "grid", "ring", "blocks", "rest", "symbol"] as const;
export type ShapeName = (typeof SHAPES)[number];

/** `meta` guarda, por ponto: o setor mais próximo no cérebro, a parte do relógio e o bloco. */
export type CloudData = { count: number; positions: Float32Array[]; tone: Float32Array; seed: Float32Array; meta: Float32Array };

/** Partes do relógio. Os ponteiros nascem apontando para cima e giram no desenho. */
export const RING_PART = { rim: 0, tick: 1, hourHand: 2, minuteHand: 3 };

const nearestSector = (x: number, y: number, z: number) => {
  let best = 0;
  let bestDot = -Infinity;
  SECTORS.forEach((sector, i) => {
    const [sx, sy, sz] = sector.p;
    const dot = (x * sx + y * sy + z * sz) / Math.hypot(sx, sy, sz);
    if (dot > bestDot) {
      bestDot = dot;
      best = i;
    }
  });
  return best;
};

/** Máscara do símbolo oficial: pontos (x, y) em [-1, 1] dentro do desenho. */
export type SymbolMask = Float32Array;

const makeRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

const GRID = { cols: 34, rows: 20, w: 2.7, h: 1.6 };
const RING = { radius: 1, tickIn: 0.8, tickOut: 0.93, hourHand: 0.5, minuteHand: 0.74 };
const BLOCKS = { size: 0.46, gap: 0.62, cells: 6, layers: 3 };
const REST = { cols: 56, rows: 22, w: 3.2, d: 1.8 };
/** Sete blocos: quatro em cima, três embaixo. */
const BLOCK_CENTERS: [number, number][] = [
  [-1.5, 0.34], [-0.5, 0.34], [0.5, 0.34], [1.5, 0.34],
  [-1, -0.34], [0, -0.34], [1, -0.34],
];

const lattice = (v: number, steps: number) => (Math.floor(v * steps) + 0.5) / steps - 0.5;

export const buildCloud = (target: number, mask: SymbolMask | null): CloudData => {
  const dense = buildBrain(Math.round(target * 0.81), Math.round(target * 0.11), Math.round(target * 0.08));
  const n = dense.count;
  const rnd = makeRandom(71);
  const brain = dense.base;
  const [grid, ring, blocks, rest, symbol] = [0, 1, 2, 3, 4].map(() => new Float32Array(n * 3));
  const tone = new Float32Array(n);
  const meta = new Float32Array(n * 3);
  const maskCount = mask ? mask.length / 2 : 0;

  for (let i = 0; i < n; i++) {
    const o = i * 3;
    tone[i] = clamp01((brain[o] * 0.55 + brain[o + 1] * 0.5 + brain[o + 2] * 0.25 + 1.2) / 2.4);

    // Grade: os pontos se juntam nos nós de uma matriz.
    grid[o] = lattice(rnd(), GRID.cols) * GRID.w + (rnd() - 0.5) * 0.012;
    grid[o + 1] = lattice(rnd(), GRID.rows) * GRID.h + (rnd() - 0.5) * 0.012;
    grid[o + 2] = (rnd() - 0.5) * 0.05;

    // Relógio: aro, doze marcas e dois ponteiros.
    const pick = rnd();
    let part = RING_PART.rim;
    if (pick < 0.62) {
      const a = rnd() * Math.PI * 2;
      const r = RING.radius + (rnd() - 0.5) * 0.035;
      ring[o] = Math.cos(a) * r;
      ring[o + 1] = Math.sin(a) * r;
    } else if (pick < 0.8) {
      part = RING_PART.tick;
      const a = (Math.floor(rnd() * 12) / 12) * Math.PI * 2;
      const r = RING.tickIn + rnd() * (RING.tickOut - RING.tickIn);
      ring[o] = Math.cos(a) * r + (rnd() - 0.5) * 0.02;
      ring[o + 1] = Math.sin(a) * r + (rnd() - 0.5) * 0.02;
    } else {
      part = pick < 0.89 ? RING_PART.hourHand : RING_PART.minuteHand;
      ring[o] = (rnd() - 0.5) * 0.03;
      ring[o + 1] = rnd() * (part === RING_PART.hourHand ? RING.hourHand : RING.minuteHand);
    }
    meta[o] = nearestSector(brain[o], brain[o + 1], brain[o + 2]);
    meta[o + 1] = part;
    meta[o + 2] = i % BLOCK_CENTERS.length;
    ring[o + 2] = (rnd() - 0.5) * 0.04;

    // Sete blocos.
    const [bx, by] = BLOCK_CENTERS[i % BLOCK_CENTERS.length];
    blocks[o] = bx * BLOCKS.gap + lattice(rnd(), BLOCKS.cells) * BLOCKS.size;
    blocks[o + 1] = by + lattice(rnd(), BLOCKS.cells) * BLOCKS.size;
    blocks[o + 2] = lattice(rnd(), BLOCKS.layers) * BLOCKS.size;

    // Repouso: um campo plano com ondulação leve.
    const rx = lattice(rnd(), REST.cols) * REST.w;
    const rz = lattice(rnd(), REST.rows) * REST.d;
    rest[o] = rx;
    rest[o + 1] = 0.1 * Math.sin(3 * rx + 2 * rz);
    rest[o + 2] = rz;

    // Símbolo oficial (amostrado do SVG) ou um disco, se a imagem não carregar.
    if (mask && maskCount) {
      const m = Math.floor(rnd() * maskCount) * 2;
      symbol[o] = mask[m] * 1.05 + (rnd() - 0.5) * 0.004;
      symbol[o + 1] = mask[m + 1] * 1.05 + (rnd() - 0.5) * 0.004;
    } else {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd());
      symbol[o] = Math.cos(a) * r;
      symbol[o + 1] = Math.sin(a) * r;
    }
    symbol[o + 2] = (rnd() - 0.5) * 0.02;
  }

  return { count: n, positions: [brain, grid, ring, blocks, rest, symbol], tone, seed: dense.seed, meta };
};

const MASK_SIZE = 160;
/** Um ponto a cada dois pixels: o símbolo vira uma matriz limpa, não um borrão. */
const MASK_STEP = 2;
const MASK_TIMEOUT_MS = 2500;

/** Lê o símbolo oficial (sem redesenhar) e devolve os pontos de dentro dele. */
export const loadSymbolMask = (src: string) =>
  new Promise<SymbolMask | null>((resolve) => {
    const img = new Image();
    const timer = setTimeout(() => resolve(null), MASK_TIMEOUT_MS);
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.onload = () => {
      clearTimeout(timer);
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = MASK_SIZE;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);
        const ratio = img.naturalWidth / img.naturalHeight || 1;
        const w = ratio >= 1 ? MASK_SIZE : MASK_SIZE * ratio;
        const h = ratio >= 1 ? MASK_SIZE / ratio : MASK_SIZE;
        ctx.drawImage(img, (MASK_SIZE - w) / 2, (MASK_SIZE - h) / 2, w, h);
        const { data } = ctx.getImageData(0, 0, MASK_SIZE, MASK_SIZE);
        const points: number[] = [];
        for (let y = 0; y < MASK_SIZE; y += MASK_STEP) {
          for (let x = 0; x < MASK_SIZE; x += MASK_STEP) {
            if (data[(y * MASK_SIZE + x) * 4 + 3] > 128) points.push((x / MASK_SIZE) * 2 - 1, 1 - (y / MASK_SIZE) * 2);
          }
        }
        resolve(points.length ? new Float32Array(points) : null);
      } catch {
        resolve(null);
      }
    };
    img.src = src;
  });
