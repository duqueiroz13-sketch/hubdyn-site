"use client";

import { useSyncExternalStore } from "react";

/** Tempos compartilhados (as curvas CSS ficam em globals.css). */
export const THEME_TRANSITION_MS = 500;

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReduced = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(REDUCED_QUERY).matches;

export const useReducedMotion = () =>
  useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
