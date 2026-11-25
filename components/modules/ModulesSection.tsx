"use client";

import { MODULES, moduleNumber } from "@/components/modules/data";
import { useOpenModule } from "@/components/modules/OpenModule";
import { Reveal } from "@/components/motion/Reveal";

/**
 * (04) Os sete pacotes: nomes grandes à esquerda; o cartão fixo à direita troca
 * o conteúdo no hover, no foco ou no clique. Nada pula na página.
 */
export const ModulesSection = () => {
  const { mod, setMod } = useOpenModule();
  const current = MODULES[mod];
  const pick = (i: number) => {
    if (i !== mod) setMod(i);
  };

  return (
    <section id="modulos" data-cut="120" className="grain relative -mt-30 bg-hd-purple px-7 pt-60 pb-30 text-hd-white">
      <div className="mx-auto flex max-w-page flex-col gap-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4.5">
            <span className="label text-sm">(04) A plataforma</span>
            <h2 data-split className="m-0 text-section font-extrabold tracking-title">
              Sete pacotes.
              <br />
              Um só fluxo.
            </h2>
          </div>
          <p className="m-0 max-w-modules text-lead">
            Contrate só os pacotes que fazem sentido para você. Agenda, mensagens e auditoria vêm em todos.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-wrap items-start gap-x-16 gap-y-10">
          <div role="group" aria-label="Módulos" className="modules-list flex min-w-0 flex-col border-t-2 border-hd-white">
            {MODULES.map((m, i) => (
              <button
                key={m.name}
                type="button"
                aria-pressed={i === mod}
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                className="modbtn flex min-h-26 w-full cursor-pointer items-baseline gap-6 border-0 border-b-2 border-hd-white bg-transparent py-3.5 text-left text-module font-extrabold tracking-title text-hd-lilac-light"
              >
                <span className="flex-none font-mono text-base font-normal tracking-normal">{moduleNumber(i)}</span>
                <span className="min-w-0 flex-auto">{m.name}</span>
                <span className="go flex-none text-hd-cyan" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="modules-card sticky top-27.5 min-h-105 min-w-0 border-2 border-hd-ink bg-hd-white p-9 text-hd-ink shadow-ink-12">
            <div key={mod} aria-live="polite" className="pop flex flex-col gap-5">
              <span className="font-mono text-sm text-hd-purple">{moduleNumber(mod)} / 07</span>
              <h3 className="m-0 text-card font-extrabold tracking-card">{current.name}</h3>
              <p className="m-0 text-lead leading-snug font-medium text-pretty">{current.promise}</p>
              <ul className="m-0 flex list-none flex-col gap-3 border-t-2 border-hd-ink p-0 pt-5">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-baseline gap-3.5 text-nav leading-snug">
                    <span aria-hidden="true" className="inline-block size-2.5 flex-none bg-hd-purple" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
