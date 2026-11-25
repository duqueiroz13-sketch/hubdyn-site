import type { ReactNode } from "react";

type Props = { tag: string; title: string; text: string; badge?: string; children: ReactNode };

/** Moldura de uma tela pequena do sistema: barra com o nome e o conteúdo operável. */
export const MiniScreen = ({ tag, title, text, badge, children }: Props) => (
  <article className="flex min-w-0 flex-col gap-5">
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="label text-xs text-acc2">{tag}</span>
        {badge && <span className="label border-2 border-ink px-2 py-0.5 text-xs">{badge}</span>}
      </div>
      <h3 className="m-0 text-item font-extrabold tracking-marquee">{title}</h3>
      <p className="m-0 text-nav leading-snug text-mut">{text}</p>
    </div>
    <div className="flex min-w-0 flex-auto flex-col border-2 border-ink bg-bg shadow-hard-6">{children}</div>
  </article>
);
