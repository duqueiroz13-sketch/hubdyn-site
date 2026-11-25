"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** Mede os cliques nos botões que levam à demonstração, em qualquer página. */
export const Measure = () => {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href$="#demo"]');
      if (link) track("cta_demonstracao", link.closest("section[id]")?.id ?? "cabecalho");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
};
