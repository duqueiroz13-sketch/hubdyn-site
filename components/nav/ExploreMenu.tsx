"use client";

import type { CSSProperties, MouseEvent } from "react";
import { createPortal } from "react-dom";
import { NAV_SECTIONS, scrollToSection } from "@/components/nav/sections";
import { useDialog } from "@/components/nav/useDialog";
import { SITE_LINKS } from "@/lib/site-links";

const RING = 38;
const SPOKE = 30;

const angle = (i: number) => ((-90 + (i * 360) / NAV_SECTIONS.length) * Math.PI) / 180;
const SPOKES = NAV_SECTIONS.map((_, i) => `M50 50 L${(50 + SPOKE * Math.cos(angle(i))).toFixed(2)} ${(50 + SPOKE * Math.sin(angle(i))).toFixed(2)}`).join(" ");

/**
 * Botão "Explorar" (vira "Menu" abaixo de 820 px) e a camada em tela cheia:
 * as seções em círculo em volta do símbolo, ligadas por linhas que se desenham.
 * No celular a mesma camada vira lista, com "Agendar demonstração" e "Entrar".
 * A camada vai para o <body> por portal, acima do indicador lateral.
 */
export const ExploreMenu = () => {
  const { open, openDialog, close, dialogRef, triggerRef } = useDialog();

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    close();
    scrollToSection(id);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Explorar o site"
        className="xbtn inline-flex min-h-11.5 cursor-pointer items-center gap-2.5 border-2 border-ink bg-bg px-3.5 text-base font-bold text-ink"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/hubdyn-fluxo-cor.svg" alt="" width={20} height={21} className="block h-auto w-5" />
        <span className="max-nav:hidden">Explorar</span>
        <span className="nav:hidden">Menu</span>
      </button>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Explorar o site"
            className="fixed inset-0 z-40 flex flex-col gap-3 overflow-y-auto bg-bg px-7 py-6 text-ink max-nav:px-4"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="label text-sm text-acc2">Explorar a Hubdyn</span>
              <button
                type="button"
                data-autofocus
                onClick={close}
                aria-label="Fechar"
                className="hard inline-flex min-h-12 cursor-pointer items-center gap-2.5 border-2 border-ink bg-transparent px-4.5 text-base font-bold text-ink shadow-hard-4"
              >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                  <path d="M2 2l10 10M12 2L2 12" />
                </svg>
                <span>Fechar</span>
              </button>
            </div>

            <nav aria-label="Seções" className="nstage relative mx-auto aspect-square w-full max-w-title flex-none">
              <svg className="nlines absolute inset-0 size-full max-list:hidden" aria-hidden="true" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" fill="none" stroke="#293449" strokeWidth=".3" strokeDasharray="1 1.6" />
                <circle className="norbit" cx="50" cy="50" r="44" fill="none" stroke="#65748F" strokeWidth=".25" strokeDasharray="0.6 3" />
                <path className="nline" d={SPOKES} pathLength={100} fill="none" stroke="#00D4C8" strokeWidth=".35" />
              </svg>
              <div
                className="ncore pointer-events-none absolute max-list:hidden top-1/2 left-1/2 flex aspect-square -translate-1/2 items-center justify-center"
                aria-hidden="true"
              >
                <span className="nring absolute inset-0 rounded-full border-2 border-hd-cyan" />
                <span className="nring nring2 absolute inset-0 rounded-full border-2 border-hd-purple" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/hubdyn-fluxo-cor.svg" alt="" className="ncore-mark block h-auto" />
              </div>
              {NAV_SECTIONS.map((s, i) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  className="nnode"
                  style={
                    {
                      left: `${(50 + RING * Math.cos(angle(i))).toFixed(2)}%`,
                      top: `${(50 + RING * Math.sin(angle(i))).toFixed(2)}%`,
                      animationDelay: `${(0.08 + i * 0.05).toFixed(2)}s`,
                    } as CSSProperties
                  }
                >
                  <span className="font-mono text-sm text-acc2">{String(i).padStart(2, "0")}</span>
                  <span className="nlabel text-node font-extrabold tracking-marquee">{s.name}</span>
                  <span className="text-sm leading-snug text-mut">{s.desc}</span>
                </a>
              ))}
            </nav>

            <div className="mnav flex-col gap-3.5 px-3 pt-4 pb-7">
              <a
                href="#demo"
                onClick={go("demo")}
                className="hard flex min-h-14 items-center justify-center bg-hd-purple px-5 text-lg font-bold text-hd-white shadow-hard-5"
              >
                Agendar demonstração
              </a>
              <a href={SITE_LINKS.login} className="flex min-h-13 items-center justify-center border-2 border-ink px-5 text-lg font-bold text-ink">
                Entrar
              </a>
            </div>
          </div>,
          // Fora do cabeçalho (que cria a própria camada de empilhamento).
          document.body,
        )}
    </>
  );
};
