import type { ShapeName } from "@/components/cloud/shapes";

type Rotation = (time: number, nx: number, ny: number) => [yaw: number, tilt: number];

type Chapter = {
  shape: ShapeName;
  /** Largura e altura da forma em unidades da nuvem, para caber no espaço. */
  extent: [number, number];
  alpha: number;
  size: number;
  palette: "theme" | "purple" | "blue";
  rotation: Rotation;
};

const sway = (time: number, speed: number, amount: number) => Math.sin(time * speed) * amount;

/** Um capítulo da home por forma, na ordem da página. */
export const CHAPTERS: Chapter[] = [
  { shape: "brain", extent: [2.7, 2.1], alpha: 0.75, size: 2, palette: "theme", rotation: (t, nx, ny) => [t * 0.00022 + nx * 0.35, -0.12 + ny * 0.12] },
  { shape: "grid", extent: [3, 1.9], alpha: 0.9, size: 2.2, palette: "theme", rotation: (t, nx) => [sway(t, 0.0004, 0.22) + nx * 0.2, 0.12] },
  { shape: "ring", extent: [2.3, 2.3], alpha: 0.9, size: 2.2, palette: "theme", rotation: (t, nx) => [sway(t, 0.0005, 0.25) + nx * 0.2, 0.1] },
  { shape: "blocks", extent: [2.9, 1.6], alpha: 1, size: 2.6, palette: "purple", rotation: (t, nx) => [sway(t, 0.0004, 0.38) + nx * 0.25, 0.3] },
  { shape: "rest", extent: [3.5, 1.4], alpha: 0.55, size: 2, palette: "theme", rotation: (t) => [t * 0.00008, 0.5] },
  { shape: "symbol", extent: [2.3, 2.3], alpha: 1, size: 2.6, palette: "blue", rotation: (t, nx) => [sway(t, 0.0005, 0.2) + nx * 0.25, 0] },
];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Roxo, azul e ciano legíveis em cada fundo (tokens da marca). */
export const PALETTES = {
  light: ["#6741D9", "#244AD9", "#00756E"].map(rgb),
  dark: ["#9A85FF", "#85A5FF", "#00D4C8"].map(rgb),
  purple: ["#FFFFFF", "#D9CFFF", "#00D4C8"].map(rgb),
  blue: ["#FFFFFF", "#FFFFFF", "#00D4C8"].map(rgb),
};

/** A troca de forma começa quando o próximo capítulo chega a 85% da tela e dura 60% dela. */
export const TRANSITION = { start: 0.85, span: 0.6 };
export const INTRO_MS = 1600;
export const POINTS = { desktop: 26000, compact: 12000, fallback: 1800 };
export const COMPACT_WIDTH = 820;
export const MAX_DPR = 2;
