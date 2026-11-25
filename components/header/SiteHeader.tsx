import Link from "next/link";
import { ThemeToggle } from "@/components/header/ThemeToggle";
import { MobileMenu } from "@/components/nav/MobileMenu";
import { SITE_LINKS } from "@/lib/site-links";

const NAV_LINKS = [
  { href: "/#perguntas-do-dia", label: "Como funciona" },
  { href: "/#dia", label: "Um dia" },
  { href: "/#modulos", label: "Pacotes" },
  { href: "/#confianca", label: "Controle" },
];


export const SiteHeader = () => (
  <header className="sticky top-0 z-20 border-b-2 border-ink bg-bg">
    <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-7 py-4 max-nav:gap-2.5 max-nav:px-4 max-nav:py-3">
      <Link href="/#topo" aria-label="Hubdyn, início" className="flex shrink-0 items-center">
        {/* Assinatura oficial. Mínimo de 144 px de largura pela regra da marca. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo-light h-auto w-43 max-nav:w-36" src="/brand/hubdyn-horizontal-claro.svg" alt="Hubdyn" width={172} height={34} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo-dark h-auto w-43 max-nav:w-36" src="/brand/hubdyn-horizontal-escuro.svg" alt="Hubdyn" width={172} height={34} />
      </Link>

      <nav aria-label="Principal" className="flex gap-9 text-nav font-semibold max-nav:hidden">
        {NAV_LINKS.map((link) => (
          <a key={link.href} className="ulink" href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-5 max-nav:gap-2.5">
        <ThemeToggle />
        <MobileMenu />
        <a className="ulink text-nav font-semibold max-nav:hidden" href={SITE_LINKS.login}>
          Entrar
        </a>
        <Link
          className="hard bg-ink px-5 py-3.25 text-base font-bold text-bg shadow-cyan-5 max-nav:hidden"
          href="/#demo"
        >
          Agendar demonstração
        </Link>
      </div>
    </div>
  </header>
);
