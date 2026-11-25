"use client";

import { useScrollAnimation } from "@/lib/gsap";

/** Entrada letra a letra dos títulos de seção. */
const SPLIT = { stagger: 0.018, duration: 0.7, start: "top 85%" };

/**
 * Tipografia viva. Títulos de seção marcados com `data-split`
 * entram letra por letra, com máscara por linha; ao terminar o split é
 * desfeito e o HTML volta a ter o texto inteiro. Nada disso roda com
 * movimento reduzido.
 */
export const LiveType = () => {
  useScrollAnimation(({ gsap }) => {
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
