"use client";

import { useSyncExternalStore } from "react";

/** Tempos compartilhados (as curvas CSS ficam em globals.css). */
export const THEME_TRANSITION_MS = 500;
export const FEED_INTERVAL_MS = 1700;
export const SECTOR_ROTATE_MS = 4800;
export const BRAIN_AIM_HOLD_MS = 7000;
export const BRAIN_BURST_MS = 800;
export const BRAIN_INTRO_MS = 2000;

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
