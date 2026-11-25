import { SITE_LINKS } from "@/lib/site-links";

const LINKS = [
  { href: "/#modulos", label: "Pacotes" },
  { href: "/seguranca", label: "Segurança" },
  { href: "/#perguntas", label: "Perguntas" },
  { href: SITE_LINKS.privacy, label: "Privacidade" },
  { href: SITE_LINKS.terms, label: "Termos" },
];

export const SiteFooter = () => (
  <footer className="border-t-2 border-ink bg-bg px-7 py-11 text-ink">
    <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-7">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-light h-auto w-39" src="/brand/hubdyn-horizontal-claro.svg" alt="Hubdyn" width={156} height={31} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-dark h-auto w-39" src="/brand/hubdyn-horizontal-escuro.svg" alt="Hubdyn" width={156} height={31} />
      <nav aria-label="Rodapé" className="flex flex-wrap gap-7 text-base font-semibold">
        {LINKS.map((link) => (
          <a key={link.label} className="ulink" href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <span className="font-mono text-sm">© 2026 Hubdyn Tech</span>
    </div>
  </footer>
);
