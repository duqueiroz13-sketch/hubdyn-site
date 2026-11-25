"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import { NAV_SECTIONS, scrollToSection } from "@/components/nav/sections";
import { useDialog } from "@/components/nav/useDialog";
import { SITE_LINKS } from "@/lib/site-links";

/**
 * Menu do celular (abaixo de 820 px): botão "Menu" que abre a lista de
 * capítulos em tela cheia, com "Agendar demonstração" e "Entrar" no fim.
 * A camada vai para o <body> por portal, acima de tudo.
 */
export const MobileMenu = () => {
  const { open, openDialog, close, dialogRef, triggerRef } = useDialog();

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    close();
    // Nas páginas internas o capítulo não existe: o link segue para a home.
    if (!document.getElementById(id)) return;
    e.preventDefault();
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
        className="xbtn inline-flex min-h-11.5 cursor-pointer items-center gap-2.5 border-2 border-ink bg-bg px-3.5 text-base font-bold text-ink nav:hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/hubdyn-fluxo-cor.svg" alt="" width={20} height={21} className="block h-auto w-5" />
        <span>Menu</span>
      </button>

      {open &&
        createPortal(
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-40 flex flex-col gap-3 overflow-y-auto bg-bg px-4 py-6 text-ink">
            <div className="flex items-center justify-between gap-4">
              <span className="label text-sm text-acc2">Hubdyn</span>
              <button
                type="button"
                data-autofocus
                onClick={close}
                className="hard inline-flex min-h-12 cursor-pointer items-center gap-2.5 border-2 border-ink bg-transparent px-4.5 text-base font-bold text-ink shadow-hard-4"
              >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                  <path d="M2 2l10 10M12 2L2 12" />
                </svg>
                <span>Fechar</span>
              </button>
            </div>

            <nav aria-label="Capítulos" className="flex flex-col border-t-2 border-ink">
              {NAV_SECTIONS.map((s, i) => (
                <a key={s.id} href={`/#${s.id}`} onClick={go(s.id)} className="menu-link flex min-h-18 items-baseline gap-4 border-b-2 border-ink py-4">
                  <span className="font-mono text-sm text-acc2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex flex-col gap-1">
                    <span className="text-item font-extrabold tracking-marquee">{s.name}</span>
                    <span className="text-meta text-mut">{s.desc}</span>
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3.5 pt-4 pb-7">
              <Link href="/#demo" onClick={go("demo")} className="hard flex min-h-14 items-center justify-center bg-hd-purple px-5 text-lg font-bold text-hd-white shadow-hard-5">
                Agendar demonstração
              </Link>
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
