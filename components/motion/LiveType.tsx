"use client";

import { useScrollAnimation } from "@/lib/gsap";

/** Peso do título do topo: de 800 para 600 enquanto a página rola. */
const HERO_WEIGHT = { from: 800, to: 600, end: 700 };
/** Entrada letra a letra dos títulos de seção. */
const SPLIT = { stagger: 0.018, duration: 0.7, start: "top 85%" };

/**
 * Tipografia viva (frente 4). Títulos de seção marcados com `data-split`
 * entram letra por letra, com máscara por linha; ao terminar o split é
 * desfeito e o HTML volta a ter o texto inteiro. Nada disso roda com
 * movimento reduzido.
 */
export const LiveType = () => {
  useScrollAnimation(({ gsap }) => {
    const title = document.querySelector<HTMLElement>("#topo h1");
    if (title) {
      gsap.fromTo(
        title,
        { fontWeight: HERO_WEIGHT.from },
        { fontWeight: HERO_WEIGHT.to, ease: "none", scrollTrigger: { start: 0, end: HERO_WEIGHT.end, scrub: true } },
      );
    }

    import("gsap/SplitText").then(({ SplitText }) => {
      gsap.registerPlugin(SplitText);
      document.querySelectorAll<HTMLElement>("h2[data-split]").forEach((el) => {
        // Títulos que já estão na tela ao carregar ficam como estão.
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        const split = SplitText.create(el, { type: "lines,chars", mask: "lines", aria: "auto" });
        gsap.from(split.chars, {
          yPercent: 110,
          duration: SPLIT.duration,
          stagger: SPLIT.stagger,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: SPLIT.start, once: true },
          onComplete: () => split.revert(),
        });
      });
    });
  });

  return null;
};
