"use client";

import { useMemo } from "react";
import { BrainStage } from "@/components/hero/BrainStage";
import { BuilderPanel } from "@/components/hero/BuilderPanel";
import { CORE_TEXT, SECTORS } from "@/components/hero/data";
import { HeroTitle } from "@/components/hero/HeroTitle";
import { IntroPanel } from "@/components/hero/IntroPanel";
import { useHero } from "@/components/hero/useHero";
import { ZoomPanel } from "@/components/hero/ZoomPanel";

/**
 * Primeira tela: título e painel à esquerda, cérebro à direita.
 * No celular as colunas empilham: título, painel, cérebro.
 */
export const Hero = () => {
  const { state, profile, actions, engineRef, pending, sectorsOn, peopleInSector } = useHero();
  const { view, sec } = state;
  const { has } = profile;
  const brainState = useMemo(() => ({ view, sec, has }), [view, sec, has]);
  const inCore = view === "core";

  return (
    <section id="topo" className="box-border px-7 pt-11 pb-18">
      <div data-hero-inner className="mx-auto flex max-w-hero origin-top-left flex-wrap items-start gap-x-14 gap-y-10 will-change-transform">
        <div className="hero-copy flex min-w-0 flex-col gap-7 pt-3">
          <div className="label flex items-center gap-3 text-sm text-ink">
            <span className="blink inline-block size-3 bg-hd-purple" aria-hidden="true" />
            <span>Plataforma de gestão · além do ERP · para todo tipo de empresa</span>
          </div>
          <HeroTitle />

          {view === "over" && !state.build && (
            <IntroPanel role={state.role} onPickRole={actions.pickRole} onOpenBuild={actions.openBuild} />
          )}
          {view === "over" && state.build && (
            <BuilderPanel
              seg={profile.seg}
              size={profile.size}
              has={has}
              onClose={actions.closeBuild}
              onPickSeg={actions.pickSeg}
              onPickSize={actions.pickSize}
              onToggleSec={actions.toggleSec}
              onEnterCore={actions.enterCore}
              onEnterSec={actions.enterSec}
            />
          )}
          {view !== "over" && (
            <ZoomPanel
              name={inCore ? "Núcleo" : SECTORS[sec].name}
              text={inCore ? CORE_TEXT : SECTORS[sec].text}
              people={inCore ? `${sectorsOn} setores · pessoas · app` : `Pessoas ligadas: ${peopleInSector}`}
              autoN={state.autoN}
              pending={pending}
              feed={state.feed}
              onBack={actions.back}
              onApprove={actions.approve}
            />
          )}
        </div>

        <BrainStage engineRef={engineRef} brainState={brainState} onSector={actions.enterSec} onCore={actions.enterCore} />
      </div>
    </section>
  );
};
