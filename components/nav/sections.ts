/** Seções navegáveis (Explorar, indicador lateral). Textos do protótipo. */
export const NAV_SECTIONS = [
  { id: "topo", name: "Início", desc: "O começo de tudo" },
  { id: "dia", name: "Um dia", desc: "A rotina em um minuto" },
  { id: "diferenca", name: "Por que Hubdyn", desc: "O antes e o depois" },
  { id: "modulos", name: "Módulos", desc: "Os sete pacotes" },
  { id: "seguranca", name: "Segurança", desc: "IA com controle" },
  { id: "implantacao", name: "Implantação", desc: "Três passos" },
  { id: "demo", name: "Demonstração", desc: "Fale com a gente" },
];

/** Rótulos do indicador lateral. */
export const SPY_LABELS: Record<string, string> = {
  topo: "Início",
  dia: "Um dia na sua empresa",
  diferenca: "Por que Hubdyn",
  modulos: "Módulos",
  seguranca: "Segurança",
  implantacao: "Implantação",
  demo: "Agendar demonstração",
};

export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  // Espera a camada fechar e a rolagem da página voltar.
  setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
};
