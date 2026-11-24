import { ThemeToggle } from "@/components/header/ThemeToggle";

const NAV_LINKS = [
  { href: "#modulos", label: "Módulos" },
  { href: "#diferenca", label: "Por que Hubdyn" },
  { href: "#seguranca", label: "Segurança" },
  { href: "#implantacao", label: "Implantação" },
];

// [CONFIRMAR] destino real do botão "Entrar". O protótipo aponta para o topo.
const LOGIN_HREF = "#topo";

export const SiteHeader = () => (
  <header className="sticky top-0 z-20 border-b-2 border-ink bg-bg">
    <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-7 py-4 max-nav:gap-2.5 max-nav:px-4 max-nav:py-3">
      <a href="#topo" aria-label="Hubdyn, início" className="flex shrink-0 items-center">
        {/* Assinatura oficial. Mínimo de 144 px de largura pela regra da marca. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo-light h-auto w-43 max-nav:w-36" src="/brand/hubdyn-horizontal-claro.svg" alt="Hubdyn" width={172} height={34} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo-dark h-auto w-43 max-nav:w-36" src="/brand/hubdyn-horizontal-escuro.svg" alt="Hubdyn" width={172} height={34} />
      </a>

      <nav aria-label="Principal" className="flex gap-9 text-nav font-semibold max-nav:hidden">
        {NAV_LINKS.map((link) => (
          <a key={link.href} className="ulink" href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-5 max-nav:gap-2.5">
        <ThemeToggle />
        {/* A camada "Explorar" (e o menu do celular) entra na etapa 6. */}
        <button
          type="button"
          aria-label="Explorar o site"
          className="xbtn inline-flex min-h-11.5 cursor-pointer items-center gap-2.5 border-2 border-ink bg-bg px-3.5 text-base font-bold text-ink"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/hubdyn-fluxo-cor.svg" alt="" width={20} height={21} className="block h-auto w-5" />
          <span className="max-nav:hidden">Explorar</span>
          <span className="nav:hidden">Menu</span>
        </button>
        <a className="ulink text-nav font-semibold max-nav:hidden" href={LOGIN_HREF}>
          Entrar
        </a>
        <a
          className="hard bg-ink px-5 py-3.25 text-base font-bold text-bg shadow-cyan-5 max-nav:hidden"
          href="#demo"
        >
          Agendar demonstração
        </a>
      </div>
    </div>
  </header>
);
