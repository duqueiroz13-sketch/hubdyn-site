"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const SIZE = 22;
const FOLLOW = 0.22;
const GROW_EASE = 0.18;
const HOVER_SCALE = 2.3;
const HOVER_ROTATE = 45;
/** Botões principais deslocam até 6 px na direção do cursor. */
const MAGNET_X = 12;
const MAGNET_Y = 8;

const INTERACTIVE = "a,button,summary,canvas,input,label";
const MAGNETIC = ".hard";

/**
 * Cursor com presença (frente 3): quadrado vazado que segue o mouse com atraso,
 * em mix-blend-mode difference. Sobre itens clicáveis gira 45° e cresce.
 * Só com ponteiro fino e sem movimento reduzido; no toque não existe.
 */
export const Cursor = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cur = ref.current;
    if (!cur || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;

    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let scale = 1;
    let targetScale = 1;
    let rot = 0;
    let targetRot = 0;
    let magnet: HTMLElement | null = null;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      cur.style.opacity = "1";
      const target = e.target instanceof Element ? e.target : null;
      const hit = target?.closest(INTERACTIVE);
      targetScale = hit ? HOVER_SCALE : 1;
      targetRot = hit ? HOVER_ROTATE : 0;

      const m = target?.closest<HTMLElement>(MAGNETIC) ?? null;
      if (magnet && magnet !== m) magnet.style.translate = "";
      magnet = m;
      if (m) {
        const b = m.getBoundingClientRect();
        const dx = ((e.clientX - b.left) / b.width - 0.5) * MAGNET_X;
        const dy = ((e.clientY - b.top) / b.height - 0.5) * MAGNET_Y;
        // `translate` soma com o transform do hover (-3 px), sem brigar com ele.
        m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }
    };
    const onLeave = () => {
      cur.style.opacity = "0";
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      cx += (tx - cx) * FOLLOW;
      cy += (ty - cy) * FOLLOW;
      scale += (targetScale - scale) * GROW_EASE;
      rot += (targetRot - rot) * GROW_EASE;
      cur.style.transform = `translate(${(cx - SIZE / 2).toFixed(1)}px,${(cy - SIZE / 2).toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    };

    document.documentElement.classList.add("has-cursor");
    document.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      document.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (magnet) magnet.style.translate = "";
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="site-cursor" />;
};

