"use client";

import { profileSummary, useCompanyProfile } from "@/components/company/CompanyProfile";
import { useDemoForm } from "@/components/demo/useDemoForm";
import { Reveal } from "@/components/motion/Reveal";
import { PRIVACY_PLACEHOLDER, PRIVACY_READY, SITE_LINKS } from "@/lib/site-links";

const FIELDS = [
  { name: "nome", label: "Nome", type: "text", autoComplete: "name" },
  { name: "empresa", label: "Empresa", type: "text", autoComplete: "organization" },
  { name: "whatsapp", label: "WhatsApp", type: "tel", autoComplete: "tel" },
] as const;

const INVALID_HINT = { nome: "Informe o seu nome.", empresa: "Informe a empresa.", whatsapp: "Informe um WhatsApp com DDD.", perfil: "" };

const Sent = () => (
  <div className="pop flex flex-col gap-4 py-12" role="status">
    <span className="label text-sm text-hd-ok">Recebido</span>
    <h3 className="m-0 text-sent font-extrabold tracking-marquee">Falamos com você em breve.</h3>
    <p className="m-0 text-lg leading-normal text-hd-muted">Nosso time entra em contato pelo WhatsApp para combinar o melhor horário.</p>
  </div>
);

/** (07) Demonstração: o perfil montado no topo segue junto no campo `perfil`. */
export const DemoSection = () => {
  const { profile } = useCompanyProfile();
  const perfil = profile.configured ? profileSummary(profile) : null;
  const { status, invalid, submit } = useDemoForm(perfil);

  return (
    <section id="demo" data-cut="120" className="grain relative -mt-30 bg-hd-blue px-7 pt-60 pb-30 text-hd-white">
      <div className="demo-grid mx-auto max-w-page items-center gap-16">
        <Reveal className="flex flex-col gap-6">
          <h2 data-split className="m-0 text-demo font-extrabold tracking-demo text-balance">Veja rodando com a sua realidade.</h2>
          <p className="m-0 max-w-demo text-demo-lead">
            Em 30 minutos mostramos o sistema funcionando em um cenário parecido com o seu, do pedido à entrega.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="border-2 border-hd-ink bg-hd-white p-9 text-hd-ink shadow-ink-12">
          {status === "sent" ? (
            <Sent />
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4.5">
              {perfil && (
                <div className="flex flex-col gap-1 border-2 border-hd-ink bg-hd-soft px-3.5 py-3">
                  <span className="label text-xs text-hd-purple">Sua empresa, como você montou</span>
                  <span className="text-nav font-bold">{perfil}</span>
                </div>
              )}
              {FIELDS.map((f) => (
                <label key={f.name} className="flex flex-col gap-2 text-base font-bold">
                  {f.label}
                  <input
                    name={f.name}
                    type={f.type}
                    required
                    autoComplete={f.autoComplete}
                    aria-invalid={invalid === f.name || undefined}
                    aria-describedby={invalid === f.name ? `${f.name}-erro` : undefined}
                    className="field h-13.5 border-2 border-hd-ink bg-hd-white px-3.5 text-lg font-medium text-hd-ink"
                  />
                  {invalid === f.name && (
                    <span id={`${f.name}-erro`} className="text-meta font-semibold text-hd-error">
                      {INVALID_HINT[f.name]}
                    </span>
                  )}
                </label>
              ))}
              {/* Campo-isca para robôs: fora da tela e fora da navegação por teclado. */}
              <input name="site" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honeypot" />
              <button
                type="submit"
                disabled={status === "sending"}
                className="hard mt-1.5 h-15.5 cursor-pointer border-2 border-hd-ink bg-hd-ink text-xl font-extrabold text-hd-white shadow-cyan-6 disabled:cursor-wait disabled:opacity-70"
              >
                Agendar demonstração <span className="arr" aria-hidden="true">→</span>
              </button>
              {status === "error" && (
                <p role="alert" className="m-0 text-meta font-semibold text-hd-error">
                  Não foi possível enviar agora. Tente de novo em instantes.
                </p>
              )}
              <span className="text-meta text-hd-muted">
                Seus dados são usados só para este contato.{" "}
                {PRIVACY_READY ? (
                  <a className="underline" href={SITE_LINKS.privacy}>
                    Política de privacidade
                  </a>
                ) : (
                  PRIVACY_PLACEHOLDER
                )}
              </span>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
};
