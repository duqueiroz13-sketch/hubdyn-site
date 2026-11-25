"use client";

import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import { BrainEngine, type BrainState } from "@/components/hero/brain/engine";
import { useReducedMotion } from "@/lib/motion";

type Props = {
  engineRef: RefObject<BrainEngine | null>;
  brainState: BrainState;
  onSector: (index: number) => void;
  onCore: () => void;
};

const LEGEND = [
  { label: "Setores", swatch: "size-3 rounded-full border-2 border-hd-cyan" },
  { label: "Pessoas", swatch: "size-3 rounded-full bg-ink" },
  { label: "Com o app no celular", swatch: "h-3 w-2 rounded-xs bg-hd-cyan" },
];

/** Aparelhos fracos ficam no canvas 2D (fallback do protótipo). */
const MIN_CORES = 4;
const MIN_MEMORY_GB = 4;

const monoFamily = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim() || "ui-monospace, monospace";

const canUseWebGL = () => {
  const nav = navigator as Navigator & { deviceMemory?: number };
  if ((nav.hardwareConcurrency ?? MIN_CORES) < MIN_CORES) return false;
  if ((nav.deviceMemory ?? MIN_MEMORY_GB) < MIN_MEMORY_GB) return false;
  try {
    const probe = document.createElement("canvas");
    return !!probe.getContext("webgl2") || !!probe.getContext("webgl");
  } catch {
    return false;
  }
};

/**
 * Palco do cérebro, sempre escuro. Com WebGL, a nuvem densa (Three.js,
 * carregado sob demanda) fica por baixo e o canvas 2D desenha por cima
 * setores, pessoas, arcos e rótulos. Sem WebGL, o 2D desenha tudo.
 */
export const BrainStage = ({ engineRef, brainState, onSector, onCore }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef(brainState);
  const draggedRef = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    stateRef.current = brainState;
  }, [brainState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new BrainEngine(canvas, () => stateRef.current, reduced, monoFamily());
    engineRef.current = engine;

    let cancelled = false;
    const glCanvas = glRef.current;
    if (glCanvas && !reduced && canUseWebGL()) {
      import("@/components/hero/brain/gl").then(({ createBrainGL }) => {
        if (cancelled) return;
        const gl = createBrainGL(glCanvas);
        if (gl) engine.attachGL(gl);
      });
    }
    return () => {
      cancelled = true;
      engine.destroy();
      engineRef.current = null;
    };
  }, [engineRef, reduced]);

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    draggedRef.current = false;
    engineRef.current?.dragStart(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.dragMove(e.clientX) && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (e.pointerType === "mouse") engine.pointer(e.clientX, e.clientY);
  };
  const onPointerUp = () => {
    draggedRef.current = engineRef.current?.dragEnd() ?? false;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    // Depois de arrastar, soltar não conta como clique.
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    const hit = engineRef.current?.hitTest(e.clientX, e.clientY);
    if (hit?.kind === "sector") onSector(hit.index);
    if (hit?.kind === "core") onCore();
  };

  return (
    <div id="cerebro" className="hero-stage flex min-w-0 scroll-mt-22 flex-col items-center gap-3.5">
      <div data-brain-stage className="relative aspect-stage max-h-195 min-h-110 w-full border-2 border-ink bg-hd-ink shadow-stage">
        <canvas ref={glRef} aria-hidden="true" className="absolute inset-0 block size-full" />
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Cérebro em três dimensões que liga setores, pessoas e o aplicativo da empresa a um núcleo de inteligência. Arraste para girar. Use os botões ao lado para entrar em cada setor."
          onClick={handleClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onMouseLeave={() => engineRef.current?.leave()}
          className="brain-canvas absolute inset-0 block size-full"
        />
      </div>
      <div className="flex flex-wrap justify-center gap-x-5.5 gap-y-2.5 text-meta text-mut">
        {LEGEND.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-2">
            <span aria-hidden="true" className={`inline-block ${item.swatch}`} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};
