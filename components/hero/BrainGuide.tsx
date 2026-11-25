"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { emitSignal, setCloudState, useCloudState } from "@/components/cloud/state";
import { CORE, linkedSectors } from "@/components/cloud/synapses";
import { useCompanyProfile } from "@/components/company/CompanyProfile";
import { SECTOR_MODULE, SECTORS } from "@/components/hero/data";
import { EVENT_MS, EVENT_TAG, SECTOR_REST_MS, sectorEvents, type SectorEvent } from "@/components/hero/events";
import { MODULES } from "@/components/modules/data";
import { packageHref } from "@/components/pages/data";
import { prefersReducedMotion } from "@/lib/motion";

/** Raio do anel de setores, em % da área do cérebro. */
const RING = { x: 46, y: 44 };

const position = (i: number): CSSProperties => {
  const angle = ((-90 + (i * 360) / SECTORS.length) * Math.PI) / 180;
  return { left: `${(50 + RING.x * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + RING.y * Math.sin(angle)).toFixed(2)}%` };
};

/** O sinal que cada acontecimento dispara nas sinapses do cérebro. */
const signalFor = (event: SectorEvent, sector: number, step: number) => {
  if (event.kind === "ai") return { from: CORE, to: sector, kind: "ai" as const };
  if (event.kind === "alert") return { from: sector, to: CORE, kind: "alert" as const };
  const links = linkedSectors(sector);
  return { from: sector, to: links[step % links.length], kind: "flow" as const };
};

const TAG_CLASS = { auto: "border-line2 text-mut", alert: "border-ink bg-ink text-bg", ai: "border-hd-purple bg-hd-purple text-hd-white" };

/**
 * O cérebro como um sistema vivo. Cada região é um setor: o escolhido acende,
 * vira para a frente e mostra o que está acontecendo ali agora. A rotina
 * corre sozinha pelas sinapses; um problema sobe ao núcleo como alerta; a
 * Dyn IA responde com uma sugestão, e quem aprova é a pessoa. Enquanto
 * ninguém mexe, o passeio anda sozinho (nunca com movimento reduzido).
 */
export const BrainGuide = () => {
  const sector = useCloudState((s) => s.sector);
  const { profile, addDecision } = useCompanyProfile();
  const events = useMemo(() => sectorEvents(profile.seg), [profile.seg]);
  const [touring, setTouring] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [step, setStep] = useState(0);
  const [approved, setApproved] = useState<Record<string, true>>({});

  const list = events[sector];
  const event = list[Math.min(step, list.length - 1)];
  const key = `${sector}-${Math.min(step, list.length - 1)}`;
  const waiting = event.needsYou && !approved[key];

  // Cada acontecimento novo dispara um sinal no cérebro.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    emitSignal(signalFor(event, sector, step));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sector, step]);

  // Os acontecimentos do setor aparecem um a um; depois do último, o passeio segue.
  useEffect(() => {
    if (hovering || prefersReducedMotion()) return;
    const last = step >= list.length - 1;
    if (last && !touring) return;
    const timer = setTimeout(
      () => {
        if (!last) return setStep(step + 1);
        setStep(0);
        setCloudState({ sector: (sector + 1) % SECTORS.length });
      },
      last ? SECTOR_REST_MS : EVENT_MS,
    );
    return () => clearTimeout(timer);
  }, [touring, hovering, sector, step, list.length]);

  const choose = (i: number) => {
    setTouring(false);
    if (i === sector) return;
    setStep(0);
    setCloudState({ sector: i });
  };

  const approve = () => {
    setApproved((a) => ({ ...a, [key]: true }));
    addDecision();
    // A decisão volta do núcleo para o setor e segue para os vizinhos.
    emitSignal({ from: CORE, to: sector, kind: "ai" });
    linkedSectors(sector).forEach((to) => emitSignal({ from: sector, to, kind: "flow" }));
  };

  const mod = SECTOR_MODULE[sector];

  return (
    <div className="hero-guide min-w-0" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
      <div role="group" aria-label="Setores da empresa" className="guide-chips">
        {SECTORS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={i === sector}
            style={position(i)}
            onClick={() => choose(i)}
            className="sector-chip label min-h-11 cursor-pointer border-2 border-line2 bg-bg px-3 text-ink"
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="guide-card flex flex-col gap-3 border-2 border-ink bg-bg p-5 shadow-hard-6">
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <span className="label text-xs text-acc2">
            Agora em {SECTORS[sector].name} · setor {sector + 1} de {SECTORS.length}
          </span>
          <button
            type="button"
            aria-pressed={touring}
            onClick={() => setTouring((on) => !on)}
            className="ulink min-h-11 cursor-pointer border-0 bg-transparent p-0 text-meta font-bold text-ink"
          >
            {touring ? "Pausar o passeio" : "Continuar o passeio"}
          </button>
        </div>

        <div key={key} aria-live={touring ? "off" : "polite"} className={`guide-event pop flex flex-wrap items-center gap-x-3 gap-y-2 border-2 px-3.5 py-3 ${waiting ? "border-ink" : "border-line2"}`}>
          <span className={`label flex-none border-2 px-2 py-0.5 text-xs ${TAG_CLASS[event.kind]}`}>{EVENT_TAG[event.kind]}</span>
          <span className="min-w-0 flex-1 basis-56 text-base leading-snug font-medium">{event.txt}</span>
          {event.needsYou &&
            (approved[key] ? (
              <span className="label flex-none text-xs text-ok">Aprovado por você</span>
            ) : (
              <button type="button" onClick={approve} className="hard min-h-11 flex-none cursor-pointer border-2 border-ink bg-hd-purple px-4 text-btn font-extrabold text-hd-white shadow-hard-3">
                Aprovar
              </button>
            ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <Link className="text-base font-bold underline" href={packageHref(mod)}>
            Ver o pacote {MODULES[mod].name} <span aria-hidden="true">→</span>
          </Link>
          <span className="label text-xs text-mut">Simulação com dados fictícios</span>
        </div>
      </div>
    </div>
  );
};
