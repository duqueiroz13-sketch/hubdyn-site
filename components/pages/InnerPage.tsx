import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { SiteHeader } from "@/components/header/SiteHeader";
import type { FeatureGroup } from "@/components/pages/data";

type Props = {
  label: string;
  title: string;
  lede: string;
  groups: FeatureGroup[];
  /** Blocos extras entre a lista de funções e a chamada final. */
  children?: ReactNode;
};

/** Moldura das páginas internas: cabeçalho, título, grupos de funções e chamada para a demonstração. */
export const InnerPage = ({ label, title, lede, groups, children }: Props) => (
  <>
    <SiteHeader />
    <main>
      <section className="px-7 pt-16 pb-20 text-ink max-nav:px-4 max-nav:pt-10">
        <div className="mx-auto flex max-w-page flex-col gap-6">
          <span className="label text-sm text-acc2">{label}</span>
          <h1 className="m-0 text-section font-extrabold tracking-title text-balance">{title}</h1>
          <p className="m-0 max-w-wide text-hero-lede font-extrabold tracking-card text-balance">{lede}</p>
        </div>
      </section>

      <section className="bg-bg2 px-7 py-20 text-ink max-nav:px-4">
        <div className="mx-auto flex max-w-page flex-col gap-10">
          <div className="questions-grid gap-5">
            {groups.map((group) => (
              <div key={group.title} className="flex min-w-0 flex-col gap-4 border-2 border-ink bg-bg p-7 max-nav:p-5">
                <h2 className="m-0 text-item font-extrabold tracking-marquee">{group.title}</h2>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-3.5 text-nav leading-snug">
                      <span aria-hidden="true" className="inline-block size-2.5 flex-none bg-hd-purple" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {children}
        </div>
      </section>

      <section className="bg-hd-blue px-7 py-20 text-hd-white max-nav:px-4">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-8">
          <div className="flex max-w-title flex-col gap-4">
            <h2 className="m-0 text-card font-extrabold tracking-card text-balance">Veja rodando com a sua realidade.</h2>
            <p className="m-0 text-lead">Em 30 minutos mostramos o sistema funcionando em um cenário parecido com o seu, do pedido à entrega.</p>
          </div>
          <Link className="hard border-2 border-hd-ink bg-hd-ink px-6.5 py-4.5 text-cta font-bold text-hd-white shadow-cyan-6" href="/#demo">
            Agendar demonstração <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>
);
