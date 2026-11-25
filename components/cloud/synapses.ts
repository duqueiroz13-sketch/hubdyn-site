import { CAMERA, SHAPE_INDEX, type CloudView } from "@/components/cloud/view";
import { SECTORS } from "@/components/hero/data";

type Vec3 = [number, number, number];

/** Ponta de um sinal: um setor (índice de SECTORS) ou o núcleo da Dyn IA. */
export const CORE = -1;

/** `flow`: rotina entre setores. `alert`: um problema subindo ao núcleo. `ai`: a Dyn IA respondendo. */
export type SignalKind = "flow" | "alert" | "ai";
export type Signal = { from: number; to: number; kind: SignalKind };

type Pulse = Signal & { start: number };

const PULSE_MS = 1150;
const TRAIL = 7;
const AMBIENT_MS = 620;
const RIPPLE_MS = 1400;
/** Os arcos entre setores passam por fora do cérebro; os do núcleo vão retos. */
const ARC_LIFT = 1.42;
const ARC_STEPS = 22;

/** Onde cada setor fica na superfície do cérebro (mesma proporção do córtex). */
const ANCHORS: Vec3[] = SECTORS.map(({ p: [x, y, z] }) => {
  const len = Math.hypot(x, y, z);
  return [(x / len) * 1.0, (y / len) * 0.84, (z / len) * 1.28];
});

const point = (index: number): Vec3 => (index === CORE ? [0, 0.02, 0] : ANCHORS[index]);

/** Pares de setores ligados, sem repetir (a ligação vale nos dois sentidos). */
const LINKS: [number, number][] = [];
SECTORS.forEach((sector, i) =>
  sector.links.forEach((j) => {
    if (!LINKS.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) LINKS.push([i, j]);
  }),
);

const along = (from: number, to: number, u: number): Vec3 => {
  const a = point(from);
  const b = point(to);
  const lift = from === CORE || to === CORE ? 1 : ARC_LIFT;
  const mid: Vec3 = [((a[0] + b[0]) / 2) * lift, ((a[1] + b[1]) / 2) * lift, ((a[2] + b[2]) / 2) * lift];
  const k = 1 - u;
  return [0, 1, 2].map((i) => k * k * a[i] + 2 * k * u * mid[i] + u * u * b[i]) as Vec3;
};

const rgba = (c: number[], alpha: number) => `rgba(${c.map((v) => Math.round(v * 255)).join(",")},${alpha.toFixed(3)})`;

/**
 * As sinapses do cérebro: arcos ligando os setores, o núcleo da Dyn IA no
 * centro e sinais correndo de um ponto a outro. É desenhado num canvas 2D por
 * cima da nuvem, com a mesma projeção, e só existe enquanto a nuvem é o
 * cérebro.
 */
export class Synapses {
  private pulses: Pulse[] = [];
  private ripples: { sector: number; start: number }[] = [];
  private lastAmbient = 0;

  emit(signal: Signal, now: number) {
    this.pulses.push({ ...signal, start: now });
    if (signal.kind === "alert" && signal.from !== CORE) this.ripples.push({ sector: signal.from, start: now });
  }

