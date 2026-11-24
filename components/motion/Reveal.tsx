"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Props = { children: ReactNode; className?: string; delay?: number };

const REVEAL_SAFETY_MS = 6000;

/**
 * Entrada ao rolar: o bloco sobe e aparece quando chega à tela.
 * O conteúdo já vem visível no HTML; só é escondido se o JS confirmar
 * que ele está abaixo da dobra e a pessoa aceita movimento.
 */
export const Reveal = ({ children, className, delay = 0 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const show = () => el.setAttribute("data-reveal", "shown");
    el.setAttribute("data-reveal", "hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        io.disconnect();
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    const safety = setTimeout(show, REVEAL_SAFETY_MS);
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ "--reveal-delay": delay } as CSSProperties}>
      {children}
    </div>
  );
};
