"use client";

import { useEffect, useState } from "react";
import { PRIVACY_PLACEHOLDER, PRIVACY_READY, SITE_LINKS } from "@/lib/site-links";

const CONSENT_KEY = "hubdyn-consentimento";
type Choice = "aceito" | "recusado";

/**
 * Ferramenta de medição (opcional). [CONFIRMAR ferramenta] Enquanto
 * NEXT_PUBLIC_MEASUREMENT_SCRIPT não existir, o site não mede nada e o banner
 * não aparece. Quando existir, nada é carregado antes do "Aceitar" (LGPD).
 */
const MEASUREMENT_SRC = process.env.NEXT_PUBLIC_MEASUREMENT_SCRIPT;

const readChoice = (): Choice | null => {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "aceito" || v === "recusado" ? v : null;
  } catch {
    return null;
  }
};

const loadMeasurement = () => {
  if (!MEASUREMENT_SRC || document.querySelector("script[data-measurement]")) return;
  const s = document.createElement("script");
  s.src = MEASUREMENT_SRC;
  s.async = true;
  s.dataset.measurement = "true";
  document.head.appendChild(s);
};

export const ConsentBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!MEASUREMENT_SRC) return;
    const choice = readChoice();
    if (choice === "aceito") loadMeasurement();
    // Lido depois da hidratação: o servidor não sabe a escolha guardada no navegador.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else if (choice === null) setVisible(true);
  }, []);

  const decide = (choice: Choice) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Sem armazenamento: vale só para esta visita.
    }
    if (choice === "aceito") loadMeasurement();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Consentimento de medição"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 border-2 border-ink bg-bg p-5 text-ink shadow-hard-6"
    >
      <p className="m-0 max-w-lead text-base">
        Usamos medição de visitas só com a sua permissão.{" "}
        {PRIVACY_READY ? (
          <a className="underline" href={SITE_LINKS.privacy}>
            Política de privacidade
          </a>
        ) : (
          PRIVACY_PLACEHOLDER
        )}
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={() => decide("recusado")} className="hard min-h-11 cursor-pointer border-2 border-ink bg-bg px-4 text-base font-bold text-ink shadow-hard-3">
          Recusar
        </button>
        <button type="button" onClick={() => decide("aceito")} className="hard min-h-11 cursor-pointer border-2 border-ink bg-ink px-4 text-base font-bold text-bg shadow-hard-3">
          Aceitar
        </button>
      </div>
    </div>
  );
};
