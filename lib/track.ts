export const CONSENT_KEY = "hubdyn-consentimento";

/** Eventos medidos. Nenhum leva dado pessoal: só o nome do evento e, no máximo, um rótulo fixo. */
export type TrackEvent = "cta_demonstracao" | "montador_usado" | "dia_iniciado" | "decisao_aprovada" | "formulario_iniciado" | "formulario_enviado";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

const hasConsent = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) === "aceito";
  } catch {
    return false;
  }
};

/**
 * Registra um evento para a ferramenta de medição, pela convenção `dataLayer`.
 * Sem o "Aceitar" do banner de consentimento não faz nada (LGPD).
 */
export const track = (event: TrackEvent, label?: string) => {
  if (typeof window === "undefined" || !hasConsent()) return;
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push({ event, ...(label ? { label } : {}) });
};
