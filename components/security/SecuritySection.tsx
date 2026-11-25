import { Reveal } from "@/components/motion/Reveal";

/** Textos do protótipo; cada afirmação tem base na seção 5 do documento do sistema. */
const CELLS = [
  { key: "A", title: "A IA acelera, você aprova", text: "A Dyn IA propõe a ação em um cartão. Nada muda sem o clique de alguém da sua equipe." },
  { key: "B", title: "Acesso por cargo", text: "Permissão por tela e por ação. Cada pessoa vê só a sua parte: nas telas, na IA e nas planilhas baixadas." },
  { key: "C", title: "Histórico de tudo", text: "Trilha de auditoria: quem mudou o quê, quem abriu qual ficha e quem baixou qual arquivo." },
  { key: "D", title: "Dados protegidos", text: "Cada empresa tem a sua base separada. A sessão expira sem uso, e a IA não é treinada com os seus dados." },
];

/** (05) Segurança e controle. */
export const SecuritySection = () => (
  <section id="seguranca" data-cut="120" className="relative -mt-30 bg-bg2 px-7 pt-60 pb-30 text-ink">
    <div className="mx-auto flex max-w-page flex-col gap-14">
      <Reveal className="flex max-w-wide flex-col gap-4.5">
        <span className="label text-sm">(05) Segurança e controle</span>
        <h2 data-split className="m-0 text-section font-extrabold tracking-title text-balance">IA presente, com segurança. A decisão é sempre sua.</h2>
      </Reveal>
      <Reveal delay={0.1} className="security-grid gap-0.5 border-2 border-ink bg-ink">
        {CELLS.map((cell) => (
          <div key={cell.key} className="cell flex min-h-60 flex-col gap-4 bg-bg px-7.5 py-9">
            <span className="font-mono text-meta">{cell.key}</span>
            <h3 className="m-0 text-item font-extrabold tracking-marquee">{cell.title}</h3>
            <p className="m-0 text-nav leading-relaxed">{cell.text}</p>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);
