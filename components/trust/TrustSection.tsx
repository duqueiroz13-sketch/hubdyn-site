import { CloudSlot } from "@/components/cloud/CloudSlot";
import { FAQ } from "@/components/faq/data";
import { Reveal } from "@/components/motion/Reveal";

/** Textos do protótipo; cada afirmação tem base na seção 5 do documento do sistema. */
const SECURITY = [
  { key: "A", title: "A IA acelera, você aprova", text: "A Dyn IA propõe a ação em um cartão. Nada muda sem o clique de alguém da sua equipe." },
  { key: "B", title: "Acesso por cargo", text: "Permissão por tela e por ação. Cada pessoa vê só a sua parte: nas telas, na IA e nas planilhas baixadas." },
  { key: "C", title: "Histórico de tudo", text: "Trilha de auditoria: quem mudou o quê, quem abriu qual ficha e quem baixou qual arquivo." },
  { key: "D", title: "Dados protegidos", text: "Cada empresa tem a sua base separada. A sessão expira sem uso, e a IA não é treinada com os seus dados." },
];

const STEPS = [
  { n: "1", title: "Diagnóstico", text: "Entendemos como sua operação funciona hoje e onde ela mais perde tempo.", num: "text-acc" },
  { n: "2", title: "Configuração", text: "Trazemos os dados do seu ERP e ajustamos os pacotes ao seu jeito de vender e entregar.", num: "text-blu" },
  { n: "3", title: "Operação acompanhada", text: "Sua equipe começa a usar com o nosso time ao lado, até tudo rodar sozinho.", num: "text-acc2" },
];

const NOT_DONE = [
  { title: "Não substitui o seu ERP.", text: "A nota fiscal continua sendo emitida nele." },
  { title: "Não lê o ERP em tempo real.", text: "Os dados entram por arquivo, de forma guiada e conferida." },
  { title: "Não age sozinha.", text: "A Dyn IA propõe; nada muda sem o clique de alguém." },
];

// [PRAZO] continua como placeholder visível até o dono confirmar o prazo real.
const DEADLINE = "[PRAZO]";

const BOX = "flex min-w-0 flex-col gap-4 border-2 border-ink bg-bg p-7 max-nav:p-5";

/**
 * Capítulo 5, "Confiança": segurança, implantação, o que a Hubdyn não faz e
 * as perguntas, numa grade só. A ordem do HTML é a ordem de leitura.
 */
export const TrustSection = () => (
  <section id="confianca" className="bg-bg2 px-7 py-30 text-ink max-nav:px-4 max-nav:py-20">
    <div className="mx-auto flex max-w-page flex-col gap-14">
      <Reveal className="chapter-head">
        <div className="flex max-w-wide flex-col gap-4.5">
          <span className="label text-sm">(04) Controle</span>
          <h2 data-split className="m-0 text-section font-extrabold tracking-title text-balance">A decisão é sempre sua.</h2>
        </div>
        <CloudSlot shape="rest" className="chapter-slot" />
      </Reveal>

      <Reveal delay={0.1} className="trust-grid gap-5">
        <div className="trust-cells gap-5">
          {SECURITY.map((cell) => (
            <div key={cell.key} className={`${BOX} trust-cell`}>
              <span className="font-mono text-meta">{cell.key}</span>
              <h3 className="m-0 text-item font-extrabold tracking-marquee">{cell.title}</h3>
              <p className="m-0 text-nav leading-relaxed text-mut">{cell.text}</p>
            </div>
          ))}
        </div>
        <a className="trust-more ulink text-nav font-bold" href="/seguranca">
          Tudo sobre segurança e controle <span aria-hidden="true">→</span>
        </a>

        <div id="implantacao" className={`${BOX} trust-rollout scroll-mt-28 gap-7`}>
          <div className="flex flex-col gap-3">
            <span className="label text-sm text-acc2">Implantação</span>
            <h3 className="m-0 text-card font-extrabold tracking-card text-balance">Em operação em {DEADLINE}, sem parar a empresa.</h3>
          </div>
          <ol className="rollout-steps m-0 list-none gap-6 p-0">
            {STEPS.map((step) => (
              <li key={step.n} className="flex flex-col gap-2">
                <span className={`text-step-sm font-extrabold tracking-step ${step.num}`} aria-hidden="true">
                  {step.n}
                </span>
                <h4 className="m-0 text-lg font-extrabold">{step.title}</h4>
                <p className="m-0 text-base leading-normal text-mut">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className={`${BOX} trust-not`}>
          <span className="label text-sm text-acc">O que a Hubdyn não faz</span>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {NOT_DONE.map((item) => (
              <li key={item.title} className="flex flex-col gap-1 border-t-2 border-line2 pt-4">
                <strong className="text-lg font-extrabold">{item.title}</strong>
                <span className="text-base leading-normal text-mut">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="flex flex-wrap gap-12">
        <h3 id="perguntas-titulo" className="faq-title m-0 text-faq font-extrabold tracking-card">
          Perguntas diretas.
        </h3>
        <div id="perguntas" aria-labelledby="perguntas-titulo" role="group" className="faq-list flex min-w-0 scroll-mt-28 flex-col border-t-2 border-ink">
          {FAQ.map((item) => (
            <details key={item.q} className="border-b-2 border-ink">
              <summary className="flex min-h-18 items-center justify-between gap-4 text-question font-bold">
                <span>{item.q}</span>
                <svg className="chev flex-none" aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <p className="m-0 max-w-answer pb-7 text-body leading-normal text-mut">{item.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
