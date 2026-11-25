import { CloudSlot } from "@/components/cloud/CloudSlot";
import { HeroTitle } from "@/components/hero/HeroTitle";
import { BrainGuide } from "@/components/hero/BrainGuide";

/**
 * Capítulo 1, "A empresa viva": título, uma frase e os botões à esquerda; à
 * direita, o cérebro (a nuvem) com o guia dos sete setores por cima. No
 * celular vêm em ordem: título, cérebro, guia e texto.
 */
export const Hero = () => (
  <section id="topo" className="box-border px-7 pt-11 pb-24 max-nav:px-4 max-nav:pb-16">
    <div className="hero-grid mx-auto max-w-hero">
      <div className="hero-head flex min-w-0 flex-col gap-7 pt-3">
        <div className="label flex items-center gap-3 text-sm text-ink">
          <span className="blink inline-block size-3 flex-none bg-hd-purple" aria-hidden="true" />
          <span>Plataforma de gestão · além do ERP · para todo tipo de empresa</span>
        </div>
        <HeroTitle />
      </div>

      <div className="hero-stage relative min-w-0">
        <CloudSlot shape="brain" className="absolute inset-0" />
      </div>
      <BrainGuide />

      <div className="hero-body flex min-w-0 flex-col gap-7">
        <p className="m-0 max-w-copy text-hero-lede font-extrabold tracking-card text-balance">O seu ERP registra. A Hubdyn mostra o que fazer.</p>
        <p className="m-0 max-w-copy text-lede font-medium text-pretty text-mut">
          Venda, pedidos, estoque, equipe de campo e pós-venda no mesmo lugar, com os dados que o seu ERP já tem.
        </p>
        <div className="flex flex-wrap items-center gap-4.5">
          <a className="hard bg-hd-purple px-6.5 py-4.5 text-cta font-bold text-hd-white shadow-hard-6" href="#demo">
            Agendar demonstração <span className="arr" aria-hidden="true">→</span>
          </a>
          <a className="hard border-2 border-ink bg-bg px-6 py-4 text-cta font-bold text-ink shadow-hard-6" href="#perguntas-do-dia">
            Ver funcionando <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);
