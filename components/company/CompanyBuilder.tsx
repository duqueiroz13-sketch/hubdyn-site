"use client";

import type { ReactNode } from "react";
import { profileSummary, useCompanyProfile } from "@/components/company/CompanyProfile";
import { SECTORS, SEGMENTS, SIZE_NAMES } from "@/components/hero/data";

const CHIP = "chip-ink min-h-11 cursor-pointer border-2 border-hd-ink bg-hd-white px-4 text-base font-semibold text-hd-ink";

const Step = ({ label, groupLabel, children }: { label: string; groupLabel: string; children: ReactNode }) => (
  <div className="flex flex-col gap-2.5">
    <span className="label text-hd-muted">{label}</span>
    <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-2">
      {children}
    </div>
  </div>
);

/**
 * "Monte a sua empresa": segmento, tamanho e setores ligados (mínimo dois).
 * O perfil muda o "Um dia" e segue no formulário de demonstração.
 */
export const CompanyBuilder = () => {
  const { profile, pickSeg, pickSize, toggleSector } = useCompanyProfile();

  return (
    <div id="monte" className="flex scroll-mt-28 flex-col gap-6 border-2 border-hd-ink bg-hd-white p-8 text-hd-ink shadow-ink-12 max-nav:p-5">
      <div className="flex flex-col gap-3">
        <span className="label text-sm text-hd-purple">Monte a sua empresa</span>
        <h3 className="m-0 text-card font-extrabold tracking-card text-balance">Monte a sua. Veja ela funcionando.</h3>
        <p className="m-0 max-w-lead text-body text-hd-muted">
          Escolha o segmento, o tamanho e os setores. O dia simulado se reorganiza com a sua realidade, e a demonstração já chega preparada.
        </p>
      </div>

      <div className="builder-grid gap-x-10 gap-y-6">
        <Step label="1 · Segmento" groupLabel="Segmento">
          {SEGMENTS.map((g, i) => (
            <button key={g.n} type="button" aria-pressed={i === profile.seg} onClick={() => pickSeg(i)} className={CHIP}>
              {g.n}
            </button>
          ))}
        </Step>
        <Step label="2 · Tamanho" groupLabel="Tamanho da empresa">
          {SIZE_NAMES.map((n, i) => (
            <button key={n} type="button" aria-pressed={i === profile.size} onClick={() => pickSize(i)} className={CHIP}>
              {n}
            </button>
          ))}
        </Step>
        <Step label="3 · Setores que você usa" groupLabel="Setores que você usa">
          {SECTORS.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={profile.has[i]} onClick={() => toggleSector(i)} className={`${CHIP} inline-flex items-center gap-2.5 px-3.5`}>
              <span className="box inline-block size-3 border-2 border-hd-ink" aria-hidden="true" />
              <span>{s.name}</span>
            </button>
          ))}
        </Step>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-hd-ink pt-5">
        <p aria-live="polite" className="m-0 text-nav font-bold">
          {profile.configured ? `Sua empresa: ${profileSummary(profile)}` : "Ainda no exemplo. Escolha uma opção para começar."}
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a className="hard inline-flex min-h-12.5 items-center gap-2 border-2 border-hd-ink bg-hd-white px-5 text-base font-bold text-hd-ink shadow-ink-4" href="#dia">
            Ver um dia na sua empresa <span aria-hidden="true">↑</span>
          </a>
          <a className="hard inline-flex min-h-12.5 items-center gap-2 border-2 border-hd-ink bg-hd-ink px-5 text-base font-bold text-hd-white shadow-cyan-5" href="#demo">
            Agendar demonstração <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
};
