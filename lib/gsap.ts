"use client";

import { useEffect, type DependencyList } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Gsap = typeof import("gsap").gsap;
type ScrollTriggerType = typeof import("gsap/ScrollTrigger").ScrollTrigger;
export type GsapKit = { gsap: Gsap; ScrollTrigger: ScrollTriggerType };

let kit: Promise<GsapKit> | null = null;

/** GSAP + ScrollTrigger por importação dinâmica: fora do carregamento inicial. */
export const loadGsap = () =>
  (kit ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    return { gsap, ScrollTrigger };
  }));

/**
 * Monta animações de rolagem num gsap.context e desfaz tudo ao desmontar.
 * Com movimento reduzido não carrega nada.
 */
export const useScrollAnimation = (setup: (k: GsapKit) => void, deps: DependencyList = []) => {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    loadGsap().then((k) => {
      if (cancelled) return;
      const ctx = k.gsap.context(() => setup(k));
      revert = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      revert?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
