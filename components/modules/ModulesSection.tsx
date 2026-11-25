"use client";

import { useEffect } from "react";
import { CloudSlot } from "@/components/cloud/CloudSlot";
import { setCloudState } from "@/components/cloud/state";
import { CompanyBuilder } from "@/components/company/CompanyBuilder";
import { MODULES, moduleNumber } from "@/components/modules/data";
import { useOpenModule } from "@/components/modules/OpenModule";
import { packageHref } from "@/components/pages/data";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Capítulo 4, "Os sete pacotes": nomes grandes à esquerda; o cartão fixo à
 * direita troca o conteúdo no hover, no foco ou no clique e mostra uma tela
 * pequena com valores de exemplo. Embaixo, "Monte a sua empresa".
 */
export const ModulesSection = () => {
  const { mod, setMod } = useOpenModule();
  const current = MODULES[mod];

  // O bloco do pacote aberto acende na nuvem.
  useEffect(() => setCloudState({ block: mod }), [mod]);
  const pick = (i: number) => {
    if (i !== mod) setMod(i);
  };

  return (
    <section id="modulos" className="bg-hd-purple px-7 py-30 text-hd-white max-nav:px-4 max-nav:py-20">
      <div className="mx-auto flex max-w-page flex-col gap-12">
        <Reveal className="chapter-head">
          <div className="flex flex-col gap-4.5">
            <span className="label text-sm">(03) A plataforma</span>
            <h2 data-split className="m-0 text-section font-extrabold tracking-title">
              Sete pacotes.
              <br />
              Um só fluxo.
            </h2>
            <p className="m-0 max-w-lead text-lead">Contrate só os pacotes que fazem sentido para você. Agenda, mensagens e auditoria vêm em todos.</p>
          </div>
          <CloudSlot shape="blocks" className="chapter-slot" />
        </Reveal>

        <Reveal delay={0.1} className="flex flex-wrap items-start gap-x-16 gap-y-10">
          <div role="group" aria-label="Pacotes" className="modules-list flex min-w-0 flex-col border-t-2 border-hd-white">
            {MODULES.map((m, i) => (
              <button
                key={m.name}
                type="button"
                aria-pressed={i === mod}
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                className="modbtn flex min-h-22 max-nav:min-h-16 w-full cursor-pointer items-baseline gap-6 border-0 border-b-2 border-hd-white bg-transparent py-3 text-left text-module font-extrabold tracking-title text-hd-lilac-light"
              >
                <span className="flex-none font-mono text-base font-normal tracking-normal">{moduleNumber(i)}</span>
                <span className="min-w-0 flex-auto">{m.name}</span>
                <span className="go flex-none text-hd-cyan" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="modules-card sticky top-27.5 min-w-0 border-2 border-hd-ink bg-hd-white p-8 text-hd-ink shadow-ink-12 max-nav:p-5">
            <div key={mod} aria-live="polite" className="pop flex flex-col gap-5">
              <span className="font-mono text-sm text-hd-purple">{moduleNumber(mod)} / 07</span>
              <h3 className="m-0 text-card font-extrabold tracking-card">{current.name}</h3>
              <p className="m-0 text-lead leading-snug font-medium text-pretty">{current.promise}</p>
              <ul className="m-0 flex list-none flex-col border-2 border-hd-ink p-0">
                {current.bullets.map((b, i) => (
                  <li key={b} className="module-row flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-3.5">
                    <span className="min-w-0 flex-1 basis-56 text-base leading-snug">{b}</span>
                    <span className="tabular flex-none bg-hd-ink px-2.5 py-1 font-mono text-meta text-hd-white">{current.sample[i]}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="label text-xs text-hd-muted">Valores de exemplo, fictícios</span>
                <a className="text-base font-bold underline" href={packageHref(mod)}>
                  Ver o pacote completo <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <CompanyBuilder />
        </Reveal>
      </div>
    </section>
  );
};
