"use client";

import { useEffect, useRef } from "react";
import { CHAPTERS, COMPACT_WIDTH, INTRO_MS, MAX_DPR, PALETTES, POINTS, TRANSITION } from "@/components/cloud/chapters";
import { createCloud2D } from "@/components/cloud/render-2d";
import { buildCloud, loadSymbolMask } from "@/components/cloud/shapes";
import { getCloudState, onSignal, subscribeCloudState } from "@/components/cloud/state";
import { Synapses } from "@/components/cloud/synapses";
import { SHAPE_INDEX, type CloudRenderer, type CloudView } from "@/components/cloud/view";
import { SECTORS } from "@/components/hero/data";
import { prefersReducedMotion } from "@/lib/motion";
import { canUseWebGL } from "@/lib/webgl";

const SYMBOL_SRC = "/brand/hubdyn-fluxo-branco.svg";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** Giro que traz um setor para a frente do cérebro. */
const sectorYaw = (index: number) => Math.atan2(-SECTORS[index].p[0], SECTORS[index].p[2]);
/** Menor diferença entre dois ângulos. */
const angleGap = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));
const FACE_EASE = 0.06;
const TAU = Math.PI * 2;
const fit = (r: DOMRect, extent: [number, number]) => Math.min(r.width / extent[0], r.height / extent[1]);

/**
 * A nuvem de pontos que acompanha a página inteira. Fica numa camada fixa por
 * cima das seções, sem receber cliques, e ocupa o espaço reservado de cada
 * capítulo (`data-cloud-slot`), mudando de forma no caminho. Só lê a posição
 * da rolagem: nunca a altera.
 */
export const Cloud = () => {
  const glRef = useRef<HTMLCanvasElement>(null);
  const flatRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const glCanvas = glRef.current;
    const flatCanvas = flatRef.current;
    if (!glCanvas || !flatCanvas) return;
    const reduced = prefersReducedMotion();
    const slots = CHAPTERS.map((c) => document.querySelector<HTMLElement>(`[data-cloud-slot="${c.shape}"]`));
    const sections = slots.map((slot) => slot?.closest("section") ?? null);
    if (slots.some((s) => !s)) return;

    let renderer: CloudRenderer | null = null;
    let disposed = false;
    let raf = 0;
    let flat = false;
    const pointer = { x: -999, y: -999 };
    const started = performance.now();
    let brainYaw = 0;
    const synapses = new Synapses();
    let overlay: CanvasRenderingContext2D | null = null;
    let overlaySize = "";

    const frame = (now: number) => {
      raf = 0;
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      let a = 0;
      let t = 0;
      for (let k = 0; k < CHAPTERS.length - 1; k++) {
        const top = sections[k + 1]!.getBoundingClientRect().top;
        const tk = clamp01((h * TRANSITION.start - top) / (h * TRANSITION.span));
        if (tk > 0) {
          a = k;
          t = tk;
        }
      }
      if (reduced) t = t < 0.5 ? 0 : 1;
      const b = Math.min(CHAPTERS.length - 1, a + 1);
      const u = smooth(t);
      const A = CHAPTERS[a];
      const B = CHAPTERS[b];
      const ra = slots[a]!.getBoundingClientRect();
      const rb = slots[b]!.getBoundingClientRect();
      const time = reduced ? 0 : now - started;
      const nx = reduced || pointer.x < 0 ? 0 : (pointer.x / w) * 2 - 1;
      const ny = reduced || pointer.y < 0 ? 0 : (pointer.y / h) * 2 - 1;
      const live = getCloudState();
      let [yawA, tiltA] = A.rotation(time, nx, ny);
      const [yawB, tiltB] = B.rotation(time, nx, ny);
      // Com um setor escolhido, o cérebro para de girar e vira esse setor para a frente.
      if (a === SHAPE_INDEX.brain && live.sector >= 0) {
        const target = sectorYaw(live.sector) + nx * 0.25;
        brainYaw = reduced ? target : brainYaw + angleGap(brainYaw, target) * FACE_EASE;
        yawA = brainYaw;
        tiltA = -0.05 + ny * 0.1;
      } else if (a === SHAPE_INDEX.brain) {
        brainYaw = yawA;
      }
      const minutes = (live.hour % 1) * TAU;
      const theme = document.documentElement.dataset.theme === "dark" ? PALETTES.dark : PALETTES.light;
      const pa = A.palette === "theme" ? theme : PALETTES[A.palette];
      const pb = B.palette === "theme" ? theme : PALETTES[B.palette];
      const view: CloudView = {
        w,
        h,
        dpr: Math.min(window.devicePixelRatio || 1, MAX_DPR),
        a,
        b,
        t,
        cx: lerp(ra.left + ra.width / 2, rb.left + rb.width / 2, u),
        cy: lerp(ra.top + ra.height / 2, rb.top + rb.height / 2, u),
        radius: lerp(fit(ra, A.extent), fit(rb, B.extent), u),
        yawA,
        tiltA,
        yawB,
        tiltB,
        ease: reduced ? 1 : smooth(clamp01((now - started) / INTRO_MS)),
        time,
        px: pointer.x,
        py: pointer.y,
        // No meio do voo a nuvem fica mais leve, para não brigar com o texto.
        alpha: lerp(A.alpha, B.alpha, u) * (1 - 0.45 * Math.sin(Math.PI * t)),
        size: lerp(A.size, B.size, u) * (flat ? 1.3 : 1),
        hiSector: live.sector,
        hiBlock: live.block,
        hourAngle: ((live.hour % 12) / 12) * TAU,
        minuteAngle: minutes,
        colors: [0, 1, 2].map((i) => pa[i].map((c, j) => lerp(c, pb[i][j], u))) as CloudView["colors"],
      };
      renderer.render(view);
      // Sinapses por cima da nuvem. Com WebGL, o canvas 2D é só delas e precisa ser limpo aqui.
      if (overlay) {
        if (!flat) {
          const size = `${view.w}x${view.h}@${view.dpr}`;
          if (size !== overlaySize) {
            flatCanvas.width = Math.round(view.w * view.dpr);
            flatCanvas.height = Math.round(view.h * view.dpr);
            overlaySize = size;
          }
          overlay.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
          overlay.clearRect(0, 0, view.w, view.h);
        }
        synapses.draw(overlay, view, now, !reduced);
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -999;
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else request();
    };

    const start = async () => {
      const mask = await loadSymbolMask(SYMBOL_SRC);
      if (disposed) return;
      if (canUseWebGL()) {
        const { createCloudGL } = await import("@/components/cloud/render-gl");
        if (disposed) return;
        const count = window.innerWidth < COMPACT_WIDTH ? POINTS.compact : POINTS.desktop;
        renderer = createCloudGL(glCanvas, buildCloud(count, mask));
      }
      if (!renderer) {
        flat = true;
        renderer = createCloud2D(flatCanvas, buildCloud(POINTS.fallback, mask));
      }
      overlay = flatCanvas.getContext("2d");
      request();
    };
    start();

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    // Com movimento reduzido não há laço: a nuvem só é redesenhada quando a página muda.
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    const unsubscribe = subscribeCloudState(request);
    const unsubscribeSignals = onSignal((signal) => synapses.emit(signal, performance.now()));
    const themeWatch = new MutationObserver(request);
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      themeWatch.disconnect();
      unsubscribe();
      unsubscribeSignals();
      renderer?.dispose();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10">
      <canvas ref={glRef} className="absolute inset-0 size-full" />
      <canvas ref={flatRef} className="absolute inset-0 size-full" />
    </div>
  );
};
