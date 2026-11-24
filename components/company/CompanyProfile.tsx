"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { MIN_SECTORS_ON, SECTORS, SEGMENTS, SIZE_NAMES } from "@/components/hero/data";

/**
 * Perfil de "Monte a sua empresa": segmento, tamanho e setores ligados.
 * Nasce na primeira tela e é lido por "Um dia na sua empresa" e, depois,
 * pelo formulário de demonstração (campo `perfil`).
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

export const CompanyProfileProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState(initialProfile);

  const value = useMemo<ProfileContext>(
    () => ({
      profile,
      pickSeg: (seg) => setProfile((p) => ({ ...p, seg, configured: true })),
      pickSize: (size) => setProfile((p) => ({ ...p, size, configured: true })),
      toggleSector: (index) => {
        const has = profile.has.slice();
        if (has[index] && has.filter(Boolean).length <= MIN_SECTORS_ON) return profile.has;
        has[index] = !has[index];
        setProfile((p) => ({ ...p, has, configured: true }));
        return has;
      },
    }),
    [profile],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export const useCompanyProfile = () => {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useCompanyProfile precisa do CompanyProfileProvider");
  return ctx;
};
