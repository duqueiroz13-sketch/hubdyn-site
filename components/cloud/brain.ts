type Vec3 = [number, number, number];

const makeRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** Deformação do córtex: dá ao elipsoide os sulcos e o achatamento de um cérebro. */
const cortexPoint = (x: number, y: number, z: number): Vec3 => {
  const g = 1 + 0.055 * Math.sin(11 * x + 3 * y) * Math.sin(9 * y + 4 * z) + 0.03 * Math.sin(17 * z + 5 * x);
  let Y = y * 0.8 * g;
  if (Y < -0.4) Y = -0.4 + (Y + 0.4) * 0.3;
  return [x * 0.95 * g * (1 - 0.1 * z) + (x > 0 ? 0.06 : -0.06), Y, z * 1.25 * g];
};

/** Vão entre os dois hemisférios. */
const HEMISPHERE_GAP = 0.05;

/**
 * Pontos em forma de cérebro: córtex (com espessura leve), cerebelo e miolo.
 * Devolve as posições e uma semente por ponto, usada no brilho e no atraso.
 */
export const buildBrain = (surface: number, cerebellum: number, inner: number) => {
  const rnd = makeRandom(29);
  const total = surface + cerebellum + inner;
  const base = new Float32Array(total * 3);
  const seed = new Float32Array(total);
  let n = 0;
  const push = (p: Vec3) => {
    base.set(p, n * 3);
    seed[n] = rnd();
    n++;
  };
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < surface; i++) {
    const y = 1 - (2 * (i + 0.5)) / surface;
    const r = Math.sqrt(1 - y * y);
    const x = Math.cos(i * golden) * r;
    if (Math.abs(x) < HEMISPHERE_GAP) continue;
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
  return { count: n, base: base.subarray(0, n * 3), seed: seed.subarray(0, n) };
};
