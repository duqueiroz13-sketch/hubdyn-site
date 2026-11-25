"use client";

import { useEffect, useState } from "react";
import { NAV_SECTIONS, SPY_LABELS } from "@/components/nav/sections";

/** Faixa do meio da tela que decide qual seção está "atual". */
const SPY_MARGIN = "-45% 0px -45% 0px";

/** Indicador lateral: uma marca por seção; a da seção atual cresce. */
export const SectionSpy = () => {
  const [current, setCurrent] = useState("topo");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: SPY_MARGIN },
    );
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Seções da página" className="spy fixed top-1/2 right-4.5 z-25 flex -translate-y-1/2 flex-col gap-3 max-nav:hidden">
      {NAV_SECTIONS.map(({ id }) => (
        <a key={id} className="spydot" href={`#${id}`} aria-label={SPY_LABELS[id]} aria-current={current === id ? "true" : undefined} />
      ))}
    </nav>
  );
};
