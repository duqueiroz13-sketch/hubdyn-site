import { Reveal } from "@/components/motion/Reveal";

const STEPS = [
  { n: "1", title: "Diagnóstico", text: "Entendemos como sua operação funciona hoje e onde ela mais perde tempo.", bar: "bg-hd-lilac", num: "text-acc" },
  { n: "2", title: "Configuração", text: "Trazemos os dados do seu ERP e ajustamos os pacotes ao seu jeito de vender e entregar.", bar: "bg-hd-blue-light", num: "text-blu" },
  { n: "3", title: "Operação acompanhada", text: "Sua equipe começa a usar com o nosso time ao lado, até tudo rodar sozinho.", bar: "bg-hd-cyan", num: "text-acc2" },
];

// [PRAZO] continua como placeholder visível até o dono confirmar o prazo real.
const DEADLINE = "[PRAZO]";

/** (06) Implantação: três passos. */
export const RolloutSection = () => (
  <section id="implantacao" data-cut="120" className="relative -mt-30 bg-bg px-7 pt-60 pb-30 text-ink">
    <div className="mx-auto flex max-w-page flex-col gap-16">
      <Reveal className="flex max-w-wide flex-col gap-4.5">
        <span className="label text-sm text-acc2">(06) Implantação</span>
        <h2 data-split className="m-0 text-section font-extrabold tracking-title text-balance">Em operação em {DEADLINE}, sem parar a empresa.</h2>
      </Reveal>
      <div className="rollout-grid gap-10">
        {STEPS.map((step, i) => (
          <Reveal key={step.n} delay={i * 0.1} className="rollout-step flex flex-col gap-3.5">
            <span aria-hidden="true" className={`grow mb-4.5 block h-1 origin-left ${step.bar}`} />
            <span className={`text-step font-extrabold tracking-step ${step.num}`}>{step.n}</span>
            <h3 className="m-0 text-item font-extrabold tracking-marquee">{step.title}</h3>
            <p className="m-0 text-lg leading-normal text-mut">{step.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