  draw(ctx: CanvasRenderingContext2D, v: CloudView, now: number, moving: boolean) {
    const weight = v.a === SHAPE_INDEX.brain ? Math.max(0, 1 - v.t * 2.5) * v.ease : 0;
    if (weight <= 0.01) {
      this.pulses.length = 0;
      return;
    }

    const cos = Math.cos(v.yawA);
    const sin = Math.sin(v.yawA);
    const ct = Math.cos(v.tiltA);
    const st = Math.sin(v.tiltA);
    const project = ([x, y, z]: Vec3) => {
      const x1 = x * cos + z * sin;
      const z1 = -x * sin + z * cos;
      const y2 = y * ct - z1 * st;
      const z2 = y * st + z1 * ct;
      const f = CAMERA / (CAMERA - z2);
      return { x: v.cx + x1 * v.radius * f, y: v.cy - y2 * v.radius * f, depth: Math.min(1, Math.max(0, (z2 + 1.3) / 2.6)) };
    };
    const [, soft, bright] = v.colors;
    const unit = Math.max(1, v.radius / 190);

    // Rotina de fundo: sempre há algum sinal correndo entre setores ligados.
    if (moving && now - this.lastAmbient > AMBIENT_MS) {
      this.lastAmbient = now;
      const [a, b] = LINKS[Math.floor(Math.random() * LINKS.length)];
      const flip = Math.random() < 0.5;
      this.pulses.push({ from: flip ? a : b, to: flip ? b : a, kind: "flow", start: now });
    }

    // Arcos entre setores e raios até o núcleo.
    ctx.lineWidth = unit * 1.3;
    const pairs: [number, number][] = [...LINKS, ...SECTORS.map((_, i) => [CORE, i] as [number, number])];
    for (const [a, b] of pairs) {
      const touches = a === v.hiSector || b === v.hiSector;
      ctx.beginPath();
      let depth = 0;
      for (let s = 0; s <= ARC_STEPS; s++) {
        const q = project(along(a, b, s / ARC_STEPS));
        depth += q.depth;
        if (s === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      }
      const near = depth / (ARC_STEPS + 1);
      ctx.strokeStyle = rgba(touches ? bright : soft, weight * (touches ? 0.9 : 0.4) * (0.4 + 0.6 * near));
      ctx.stroke();
    }

    // Sinais: uma cabeça brilhante com rastro.
    this.pulses = this.pulses.filter((p) => now - p.start < PULSE_MS);
    for (const pulse of this.pulses) {
      const u = (now - pulse.start) / PULSE_MS;
      const big = pulse.kind === "flow" ? 1 : 1.7;
      for (let k = 0; k < TRAIL; k++) {
        const at = u - k * 0.028;
        if (at < 0) break;
        const q = project(along(pulse.from, pulse.to, at));
        const fade = (1 - k / TRAIL) * (0.4 + 0.6 * q.depth) * weight;
        ctx.fillStyle = rgba(pulse.kind === "alert" ? v.colors[0] : bright, fade);
        const r = unit * big * (2.6 - k * 0.26);
        ctx.fillRect(q.x - r, q.y - r, r * 2, r * 2);
      }
    }

    // Ondas de alerta saindo do setor que pediu atenção.
    this.ripples = this.ripples.filter((r) => now - r.start < RIPPLE_MS);
    for (const ripple of this.ripples) {
      const u = (now - ripple.start) / RIPPLE_MS;
      const q = project(point(ripple.sector));
      const size = unit * (8 + u * 34);
      ctx.lineWidth = unit * 2;
      ctx.strokeStyle = rgba(v.colors[0], (1 - u) * weight);
      ctx.strokeRect(q.x - size, q.y - size, size * 2, size * 2);
    }

    // Nós dos setores e o núcleo, pulsando.
    ctx.lineWidth = unit * 1.5;
    SECTORS.forEach((_, i) => {
      const q = project(point(i));
      const on = i === v.hiSector;
      const r = unit * (on ? 6.5 : 4);
      ctx.fillStyle = rgba(on ? bright : soft, weight * (0.35 + 0.65 * q.depth));
      ctx.fillRect(q.x - r, q.y - r, r * 2, r * 2);
    });
    const core = project(point(CORE));
    const beat = moving ? 0.5 + 0.5 * Math.sin(now * 0.004) : 0.5;
    const cr = unit * (9 + beat * 3);
    ctx.fillStyle = rgba(bright, weight * 0.9);
    ctx.fillRect(core.x - cr / 2, core.y - cr / 2, cr, cr);
    ctx.strokeStyle = rgba(bright, weight * (0.7 - beat * 0.4));
    ctx.strokeRect(core.x - cr * (1 + beat), core.y - cr * (1 + beat), cr * 2 * (1 + beat), cr * 2 * (1 + beat));
  }
}

/** Setores ligados a um setor, para escolher o destino de um sinal de rotina. */
export const linkedSectors = (sector: number) => SECTORS[sector].links;
