import { PEOPLE, SECTORS, type Vec3 } from "@/components/hero/data";
import { ARC_STEPS, BASE_Y, buildGeometry, ringPoint, SURFACE_POINTS, type BrainGeometry } from "@/components/hero/brain/geometry";
import type { BrainGL } from "@/components/hero/brain/gl";
import { BRAIN_AIM_HOLD_MS, BRAIN_BURST_MS, BRAIN_INTRO_MS } from "@/lib/motion";

/**
 * Cérebro (central viva) em canvas 2D. Porta fiel do protótipo.
 * O React só passa o estado (visão, setor, setores ligados) por `getState`
 * e chama os comandos (aim, burst, pointer). O desenho não passa por render.
 */

export type BrainView = "over" | "core" | "sec";
export type BrainState = { view: BrainView; sec: number; has: boolean[] };
export type BrainHit = { kind: "sector"; index: number } | { kind: "core" } | null;

type Projected = [number, number, number, number];
type Spark = { a: number; b: number; t: number; h: number };

const TAU = 6.2832;
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const HOLD_FOREVER = 1e12;
/** Arrastar para girar: px de tela por radiano e atrito da inércia. */
const DRAG_PX_PER_RAD = 260;
const DRAG_FRICTION = 0.94;
const DRAG_MIN_SPEED = 0.0004;
/** Deslocamento a partir do qual o gesto vira arrasto (e não clique). */
const DRAG_THRESHOLD = 5;

let sharedGeometry: BrainGeometry | null = null;
const geometry = () => (sharedGeometry ??= buildGeometry());

export class BrainEngine {
  visible = false;

