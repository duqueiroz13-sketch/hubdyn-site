"use client";

import { profileSummary, useCompanyProfile } from "@/components/company/CompanyProfile";

/** Barra fixa com o perfil montado. Só aparece depois que a pessoa usa o montador. */
export const ProfileBar = () => {
  const { profile } = useCompanyProfile();
  if (!profile.configured) return null;

  return (
    <aside aria-label="Sua empresa" className="pop fixed bottom-4 left-4 z-25 flex max-w-profile flex-wrap items-center gap-x-3 gap-y-1 border-2 border-hd-ink bg-hd-white px-3.5 py-2.5 text-hd-ink shadow-ink-4">
      <span className="label text-xs text-hd-purple">Sua empresa</span>
      <span className="text-meta font-bold">{profileSummary(profile)}</span>
      <a className="text-meta font-bold underline" href="#monte">
        Editar
      </a>
    </aside>
  );
};
