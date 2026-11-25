"use client";

import { useScrollAnimation } from "@/lib/gsap";

/** Topo: entre 260 e 960 px de rolagem desce 90 px, encolhe 7% e perde 60% da opacidade. */
const HERO = { start: 260, end: 960, y: 90, scale: 0.93, opacity: 0.4 };
/** Palco do cérebro: cresce de 80% a 100% enquanto entra na tela. */
const STAGE = { scale: 0.8, opacity: 0.35 };
/** Seções de cor sobem 120 px e entram com o topo cortado na diagonal. */
const cutShape = (h: number, flip: boolean) =>
  flip ? `polygon(0 0, 100% ${h}px, 100% 100%, 0 100%)` : `polygon(0 ${h}px, 100% 0, 100% 100%, 0 100%)`;

/**
 * Rolagem que conta a história (frentes 1 e 2 do plano de movimento).
 * Só transform, opacity e clip-path, com scrub; nunca trava a rolagem.
 * Com movimento reduzido nada disso é montado.
 */
export const ScrollStory = () => {
  useScrollAnimation(({ gsap }) => {
    const hero = document.querySelector<HTMLElement>("[data-hero-inner]");
    if (hero) {
      gsap.fromTo(
        hero,
        { y: 0, scale: 1, opacity: 1 },
        {
          y: HERO.y,
          scale: HERO.scale,
          opacity: HERO.opacity,
          ease: "none",
          transformOrigin: "left top",
          scrollTrigger: { start: HERO.start, end: HERO.end, scrub: true },
        },
      );
    }

    const stage = document.querySelector<HTMLElement>("[data-brain-stage]");
    if (stage) {
      gsap.fromTo(
        stage,
        { scale: STAGE.scale, opacity: STAGE.opacity },
        { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "top 15%", scrub: true } },
      );
    }

    document.querySelectorAll<HTMLElement>("[data-cut]").forEach((el, i) => {
      const cut = Number(el.dataset.cut) || 0;
      const flip = i % 2 === 1;
      gsap.fromTo(
        el,
        { clipPath: cutShape(cut, flip) },
        { clipPath: cutShape(0, flip), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } },
      );
    });
  });

  return null;
};
