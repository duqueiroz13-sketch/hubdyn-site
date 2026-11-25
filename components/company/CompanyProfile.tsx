"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { MIN_SECTORS_ON, SECTORS, SEGMENTS, SIZE_NAMES } from "@/components/hero/data";
import { track } from "@/lib/track";

/**
 * Perfil de "Monte a sua empresa": segmento, tamanho e setores ligados.
 * Nasce em "Os sete pacotes" e é lido por "Um dia na sua empresa" e pelo
 * formulário de demonstração (campo `perfil`). Também conta as decisões que
 * o visitante aprovou nas simulações.
 */
export type CompanyProfile = {
  seg: number;
  size: number;
  has: boolean[];
  /** A pessoa já mexeu no montador? */
  configured: boolean;
};

type ProfileContext = {
  profile: CompanyProfile;
  pickSeg: (seg: number) => void;
  pickSize: (size: number) => void;
  /** Liga ou desliga um setor, respeitando o mínimo. Devolve a lista nova. */
  toggleSector: (index: number) => boolean[];
  /** Decisões aprovadas pelo visitante nas simulações da página. */
  decisions: number;
  addDecision: () => void;
};

const initialProfile: CompanyProfile = { seg: -1, size: -1, has: SECTORS.map(() => true), configured: false };

const Context = createContext<ProfileContext | null>(null);

export const profileSummary = ({ seg, size, has }: CompanyProfile) => {
  const count = has.filter(Boolean).length;
  return [
    seg >= 0 ? SEGMENTS[seg].n : "Segmento não informado",
    ...(size >= 0 ? [SIZE_NAMES[size]] : []),
    `${count} ${count === 1 ? "setor" : "setores"}`,
  ].join(" · ");
};

export const decisionsSummary = (n: number) => `${n} ${n === 1 ? "decisão aprovada" : "decisões aprovadas"} na simulação`;

export const CompanyProfileProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState(initialProfile);
  const [decisions, setDecisions] = useState(0);

  const value = useMemo<ProfileContext>(
    () => ({
      profile,
      pickSeg: (seg) => {
        if (!profile.configured) track("montador_usado");
        setProfile((p) => ({ ...p, seg, configured: true }));
      },
      pickSize: (size) => {
        if (!profile.configured) track("montador_usado");
        setProfile((p) => ({ ...p, size, configured: true }));
      },
      toggleSector: (index) => {
        const has = profile.has.slice();
        if (has[index] && has.filter(Boolean).length <= MIN_SECTORS_ON) return profile.has;
        has[index] = !has[index];
        if (!profile.configured) track("montador_usado");
        setProfile((p) => ({ ...p, has, configured: true }));
        return has;
      },
      decisions,
      addDecision: () => {
        track("decisao_aprovada");
        setDecisions((n) => n + 1);
      },
    }),
    [profile, decisions],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export const useCompanyProfile = () => {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useCompanyProfile precisa do CompanyProfileProvider");
  return ctx;
};
