import { FAQ } from "@/components/faq/data";
import { Reveal } from "@/components/motion/Reveal";

/** Perguntas frequentes com <details> nativo: abre por teclado e sem JS. */
export const FaqSection = () => (
  <section id="perguntas" aria-labelledby="perguntas-titulo" className="bg-bg2 px-7 py-30 text-ink">
    <Reveal className="mx-auto flex max-w-page flex-wrap gap-12">
      <h2 id="perguntas-titulo" className="faq-title m-0 text-faq font-extrabold tracking-card">
        Perguntas diretas.
      </h2>
      <div className="faq-list flex min-w-0 flex-col border-t-2 border-ink">
        {FAQ.map((item) => (
          <details key={item.q} className="border-b-2 border-ink">
            <summary className="flex min-h-21 items-center justify-between gap-4 text-question font-bold">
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
  </section>
);
