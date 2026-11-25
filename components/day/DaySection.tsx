"use client";

import { useEffect, useRef } from "react";
import { CloudSlot } from "@/components/cloud/CloudSlot";
import { setCloudState } from "@/components/cloud/state";
import { profileSummary } from "@/components/company/CompanyProfile";
import { clockText, DAY_END, DAY_SCRUB_STEP, DAY_START, dayCounters } from "@/components/day/data";
import { DayFeed } from "@/components/day/DayFeed";
import { DayTimeline } from "@/components/day/DayTimeline";
import { useDay } from "@/components/day/useDay";
import { ROLES } from "@/components/hero/data";
import { Reveal } from "@/components/motion/Reveal";
import { RollingNumber } from "@/components/motion/RollingNumber";

const EMPTY_UNTIL = 8.15;

const buttonLabel = (playing: boolean, t: number) => {
  if (playing) return "Pausar";
  if (t >= DAY_END) return "Recomeçar o dia";
  return t > DAY_START ? "Continuar" : "Começar o dia";
};

const roleNote = (role: number, openedAt: number | null) => {
  if (role >= 0) return ROLES[role].text;
  if (openedAt !== null) return `São ${clockText(openedAt)}. Veja o que já aconteceu hoje.`;
  return "Escolha um papel para ver só a parte dele.";
};

const PlayIcon = ({ playing }: { playing: boolean }) => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    {playing ? (
      <>
        <rect x="2" y="1" width="4" height="14" />
        <rect x="10" y="1" width="4" height="14" />
      </>
    ) : (
      <path d="M3 1l12 7-12 7z" />
    )}
  </svg>
);

const Stat = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col gap-1 bg-bg px-5.5 py-4.5">
    <RollingNumber value={value} className="font-mono text-stat font-medium" />
    <span className="text-meta text-mut">{label}</span>
  </div>
);

/** Capítulo 3, "Um dia na sua empresa": relógio de 08:00 a 18:00 que pausa nas decisões. */
export const DaySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { state, profile, events, shown, role, openedAt, pickRole, pendingCount, feed, toggle, scrub, approve } = useDay(sectionRef);
  const { t, playing, approved, settledUntil } = state;
  const counters = dayCounters(t, profile.size);
  const clock = clockText(t);

  // Os ponteiros do relógio de pontos acompanham a hora da simulação.
  useEffect(() => setCloudState({ hour: t }), [t]);

  return (
    <section id="dia" ref={sectionRef} className="bg-bg px-7 py-30 text-ink max-nav:px-4 max-nav:py-20">
      <div className="mx-auto flex max-w-page flex-col gap-12">
        <Reveal className="chapter-head">
          <div className="flex max-w-title flex-col gap-4.5">
            <span className="label text-sm">(02) Um dia na sua empresa</span>
            <h2 data-split className="m-0 text-section font-extrabold tracking-title text-balance">O dia inteiro em um minuto.</h2>
            <p className="m-0 max-w-lead text-lead text-mut">
              Aperte o play ou arraste o relógio. A rotina anda sozinha, com a ajuda da IA. Quando algo precisa de você, ela para e espera.
            </p>
          </div>
          <CloudSlot shape="ring" className="chapter-slot" />
        </Reveal>

        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Ver o dia como" className="flex flex-wrap items-center gap-2">
            <span className="label mr-1.5">Ver como</span>
            {ROLES.map((r, i) => (
              <button
                key={r.n}
                type="button"
                aria-pressed={i === role}
                onClick={() => pickRole(i)}
                className="pchip min-h-11 cursor-pointer border-2 border-ink bg-bg px-4 text-base font-bold text-ink"
              >
                {r.n}
              </button>
            ))}
          </div>
          <p key={role} aria-live="polite" className={`m-0 min-h-14 max-w-wide text-lead text-pretty ${role >= 0 ? "pop" : "text-mut"}`}>
            {roleNote(role, openedAt)}
          </p>
          <span className="label text-mut">
            {profile.configured ? `Simulando: ${profileSummary(profile)}` : "Simulando uma empresa de exemplo. Monte a sua em “Os sete pacotes”."}
          </span>
        </div>

        <Reveal delay={0.1} className="min-w-0 border-2 border-ink bg-bg shadow-hard-12">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 border-b-2 border-ink px-7 py-6">
            <RollingNumber value={clock} className="day-clock font-mono text-clock font-medium tracking-clock" />
            <button
              type="button"
              onClick={toggle}
              className="hard inline-flex min-h-14 cursor-pointer items-center gap-2.5 border-2 border-ink bg-ink px-5.5 text-nav font-extrabold text-bg shadow-purple-4"
            >
              <PlayIcon playing={playing} />
              <span>{buttonLabel(playing, t)}</span>
            </button>
            <label className="day-scrub flex min-w-0 flex-col gap-1">
              <span className="label text-xs">Hora do dia</span>
              <input
                className="clock"
                type="range"
                min={DAY_START}
                max={DAY_END}
                step={DAY_SCRUB_STEP}
                value={t}
                onChange={(e) => scrub(parseFloat(e.target.value))}
                aria-valuetext={clock}
              />
            </label>
          </div>

          <div className="day-stats gap-0.5 border-b-2 border-ink bg-ink">
            <Stat value={counters.launched} label="pedidos lançados" />
            <Stat value={counters.approved} label="pedidos aprovados" />
            <Stat value={counters.delivered} label="entregas feitas" />
            <div className={`wait-cell flex flex-col gap-1 px-5.5 py-4.5 ${pendingCount ? "on" : ""}`}>
              <RollingNumber value={pendingCount} className="font-mono text-stat font-medium" />
              <span className="wait-label text-meta">esperando você</span>
            </div>
          </div>

          <DayTimeline t={t} events={events} has={shown} approved={approved} settledUntil={settledUntil} />
          <DayFeed feed={feed} approved={approved} settledUntil={settledUntil} empty={t <= EMPTY_UNTIL} onApprove={approve} />
        </Reveal>
      </div>
    </section>
  );
};