  private ctx: CanvasRenderingContext2D;
  private g = geometry();
  private raf = 0;
  private io?: IntersectionObserver;
  private sparks: Spark[] = [];
  private start = 0;
  private yaw = 0.5;
  private mx = 0;
  private my = 0;
  private tx = 0;
  private ty = 0;
  private px = -999;
  private py = -999;
  private zoom = 1;
  private fx = 0;
  private fy = 0;
  private sa = SECTORS.map(() => 1);
  private screen: Projected[] = [];
  private core: Projected = [0, 0, 0, 1];
  private coreR = 1;
  private target: number | null = null;
  private holdUntil = 0;
  private burstAt = 0;
  private gl: BrainGL | null = null;
  private drag: { lastX: number; startX: number; moved: boolean } | null = null;
  private yawVel = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private getState: () => BrainState,
    private reduced: boolean,
    private monoFamily: string,
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D indisponível");
    this.ctx = ctx;
    if (typeof IntersectionObserver === "undefined") {
      this.visible = true;
      this.start = Date.now();
    } else {
      this.io = new IntersectionObserver(
        ([entry]) => {
          this.visible = entry.isIntersecting;
          if (this.visible && !this.start) this.start = Date.now();
        },
        { threshold: 0.05 },
      );
      this.io.observe(canvas);
    }
    this.loop();
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.io?.disconnect();
    this.gl?.dispose();
  }

  /** Nuvem densa em WebGL por baixo; o 2D passa a desenhar só o resto. */
  attachGL(gl: BrainGL) {
    this.gl = gl;
  }

  dragStart(clientX: number) {
    this.drag = { lastX: clientX, startX: clientX, moved: false };
    this.yawVel = 0;
  }

  /** Devolve true se o gesto já virou arrasto. */
  dragMove(clientX: number) {
    const d = this.drag;
    if (!d) return false;
    if (!d.moved && Math.abs(clientX - d.startX) > DRAG_THRESHOLD) {
      d.moved = true;
      this.target = null;
    }
    if (d.moved) {
      const delta = (clientX - d.lastX) / DRAG_PX_PER_RAD;
      this.yaw += delta;
      this.yawVel = delta;
    }
    d.lastX = clientX;
    return d.moved;
  }

  /** Solta o arrasto; devolve true se houve arrasto (para ignorar o clique). */
  dragEnd() {
    const moved = !!this.drag?.moved;
    this.drag = null;
    return moved;
  }

  /** Gira o cérebro até o setor. `hold` mantém lá até nova ordem. */
  aim(index: number, hold = false) {
    const p = SECTORS[index].p;
    this.target = Math.atan2(-p[0], p[2]);
    this.holdUntil = Date.now() + (hold ? HOLD_FOREVER : BRAIN_AIM_HOLD_MS);
  }

  clearAim() {
    this.target = null;
  }

  burst() {
    this.burstAt = Date.now();
  }

  pointer(clientX: number, clientY: number) {
    const r = this.canvas.getBoundingClientRect();
    const k = this.canvas.clientWidth / r.width;
    this.tx = ((clientX - r.left) / r.width - 0.5) * 2;
    this.ty = ((clientY - r.top) / r.height - 0.5) * 2;
    this.px = (clientX - r.left) * k;
    this.py = (clientY - r.top) * k;
  }

  leave() {
    this.tx = this.ty = 0;
    this.px = this.py = -999;
  }

  hitTest(clientX: number, clientY: number): BrainHit {
    if (!this.screen.length) return null;
    const { has, view } = this.getState();
    const r = this.canvas.getBoundingClientRect();
    const k = this.canvas.clientWidth / r.width;
    const x = (clientX - r.left) * k;
    const y = (clientY - r.top) * k;
    let best = -1;
    let bd = 40 * 40;
    this.screen.forEach((p, i) => {
      if (!has[i]) return;
      const d = (p[0] - x) ** 2 + (p[1] - y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    if (best >= 0) return { kind: "sector", index: best };
    const dc = (this.core[0] - x) ** 2 + (this.core[1] - y) ** 2;
    if (view === "over" && dc < this.coreR * this.coreR * 2.1) return { kind: "core" };
    return null;
  }

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    if (this.visible) this.frame();
  };

  private frame() {
    const { canvas, ctx, g, reduced } = this;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (!W || !H) return;
    const M = Math.min(W, H);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";

    const { view: vw, sec: curSec, has: HAS } = this.getState();
    const now = Date.now();
    const tt = reduced ? 0 : now;
    const ent = reduced ? 1 : clamp01((now - this.start) / BRAIN_INTRO_MS);
    const ease = 1 - Math.pow(1 - ent, 3);

    this.mx += (this.tx - this.mx) * 0.07;
    this.my += (this.ty - this.my) * 0.07;
    if (this.drag?.moved) {
      // Enquanto arrasta, quem gira é a pessoa.
    } else if (Math.abs(this.yawVel) > DRAG_MIN_SPEED) {
      this.yaw += this.yawVel;
      this.yawVel *= DRAG_FRICTION;
    } else if (this.target != null && now < this.holdUntil) {
      const dv = this.target - this.yaw;
      this.yaw += Math.atan2(Math.sin(dv), Math.cos(dv)) * 0.05;
    } else if (!reduced) this.yaw += 0.003;

    const ya = this.yaw + this.mx * 0.55 + (1 - ease) * 1.6;
    const ti = 0.2 + this.my * 0.32;
    const c = Math.cos(ya);
    const s = Math.sin(ya);
    const ct = Math.cos(ti);
    const sn = Math.sin(ti);
    const R = M * 0.205;
    const cx = W / 2;
    const cy = H * 0.47;

    const pr0 = (p: Vec3): Projected => {
      const x1 = p[0] * c + p[2] * s;
      const z1 = -p[0] * s + p[2] * c;
      const y1 = p[1] * ct - z1 * sn;
      const z2 = p[1] * sn + z1 * ct;
      const f = 3.6 / (3.6 - z2);
      return [cx + x1 * R * f, cy - y1 * R * f, z2, f];
    };

    let tz0 = 1;
    let tfx = 0;
    let tfy = 0;
    if (vw === "sec") {
      const fp = pr0(g.sectors[curSec].p);
      tz0 = 1.7;
      tfx = (fp[0] - cx) * 0.7;
      tfy = (fp[1] - cy) * 0.7;
    } else if (vw === "core") tz0 = 2.1;
    if (reduced) {
      this.zoom = tz0;
      this.fx = tfx;
      this.fy = tfy;
    } else {
      this.zoom += (tz0 - this.zoom) * 0.05;
      this.fx += (tfx - this.fx) * 0.05;
      this.fy += (tfy - this.fy) * 0.05;
    }
    const zoom = this.zoom;
    const zf = 0.6 + 0.4 * zoom;
    const pr = (p: Vec3): Projected => {
      const a = pr0(p);
      return [cx + (a[0] - cx - this.fx) * zoom, cy + (a[1] - cy - this.fy) * zoom, a[2], a[3] * zf];
    };
    const line = (a: { 0: number; 1: number }, b: { 0: number; 1: number }) => {
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    };
    const dot = (x: number, y: number, r: number) => {
      // Na entrada, pontos espalhados podem passar atrás da câmera (raio negativo).
      if (!(r > 0)) return;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    };
    const path = (arr: Projected[], closed = false) => {
      ctx.beginPath();
      arr.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      if (closed) ctx.closePath();
      ctx.stroke();
    };

    const scanOn = !reduced && ease >= 1;
    const tri = (tt * 0.00011) % 1;
    const scanY = -0.62 + 1.45 * (tri < 0.5 ? tri * 2 : 2 - tri * 2);

    this.gl?.render({
      W, H, dpr, yaw: ya, tilt: ti, R, cx, cy, zoom, fx: this.fx, fy: this.fy, zf, ease, time: now, px: this.px, py: this.py, scanY, scanOn,
    });

    // Poeira de dados ao fundo
    for (const d of g.dust) {
      const p = pr(d.p);
      const a = (0.1 + 0.3 * clamp01((p[2] + 4) / 8)) * ease * (reduced ? 1 : 0.6 + 0.4 * Math.sin(now * 0.001 + d.d * 30));
      ctx.fillStyle = `rgba(184,194,217,${a.toFixed(3)})`;
      ctx.fillRect(p[0], p[1], 1.4, 1.4);
    }

    // Plataforma
    const bA = clamp01((ent - 0.5) / 0.5);
    ctx.lineWidth = 1;
    g.baseRings.forEach((ringPts, k) => {
      const bp = ringPts.map(pr);
      ctx.strokeStyle = `rgba(${k === 2 ? "0,212,200" : "154,133,255"},${((k === 2 ? 0.4 : 0.22) * bA).toFixed(3)})`;
      if (k === 1) ctx.setLineDash([2, 5]);
      path(bp, true);
      ctx.setLineDash([]);
      if (k === 2)
        for (let q = 0; q < bp.length; q += 4) {
          const o = ringPts[q];
          const m = q % 12 === 0 ? 1.07 : 1.035;
          line(bp[q], pr([o[0] * m, BASE_Y, o[2] * m]));
        }
    });
    const bc = pr([0, BASE_Y, 0]);
    for (let k = 0; k < 6; k++) {
      const sw = tt * 0.0007 - k * 0.07;
      ctx.strokeStyle = `rgba(0,212,200,${((0.55 - k * 0.09) * bA).toFixed(3)})`;
      line(bc, pr([Math.cos(sw) * 2.1, BASE_Y, Math.sin(sw) * 2.1]));
    }
    ctx.setLineDash([2, 6]);
    ctx.lineDashOffset = -tt * 0.02;
    ctx.strokeStyle = `rgba(154,133,255,${(0.5 * bA).toFixed(3)})`;
    line(bc, pr([0, -0.75, 0]));
    ctx.setLineDash([]);

    // Anéis orbitais
    g.rings.forEach((ringPts, k) => {
      const rp = ringPts.map(pr);
      ctx.lineWidth = 1;
      for (let q = 0; q < rp.length; q++) {
        if (k === 1 && q % 2) continue;
        const d0 = clamp01((rp[q][2] + 2.1) / 4.2);
        ctx.strokeStyle = `rgba(184,194,217,${((0.06 + 0.26 * d0) * ease).toFixed(3)})`;
        line(rp[q], rp[(q + 1) % rp.length]);
      }
      if (k !== 0) return;
      const spin = Math.floor(tt * 0.004) % 120;
      for (let q = 0; q < 120; q += 5) {
        const a2 = ringPts[(q + spin) % 120];
        const len = q % 15 === 0 ? 1.06 : 1.03;
        const t1 = pr(a2);
        ctx.strokeStyle = `rgba(244,246,252,${((0.15 + 0.5 * clamp01((t1[2] + 2.1) / 4.2)) * ease).toFixed(3)})`;
        line(t1, pr([a2[0] * len, a2[1] * len, a2[2] * len]));
      }
    });

    // Nuvem de pontos
    const P = g.points.map((o) =>
      ease >= 1 ? pr(o.p) : pr([o.o[0] + (o.p[0] - o.o[0]) * ease, o.o[1] + (o.p[1] - o.o[1]) * ease, o.o[2] + (o.p[2] - o.o[2]) * ease]),
    );
    ctx.lineWidth = 0.8;
    const eA = clamp01((ent - 0.45) / 0.55);
    if (eA > 0) {
      for (const [a, b] of g.edges) {
        const dp = clamp01(((P[a][2] + P[b][2]) / 2 + 1.35) / 2.7);
        ctx.strokeStyle = `rgba(${g.points[a].c},${((0.04 + 0.34 * dp * dp) * eA).toFixed(3)})`;
        line(P[a], P[b]);
      }
      g.fibers.forEach((fiber, q) => {
        const fb = fiber.map(pr);
        ctx.strokeStyle = `rgba(132,104,255,${(0.13 * eA).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        path(fb);
        if (!scanOn || q % 3) return;
        const fr = (tt * 0.0004 + q * 0.13) % 1;
        const fi = Math.min(11, Math.floor(fr * 12));
        const fu = fr * 12 - fi;
        ctx.fillStyle = "rgba(190,240,255,.85)";
        dot(fb[fi][0] + (fb[fi + 1][0] - fb[fi][0]) * fu, fb[fi][1] + (fb[fi + 1][1] - fb[fi][1]) * fu, 1.5);
      });
    }
    // Com WebGL, os pontos vêm da nuvem densa na GPU.
    for (let q = 0; q < (this.gl ? 0 : P.length); q++) {
      const dep = clamp01((P[q][2] + 1.35) / 2.7);
      const o = g.points[q];
      const tw = reduced ? 1 : 0.72 + 0.28 * Math.sin(now * 0.0022 + o.d * 40);
      let bo = 0;
      if (scanOn) {
        const sdv = Math.abs(o.p[1] - scanY);
        if (sdv < 0.06) bo = 1 - sdv / 0.06;
      }
      const md = (P[q][0] - this.px) ** 2 + (P[q][1] - this.py) ** 2;
      if (md < 8100) bo = Math.max(bo, 1 - Math.sqrt(md) / 90);
      const alpha = Math.min(1, ((0.16 + 0.84 * dep * dep) * tw + bo * 0.7) * (0.3 + 0.7 * ease));
      ctx.fillStyle = `rgba(${bo > 0.5 ? "230,250,255" : o.c},${alpha.toFixed(3)})`;
      dot(P[q][0], P[q][1], ((o.k ? 0.9 : 1.1) + 1.5 * dep) * P[q][3] * (M / 620) * (1 + bo * 0.9));
    }
    if (scanOn) {
      const sr = Math.sqrt(Math.max(0, 1 - (scanY / 0.8) ** 2));
      ctx.strokeStyle = "rgba(0,212,200,.38)";
      ctx.lineWidth = 1;
      path(Array.from({ length: 45 }, (_, q) => {
        const a = (q / 44) * TAU;
        return pr([Math.cos(a) * 1.02 * sr, scanY, Math.sin(a) * 1.3 * sr]);
      }));
    }

    // Sinapses: sinais correndo entre neurônios
    ctx.globalCompositeOperation = "lighter";
    if (!reduced && ease >= 1) {
      if (this.sparks.length < (vw === "core" ? 70 : 34) && Math.random() < 0.7) {
        const s0 = Math.floor(Math.random() * SURFACE_POINTS);
        const nx = g.adj[s0];
        if (nx?.length) this.sparks.push({ a: s0, b: nx[Math.floor(Math.random() * nx.length)], t: 0, h: 5 + Math.floor(Math.random() * 6) });
      }
      ctx.lineCap = "round";
      for (let q = this.sparks.length - 1; q >= 0; q--) {
        const sp = this.sparks[q];
        sp.t += 0.085;
        const SA = P[sp.a];
        const SB = P[sp.b];
        const u = Math.min(1, sp.t);
        const hx = SA[0] + (SB[0] - SA[0]) * u;
        const hy = SA[1] + (SB[1] - SA[1]) * u;
        const sd = clamp01((SA[2] + 1.35) / 2.7);
        ctx.strokeStyle = `rgba(190,240,255,${(0.25 + 0.6 * sd).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        line(SA, [hx, hy]);
        ctx.fillStyle = `rgba(255,255,255,${(0.4 + 0.6 * sd).toFixed(3)})`;
        dot(hx, hy, 1.7);
        if (sp.t < 1) continue;
        const nx = g.adj[sp.b];
        sp.h--;
        if (sp.h <= 0 || nx.length < 2) {
          this.sparks.splice(q, 1);
          continue;
        }
        let cand = nx[Math.floor(Math.random() * nx.length)];
        if (cand === sp.a) cand = nx[(nx.indexOf(cand) + 1) % nx.length];
        sp.a = sp.b;
        sp.b = cand;
        sp.t = 0;
      }
    }

    // Núcleo pulsando
    const C0 = pr([0, 0, 0]);
    const br = reduced ? 1 : 1 + 0.12 * Math.sin(now * 0.003);
    const haloR = R * zoom * 0.62 * br;
    const hg = ctx.createRadialGradient(C0[0], C0[1], 0, C0[0], C0[1], haloR);
    hg.addColorStop(0, `rgba(103,65,217,${(0.55 * ease).toFixed(3)})`);
    hg.addColorStop(0.45, `rgba(36,74,217,${(0.16 * ease).toFixed(3)})`);
    hg.addColorStop(1, "rgba(11,16,32,0)");
    ctx.fillStyle = hg;
    dot(C0[0], C0[1], haloR);
    ctx.fillStyle = `rgba(0,212,200,${ease.toFixed(3)})`;
    dot(C0[0], C0[1], 5.5 * br);
    ctx.fillStyle = "#FFFFFF";
    dot(C0[0], C0[1], 2.2);
    const ir = tt * 0.0006;
    const icr = Math.cos(ir);
    const isr = Math.sin(ir);
    const isc = (0.34 / 1.902) * (reduced ? 1 : 1 + 0.05 * Math.sin(now * 0.003));
    const IP = g.ico.vertices.map((v) => pr([(v[0] * icr - v[2] * isr) * isc, v[1] * isc, (v[0] * isr + v[2] * icr) * isc]));
    ctx.strokeStyle = `rgba(244,246,252,${((vw === "core" ? 0.85 : 0.5) * ease).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [a, b] of g.ico.edges) {
      ctx.moveTo(IP[a][0], IP[a][1]);
      ctx.lineTo(IP[b][0], IP[b][1]);
    }
    ctx.stroke();
    ctx.fillStyle = `rgba(0,212,200,${ease.toFixed(3)})`;
    for (const p of IP) dot(p[0], p[1], 1.8);

    // Setores: estado, foco e cursor
    this.core = C0;
    this.coreR = R * zoom;
    const aA = clamp01((ent - 0.6) / 0.4);
    const S = g.sectors.map((o) => pr(o.p));
    let nOn = 0;
    for (let q = 0; q < S.length; q++) {
      const tg = HAS[q] ? 1 : 0;
      this.sa[q] = reduced ? tg : this.sa[q] + (tg - this.sa[q]) * 0.08;
      if (HAS[q]) nOn++;
    }
    let hover = -1;
    let hb = 30 * 30;
    S.forEach((p, q) => {
      if (this.sa[q] < 0.5) return;
      const hd = (p[0] - this.px) ** 2 + (p[1] - this.py) ** 2;
      if (hd < hb) {
        hb = hd;
        hover = q;
      }
    });
    const overCore = vw === "over" && (C0[0] - this.px) ** 2 + (C0[1] - this.py) ** 2 < this.coreR * this.coreR * 1.9;
    canvas.style.cursor = hover >= 0 || overCore ? "pointer" : "default";
    const sel = vw === "sec" ? curSec : hover >= 0 ? hover : vw === "over" ? curSec : -1;
    const L = sel >= 0 ? g.sectors[sel].links.filter((x) => HAS[x]) : [];

    if (vw === "over" && ease >= 1) {
      ctx.setLineDash([3, 8]);
      ctx.lineDashOffset = tt * 0.02;
      ctx.strokeStyle = `rgba(0,212,200,${overCore ? 0.95 : 0.5})`;
      ctx.lineWidth = overCore ? 2 : 1.2;
      ctx.beginPath();
      ctx.arc(C0[0], C0[1], this.coreR * (overCore ? 1.62 : 1.55), 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (this.burstAt && now - this.burstAt < BRAIN_BURST_MS && vw !== "over") {
      const bp = vw === "sec" ? S[curSec] : C0;
      const ph = (now - this.burstAt) / BRAIN_BURST_MS;
      ctx.strokeStyle = `rgba(255,255,255,${((1 - ph) * 0.9).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bp[0], bp[1], 10 + ph * 60, 0, TAU);
      ctx.stroke();
    }

    const comet = (arr: Projected[], fr: number, rgb: string) => {
      const h = Math.floor(fr * ARC_STEPS);
      ctx.lineWidth = 2.2;
      for (let w = Math.max(1, h - 8); w <= h; w++) {
        ctx.strokeStyle = `rgba(${rgb},${((1 - (h - w) / 9) * 0.9 * aA).toFixed(3)})`;
        line(arr[w - 1], arr[w]);
      }
      ctx.fillStyle = `rgba(255,255,255,${aA.toFixed(3)})`;
      dot(arr[h][0], arr[h][1], 2.6);
    };

    // Arcos núcleo → setor
    g.coreArcs.forEach((arcPts, q) => {
      if (this.sa[q] < 0.02) return;
      ctx.globalAlpha = this.sa[q];
      const arc = arcPts.map(pr);
      const on = q === sel;
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = `rgba(0,212,200,${((on ? 0.95 : vw === "core" ? 0.55 : 0.26) * aA).toFixed(3)})`;
      ctx.lineWidth = on ? 1.6 : 1;
      path(arc);
      ctx.globalCompositeOperation = "lighter";
      if (reduced) return;
      const f1 = (tt * 0.00035 + q * 0.37) % 1;
      comet(arc, q % 2 ? 1 - f1 : f1, "0,212,200");
      if (on) comet(arc, (tt * 0.0006 + 0.5) % 1, "154,133,255");
    });
    ctx.globalAlpha = 1;

    // Ligações do setor escolhido
    L.forEach((to, q) => {
      const la = g.linkArc(sel, to).map(pr);
      ctx.globalCompositeOperation = "source-over";
      ctx.setLineDash([5, 6]);
      ctx.lineDashOffset = -tt * 0.03;
      ctx.strokeStyle = `rgba(244,246,252,${(0.75 * aA).toFixed(3)})`;
      ctx.lineWidth = 1.3;
      path(la);
      ctx.setLineDash([]);
      ctx.globalCompositeOperation = "lighter";
      if (!reduced) comet(la, (tt * 0.0005 + q * 0.3) % 1, "0,212,200");
    });
    ctx.globalCompositeOperation = "source-over";

    // Nós e rótulos dos setores
    const fs = Math.max(11, Math.min(14, W / 46));
    ctx.font = `500 ${fs}px ${this.monoFamily}`;
    ctx.textBaseline = "middle";
    S.forEach((sp, q) => {
      if (this.sa[q] < 0.02) return;
      ctx.globalAlpha = this.sa[q];
      const act = q === sel;
      const linked = L.includes(q);
      const nd = clamp01((sp[2] + 1.7) / 3.4);
      const na = (act || linked ? 1 : 0.45 + 0.55 * nd) * aA;
      const rr = (act ? 9 : 6.5) * sp[3];
      if (act && !reduced)
        for (let k = 0; k < 2; k++) {
          const ph = (now * 0.0008 + k * 0.5) % 1;
          ctx.strokeStyle = `rgba(0,212,200,${((1 - ph) * 0.7).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(sp[0], sp[1], rr + ph * 26, 0, TAU);
          ctx.stroke();
        }
      const sp3 = g.sectors[q].p;
      const ft = pr([sp3[0], BASE_Y, sp3[2]]);
      ctx.setLineDash([2, 5]);
      ctx.strokeStyle = `rgba(184,194,217,${(0.4 * na).toFixed(3)})`;
      ctx.lineWidth = 1;
      line([sp[0], sp[1] + rr], ft);
      ctx.setLineDash([]);
      ctx.fillStyle = `rgba(0,212,200,${(0.8 * na).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(ft[0], ft[1] - 4);
      ctx.lineTo(ft[0] + 4, ft[1]);
      ctx.lineTo(ft[0], ft[1] + 4);
      ctx.lineTo(ft[0] - 4, ft[1]);
      ctx.fill();
      for (let k = 0; k < 3; k++) {
        const a = tt * 0.0012 * (q % 2 ? 1 : -1) + k * 2.094 + q;
        const o = pr([sp3[0] + Math.cos(a) * 0.19, sp3[1] + Math.sin(a) * 0.07, sp3[2] + Math.sin(a) * 0.19]);
        ctx.fillStyle = `rgba(244,246,252,${(0.85 * na).toFixed(3)})`;
        dot(o[0], o[1], 1.7);
      }
      if (act) {
        const ga = tt * 0.002;
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sp[0], sp[1], rr + 7, ga, ga + 1.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(sp[0], sp[1], rr + 7, ga + 3.14, ga + 4.84);
        ctx.stroke();
      }
      const tone = act ? "255,255,255" : "0,212,200";
      ctx.fillStyle = "#0B1020";
      dot(sp[0], sp[1], rr);
      ctx.strokeStyle = `rgba(${tone},${na.toFixed(3)})`;
      ctx.lineWidth = act ? 2.2 : 1.5;
      ctx.beginPath();
      ctx.arc(sp[0], sp[1], rr, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = `rgba(${tone},${na.toFixed(3)})`;
      dot(sp[0], sp[1], rr * 0.42);
      const dir = sp[0] >= cx ? 1 : -1;
      const x1 = sp[0] + dir * (rr + 5);
      const x2 = x1 + dir * 20;
      const txt = SECTORS[q].name.toUpperCase();
      ctx.strokeStyle = `rgba(244,246,252,${(na * 0.6).toFixed(3)})`;
      ctx.lineWidth = 1;
      line([x1, sp[1]], [x2, sp[1]]);
      ctx.textAlign = dir > 0 ? "left" : "right";
      if (act) {
        const tw = ctx.measureText(txt).width;
        const bx = dir > 0 ? x2 + 4 : x2 - 4 - tw - 16;
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(bx, sp[1] - fs * 0.5 - 6, tw + 16, fs + 12);
        ctx.fillStyle = "#0B1020";
        ctx.fillText(txt, x2 + dir * 12, sp[1] + 1);
      } else {
        ctx.fillStyle = `rgba(255,255,255,${na.toFixed(3)})`;
        ctx.fillText(txt, x2 + dir * 8, sp[1] + 1);
      }
    });
    ctx.globalAlpha = 1;

    // Pessoas em órbita (com ícone de celular para quem usa o app)
    const PP = PEOPLE.map((pe) => pr(ringPoint(2.35, -0.5, -0.3, pe.a + (reduced ? 0 : now * 0.00006))));
    ctx.font = `400 ${Math.max(10, fs - 2)}px ${this.monoFamily}`;
    PEOPLE.forEach((pe, q) => {
      const pAl = Math.max(...pe.s.map((i) => this.sa[i]));
      if (pAl < 0.02) return;
      ctx.globalAlpha = pAl;
      const [X, Y, Z] = PP[q];
      const hot = vw === "core" || (sel >= 0 && pe.s.includes(sel));
      const pa = (hot ? 1 : 0.35 + 0.35 * clamp01((Z + 2.4) / 4.8)) * aA;
      pe.s.forEach((si, k) => {
        if (this.sa[si] < 0.5) return;
        const T = S[si];
        const lit = vw === "core" || si === sel;
        const mx2 = (X + T[0]) / 2;
        const my2 = (Y + T[1]) / 2;
        const vx = mx2 - C0[0];
        const vy = my2 - C0[1];
        const vl = Math.hypot(vx, vy) || 1;
        const qx = mx2 + (vx / vl) * 34;
        const qy = my2 + (vy / vl) * 34;
        ctx.strokeStyle = `rgba(244,246,252,${((lit ? 0.7 : 0.12) * aA).toFixed(3)})`;
        ctx.lineWidth = lit ? 1.3 : 1;
        ctx.beginPath();
        ctx.moveTo(X, Y);
        ctx.quadraticCurveTo(qx, qy, T[0], T[1]);
        ctx.stroke();
        if (!lit || reduced) return;
        ctx.globalCompositeOperation = "lighter";
        for (let w = 0; w < 7; w++) {
          let u = ((tt * 0.00045 + q * 0.21 + k * 0.4) % 1) - w * 0.018;
          if (u < 0) continue;
          if ((q + k) % 2) u = 1 - u;
          const iu = 1 - u;
          ctx.fillStyle = `rgba(190,240,255,${((1 - w / 7) * 0.9 * aA).toFixed(3)})`;
          dot(iu * iu * X + 2 * iu * u * qx + u * u * T[0], iu * iu * Y + 2 * iu * u * qy + u * u * T[1], 2.3 - w * 0.22);
        }
        ctx.globalCompositeOperation = "source-over";
      });
      const pr2 = 11 * zf;
      ctx.fillStyle = "#0B1020";
      dot(X, Y, pr2);
      ctx.strokeStyle = `rgba(244,246,252,${pa.toFixed(3)})`;
      ctx.lineWidth = hot ? 1.8 : 1.1;
      ctx.beginPath();
      ctx.arc(X, Y, pr2, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${pa.toFixed(3)})`;
      dot(X, Y - pr2 * 0.3, pr2 * 0.3);
      ctx.save();
      ctx.beginPath();
      ctx.arc(X, Y, pr2 - 1.5, 0, TAU);
      ctx.clip();
      dot(X, Y + pr2 * 0.85, pr2 * 0.6);
      ctx.restore();
      if (pe.app) {
        ctx.fillStyle = `rgba(0,212,200,${Math.min(1, pa + 0.25).toFixed(3)})`;
        ctx.fillRect(X + pr2 * 0.75, Y - pr2 * 1.35, pr2 * 0.6, pr2 * 0.95);
        ctx.fillStyle = "#0B1020";
        ctx.fillRect(X + pr2 * 0.87, Y - pr2 * 1.22, pr2 * 0.36, pr2 * 0.55);
      }
      const pd = X >= cx ? 1 : -1;
      ctx.textAlign = pd > 0 ? "left" : "right";
      ctx.fillStyle = `rgba(255,255,255,${(hot ? 1 : pa * 0.9).toFixed(3)})`;
      ctx.fillText(pe.n.toUpperCase(), X + pd * (pr2 + 16), Y + 1);
    });
    ctx.globalAlpha = 1;
    this.screen = S;

    this.drawFrame(W, H, cx, ease, scanY, fs, nOn, vw, now);
  }

  /** Moldura de instrumento, réguas e leituras. */
  private drawFrame(W: number, H: number, cx: number, ease: number, scanY: number, fs: number, nOn: number, vw: BrainView, now: number) {
    const { ctx } = this;
    const m = 10;
    const bl = 22;
    ctx.strokeStyle = `rgba(184,194,217,${(0.7 * ease).toFixed(3)})`;
    ctx.lineWidth = 1.5;
    for (const [x, y, dx, dy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * bl, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + dy * bl);
      ctx.stroke();
    }
    if (W > 560) {
      ctx.strokeStyle = `rgba(184,194,217,${(0.45 * ease).toFixed(3)})`;
      ctx.lineWidth = 1;
      const ry0 = H * 0.2;
      const ry1 = H * 0.8;
      ctx.beginPath();
      for (let y = ry0, i = 0; y <= ry1; y += 10, i++) {
        const tl = i % 5 === 0 ? 12 : 6;
        ctx.moveTo(m + 4, y);
        ctx.lineTo(m + 4 + tl, y);
        ctx.moveTo(W - m - 4, y);
        ctx.lineTo(W - m - 4 - tl, y);
      }
      const cw = Math.min(300, W * 0.3);
      const cx0 = cx - cw / 2;
      const off = (((this.yaw * 40) % 14) + 14) % 14;
      for (let x = off; x <= cw; x += 14) {
        ctx.moveTo(cx0 + x, m + 6);
        ctx.lineTo(cx0 + x, m + 13);
      }
      ctx.stroke();
      const yawN = (((this.yaw % TAU) + TAU) % TAU) / TAU;
      const my1 = ry0 + (ry1 - ry0) * yawN;
      const my2 = ry0 + (ry1 - ry0) * (1 - (scanY + 0.62) / 1.45);
      ctx.fillStyle = `rgba(0,212,200,${ease.toFixed(3)})`;
      const tri = (a: [number, number], b: [number, number], c: [number, number]) => {
        ctx.beginPath();
        ctx.moveTo(...a);
        ctx.lineTo(...b);
        ctx.lineTo(...c);
        ctx.fill();
      };
      tri([m + 20, my1], [m + 29, my1 - 5], [m + 29, my1 + 5]);
      tri([W - m - 20, my2], [W - m - 29, my2 - 5], [W - m - 29, my2 + 5]);
      tri([cx, m + 16], [cx - 5, m + 24], [cx + 5, m + 24]);
    }
    ctx.font = `400 ${Math.max(10, fs - 2)}px ${this.monoFamily}`;
    ctx.fillStyle = `rgba(184,194,217,${ease.toFixed(3)})`;
    ctx.textAlign = "left";
    ctx.fillText("HUBDYN / NÚCLEO", m + 12, m + 14);
    ctx.textAlign = "right";
    ctx.fillText(`${nOn} SETORES · PESSOAS · APP · 1 FLUXO`, W - m - 12, H - m - 14);
    if (vw === "over" && ease >= 1) {
      ctx.textAlign = "center";
      ctx.fillStyle = `rgba(0,212,200,${(this.reduced ? 1 : 0.6 + 0.4 * Math.sin(now * 0.004)).toFixed(3)})`;
      ctx.fillText("CLIQUE PARA ENTRAR", cx, H - m - 14);
    }
  }
}
