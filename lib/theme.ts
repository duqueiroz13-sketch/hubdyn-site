"use client";

import { useCallback, useSyncExternalStore } from "react";
import { THEME_TRANSITION_MS } from "@/lib/motion";
import { THEME_STORAGE_KEY } from "@/lib/theme-key";

export type Theme = "light" | "dark";

const readTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

let transitionTimer: ReturnType<typeof setTimeout> | undefined;

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.setAttribute("data-thx", "true");
  root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Armazenamento bloqueado: o tema vale só para esta visita.
  }
  clearTimeout(transitionTimer);
  transitionTimer = setTimeout(() => root.removeAttribute("data-thx"), THEME_TRANSITION_MS);
};

export const useTheme = () => {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "light");
  const toggle = useCallback(() => applyTheme(readTheme() === "dark" ? "light" : "dark"), []);
  return { theme, toggle };
};
