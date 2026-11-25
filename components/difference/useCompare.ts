"use client";

import { useEffect, useState, type RefObject } from "react";
import { useScrollAnimation } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Linha da tela (de cima para baixo) que risca o "antes" e revela o "depois". */
const ROW_TRIGGER = "top 68%";
/** Com movimento reduzido, o interruptor liga sozinho depois de a seção aparecer. */
const REDUCED_AUTO_ON_MS = 1400;

/**
 * "Ligue a Hubdyn": cada linha passa para o "depois" quando cruza 68% da tela.
 * O interruptor acompanha (liga quando as quatro passaram) e, se a pessoa
 * clicar nele, assume o controle de todas as linhas.
 */
export const useCompare = (rowsRef: RefObject<HTMLDivElement | null>, rowCount: number) => {
  const [passed, setPassed] = useState<boolean[]>(() => Array(rowCount).fill(false));
  const [manual, setManual] = useState<boolean | null>(null);

  useScrollAnimation(({ ScrollTrigger }) => {
    const rows = rowsRef.current?.querySelectorAll<HTMLElement>("[data-row]");
    if (!rows) return;
    const mark = (i: number, value: boolean) => setPassed((p) => p.map((v, k) => (k === i ? value : v)));
    rows.forEach((row, i) => {
      // "Passou" = o topo da linha está acima de 68% da tela.
      ScrollTrigger.create({ trigger: row, start: ROW_TRIGGER, onEnter: () => mark(i, true), onLeaveBack: () => mark(i, false) });
    });
  });

  useEffect(() => {
    const el = rowsRef.current;
    if (!el || !prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => setManual((m) => m ?? true), REDUCED_AUTO_ON_MS);
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [rowsRef]);

  const on = manual ?? passed.every(Boolean);

  return {
    on,
    rowOn: (i: number) => (manual === null ? passed[i] : manual),
    toggle: () => setManual(!on),
  };
};
