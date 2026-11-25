import { CloudSlot } from "@/components/cloud/CloudSlot";
import { Reveal } from "@/components/motion/Reveal";
import { ApprovalCard } from "@/components/questions/ApprovalCard";
import { AskAi } from "@/components/questions/AskAi";
import { MiniScreen } from "@/components/questions/MiniScreen";
import { OrderCheck } from "@/components/questions/OrderCheck";

/** Capítulo 2, "Três perguntas": três telas pequenas do sistema que o visitante opera. */
export const QuestionsSection = () => (
  <section id="perguntas-do-dia" className="bg-bg2 px-7 py-30 text-ink max-nav:px-4 max-nav:py-20">
    <div className="mx-auto flex max-w-page flex-col gap-14">
      <Reveal className="chapter-head">
        <div className="flex max-w-title flex-col gap-4.5">
          <span className="label text-sm">(01) O que o ERP não responde</span>
          <h2 data-split className="m-0 text-section font-extrabold tracking-title text-balance">Três perguntas que o seu ERP não responde.</h2>
          <p className="m-0 max-w-lead text-lead text-mut">Os dados já estão lá. Falta alguém cruzar. Toque em cada uma.</p>
        </div>
        <CloudSlot shape="grid" className="chapter-slot" />
      </Reveal>

      <Reveal delay={0.1} className="questions-grid gap-x-8 gap-y-12">
        <MiniScreen tag="Carteira × estoque" title="“Meu pedido sai?”" text="O estoque distribuído pela carteira, pedido a pedido. Você sabe antes de o cliente ligar.">
          <OrderCheck />
        </MiniScreen>
        <MiniScreen tag="Aprovação por alçada" title="“Por que veio a você”" text="O pedido dentro do teto aprova sozinho. O que passa do teto chega a quem decide, com o motivo pronto.">
          <ApprovalCard />
        </MiniScreen>
        <MiniScreen
          tag="Dyn IA"
          badge="Pacote à parte"
          title="Pergunte em português"
          text="A Dyn IA consulta os seus números, mostra de onde tirou e propõe o próximo passo. Quem confirma é você."
        >
          <AskAi />
        </MiniScreen>
      </Reveal>

      <span className="label text-xs text-mut">Simulação com dados fictícios</span>
    </div>
  </section>
);
