"use client";

import { useRef, type CSSProperties } from "react";
import { useCompare } from "@/components/difference/useCompare";
import { Reveal } from "@/components/motion/Reveal";

const ROWS = [
  { label: "Informação", before: "Relatório do mês passado", after: "Alerta hoje, antes do problema" },
  { label: "Trabalho repetitivo", before: "Digitar e conferir na mão", after: "A IA prepara, você confere e aprova" },
  { label: "Campo e escritório", before: "Planilhas paralelas e mensagens soltas", after: "Venda, estoque, campo e pós-venda no mesmo fluxo" },
  { label: "Onde funciona", before: "Só no computador da empresa", after: "No navegador e no celular" },
];

/** (03) Por que Hubdyn: o interruptor risca o "antes" e revela o "depois". */
export const DifferenceSection = () => {
  const rowsRef = useRef<HTMLDivElement>(null);
  const { on, rowOn, toggle } = useCompare(rowsRef, ROWS.length);

  return (
    <section id="diferenca" className="bg-bg px-7 py-30 text-ink">
      <div className="mx-auto flex max-w-page flex-col gap-14">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-title flex-col gap-4.5">
            <span className="label text-sm">(03) Por que Hubdyn</span>
            <h2 data-split className="m-0 text-section font-extrabold tracking-title text-balance">Agora ligue a Hubdyn.</h2>
          </div>
          <div className="flex items-center gap-4.5">
            <span className="label text-meta">{on ? "Hubdyn ligada" : "Hubdyn desligada"}</span>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label="Ligar a Hubdyn"
              onClick={toggle}
              className="sw flex h-17 w-33 cursor-pointer items-center border-2 border-ink bg-bg p-1 shadow-hard-6"
            >
              <span className="knob block size-14 bg-ink" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div ref={rowsRef} className="flex flex-col border-t-2 border-ink">
            {ROWS.map((row, i) => (
              <div
                key={row.label}
                data-row
                data-on={rowOn(i)}
                style={{ "--row-delay": `${i * 0.08}s` } as CSSProperties}
                className="cmp-row flex flex-wrap items-baseline gap-x-10 gap-y-3 border-b-2 border-ink py-7.5"
              >
                <span className="cmp-label label text-meta">{row.label}</span>
                <div className="cmp-text flex min-w-0 flex-col gap-2 text-compare font-bold tracking-marquee">
                  <span>
                    <span className="old">{row.before}</span>
                  </span>
                  <span className="new">
                    <span>{row.after}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
