"use client";

import { useState, type CSSProperties } from "react";
import { SECTORS } from "@/components/hero/data";

/** Raio do anel de setores, em % da moldura do cérebro. */
const RING = { x: 45, y: 43 };

const position = (i: number): CSSProperties => {
  const angle = ((-90 + (i * 360) / SECTORS.length) * Math.PI) / 180;
  return { left: `${(50 + RING.x * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + RING.y * Math.sin(angle)).toFixed(2)}%` };
};

/**
 * Os sete setores em volta do cérebro. Ficam discretos e ganham destaque com
 * o mouse ou o foco; o setor escolhido mostra a sua frase embaixo. Some no
 * celular, onde a mesma informação aparece em "Um dia" e nos pacotes.
 */
export const SectorRing = () => {
  const [open, setOpen] = useState(-1);

  return (
    <div className="sector-ring absolute inset-0 max-nav:hidden" onMouseLeave={() => setOpen(-1)}>
      <div role="group" aria-label="Setores da empresa">
        {SECTORS.map((sector, i) => (
          <button
            key={sector.name}
            type="button"
            aria-pressed={i === open}
            style={position(i)}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            className="sector-chip label absolute min-h-11 -translate-1/2 cursor-pointer border-2 border-line2 bg-bg px-3 text-ink"
          >
            {sector.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sector-note absolute inset-x-0 top-full m-0 pt-2 mx-auto max-w-copy text-center text-base font-medium text-pretty text-mut">
        {open >= 0 ? SECTORS[open].text : ""}
      </p>
    </div>
  );
};
