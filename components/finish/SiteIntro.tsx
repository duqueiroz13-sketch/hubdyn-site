"use client";

import { useEffect } from "react";
import { INTRO_SESSION_KEY } from "@/lib/intro-key";
/** A abertura inteira dura até 1 segundo (ver .site-intro em globals.css). */
const INTRO_MS = 1000;

/**
 * Abertura (frente 7): o símbolo oficial se revela sobre fundo escuro, só na
 * primeira visita da sessão e nunca com movimento reduzido. Quem decide é o
 * script do <head> (atributo data-intro no <html>), antes da primeira pintura;
 * aqui só marcamos a sessão e limpamos o atributo no fim.
 */
export const SiteIntro = () => {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) return;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Sem armazenamento: a abertura pode voltar a aparecer, sem prejuízo.
    }
    const t = setTimeout(() => root.removeAttribute("data-intro"), INTRO_MS + 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="site-intro" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/hubdyn-fluxo-cor.svg" alt="" width={97} height={100} className="site-intro-mark" />
    </div>
  );
};
