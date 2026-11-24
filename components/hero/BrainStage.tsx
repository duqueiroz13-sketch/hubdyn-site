"use client";

import { useEffect, useRef, type RefObject } from "react";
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

const monoFamily = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim() || "ui-monospace, monospace";

export const BrainStage = ({ engineRef, brainState, onSector, onCore }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef(brainState);
  const reduced = useReducedMotion();

  useEffect(() => {
    stateRef.current = brainState;
  }, [brainState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new BrainEngine(canvas, () => stateRef.current, reduced, monoFamily());
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [engineRef, reduced]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = engineRef.current?.hitTest(e.clientX, e.clientY);
    if (hit?.kind === "sector") onSector(hit.index);
    if (hit?.kind === "core") onCore();
  };

  return (
    <div id="cerebro" className="flex min-w-0 hero-stage scroll-mt-22 flex-col items-center gap-3.5">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Cérebro em três dimensões que liga setores, pessoas e o aplicativo da empresa a um núcleo de inteligência. Use os botões ao lado para entrar em cada setor."
        onClick={handleClick}
        onMouseMove={(e) => engineRef.current?.pointer(e.clientX, e.clientY)}
        onMouseLeave={() => engineRef.current?.leave()}
        className="block aspect-stage max-h-195 min-h-110 w-full border-2 border-ink bg-hd-ink shadow-stage"
      />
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
