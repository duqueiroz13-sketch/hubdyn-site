/** Os seis capítulos da home (menu do celular e indicador lateral). */
export const NAV_SECTIONS = [
  { id: "topo", name: "Início", desc: "A empresa viva" },
  { id: "perguntas-do-dia", name: "Como funciona", desc: "Três perguntas que o ERP não responde" },
  { id: "dia", name: "Um dia", desc: "A rotina em um minuto" },
  { id: "modulos", name: "Pacotes", desc: "Os sete pacotes e a sua empresa" },
  { id: "confianca", name: "Controle", desc: "Segurança, implantação e perguntas" },
  { id: "demo", name: "Demonstração", desc: "Fale com a gente" },
];

export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  // Espera a camada fechar e a rolagem da página voltar.
  setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
};
