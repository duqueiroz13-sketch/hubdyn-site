import { MODULES } from "@/components/modules/data";

/**
 * Conteúdo das páginas internas. Tudo sai de
 * referencia/HUBDYN_o_que_o_sistema_faz.md, só do que está marcado "(no ar)",
 * com os termos gerais (produto, loja, cliente, equipe de campo).
 */
export type FeatureGroup = { title: string; items: string[] };

export type PackagePage = {
  slug: string;
  /** Índice do pacote em MODULES (nome e promessa vêm de lá). */
  mod: number;
  groups: FeatureGroup[];
  who: string;
  note?: string;
};

export const PACKAGE_PAGES: PackagePage[] = [
  {
    slug: "comercial",
    mod: 0,
    groups: [
      {
        title: "Vendas",
        items: [
          "Indicadores do período com o ano anterior ao lado, e a explicação de por que o resultado está assim.",
          "Análise por região, canal, categoria, produto, cliente e vendedor, com o detalhe de cada linha.",
          "Comparar dois períodos: por que mudou e quem fez a diferença.",
          "Modo TV para a sala comercial, atualizando sozinho.",
        ],
      },
      {
        title: "Pedidos e aprovação",
        items: [
          "Pedido com o preço puxado da tabela ativa.",
          "O botão diz o destino antes de enviar: aprova sozinho ou vai a quem decide.",
          "Aprovação por alçada com níveis, prazo e “Por que veio a você”.",
          "Proposta por link: o cliente confirma sem login.",
        ],
      },
      {
        title: "Carteira e clientes",
        items: [
          "“Meu pedido sai?”: o estoque distribuído pela carteira, na ordem da previsão de entrega.",
          "Clientes sem compra aparecem no mapa, com a rota do dia para reativar.",
          "Ficha do cliente com a vida dele em linha do tempo.",
        ],
      },
      {
        title: "Metas e bonificações",
        items: [
          "Caminho do mês contra a meta e “Quem precisa de ajuda”, com o motivo provável.",
          "Central de bonificações: quanto se bonifica, para quem e se compensou.",
          "Previsão de faturamento por sazonalidade e tendência.",
        ],
      },
    ],
    who: "Diretoria, gestores comerciais, analistas e vendedores, cada um no seu recorte.",
  },
  {
    slug: "trade-field",
    mod: 1,
    groups: [
      {
        title: "A visita no celular",
        items: [
          "Visita guiada em seis passos, com GPS e foto carimbada.",
          "Funciona com sinal fraco e envia quando o sinal volta.",
          "A contagem da visita vira pedido sugerido para o vendedor.",
        ],
      },
      {
        title: "Gestão do campo",
        items: [
          "O dia da equipe em linha do tempo, sem ranking.",
          "A supervisão confere cada visita, com o motivo de olhar.",
          "Planejar a semana com “Sugerir a semana” e a rota do dia no mapa.",
        ],
      },
      {
        title: "Execução nas lojas",
        items: [
          "O combinado com a rede conferido loja a loja, com fotos.",
          "A rede recebe a pauta por PDF ou por link, sem ver verba nem custo.",
          "Preço praticado na loja contra a tabela e a concorrência.",
          "Estoque dos clientes com cobertura em dias: repor, cobrar a rede ou escoar.",
        ],
      },
    ],
    who: "Equipe de campo, supervisão, trade marketing e comercial.",
  },
  {
    slug: "estoque-e-logistica",
    mod: 2,
    groups: [
      {
        title: "Estoque",
        items: [
          "Onde está o estoque em todos os locais, com dias de cobertura e a data em que cada produto zera.",
          "Decisões por produto: produzir, segurar ou quarentena.",
          "Vencimentos em 30, 60 e 90 dias, com o valor em risco.",
          "A posição entra pelo arquivo do ERP, com prévia e avisos antes de gravar.",
        ],
      },
      {
        title: "Entrega",
        items: [
          "Os pedidos faturados do dia viram a rota do dia seguinte.",
          "Ordem sugerida pela janela do cliente e pela proximidade, com km e tempo pelas ruas.",
          "Baixa de cada entrega e fila do que não foi entregue.",
        ],
      },
      {
        title: "Frete",
        items: ["Quanto o frete pesa na venda, por transportadora, contra o normal dela.", "Fila “O que olhar” e a ficha de cada conhecimento de transporte."],
      },
    ],
    who: "Estoque, logística e planejamento.",
  },
  {
    slug: "pos-venda-e-qualidade",
    mod: 3,
    groups: [
      {
        title: "Portal do cliente",
        items: [
          "O cliente abre a devolução pela nota fiscal e o CNPJ, sem login.",
          "Envia fotos e vídeo como prova e acompanha tudo por link.",
          "A política de devolução aparece no portal, antes do envio.",
        ],
      },
      {
        title: "Filas por área",
        items: [
          "Cada área tem a fila do que é dela, com prazo.",
          "Régua de etapas em cada chamado, com histórico e conversa.",
          "Análise dos chamados: causas, tempo de cada área e reincidência.",
        ],
      },
      {
        title: "Qualidade e lotes",
        items: [
          "Ficha do lote: fabricação, validade e quem recebeu, para recall.",
          "Reclamações por produto e por mês de fabricação.",
          "Aviso à Qualidade quando outro cliente reclama do mesmo lote.",
        ],
      },
    ],
    who: "Pós-venda, qualidade, fiscal, logística e comercial.",
  },
  {
    slug: "financeiro",
    mod: 4,
    groups: [
      { title: "Resultado", items: ["DRE gerencial até a receita líquida, mês a mês.", "Dependência dos maiores clientes."] },
      {
        title: "Recebimentos",
        items: ["Previsão do que entra a partir dos pedidos aprovados, pelo prazo e pelas parcelas.", "A tela avisa que é projeção, não saldo."],
      },
    ],
    who: "Financeiro e diretoria.",
  },
  {
    slug: "fiscal",
    mod: 5,
    groups: [
      {
        title: "Carga tributária",
        items: ["O imposto que some no preço, por dentro e por fora.", "Carga por estado e por produto.", "Radar de inconsistências."],
      },
      { title: "Cadastros", items: ["Dados fiscais de clientes e produtos em ordem.", "Validação da nota de devolução nos chamados."] },
    ],
    who: "Fiscal e contabilidade.",
    note: "A nota fiscal continua sendo emitida no seu ERP.",
  },
  {
    slug: "dyn-ia",
    mod: 6,
    groups: [
      {
        title: "Perguntas",
        items: [
          "Pergunte em português do dia a dia; a resposta vem com texto, gráficos e tabelas.",
          "Ela consulta os números da sua empresa e diz de onde tirou cada um.",
          "Cada pessoa só recebe o que já pode ver nas telas.",
        ],
      },
      {
        title: "Ações com confirmação",
        items: ["Marcar reunião, passar tarefa, propor metas e montar rascunho de pedido.", "A IA propõe um cartão. Nada muda sem o clique de alguém."],
      },
      {
        title: "Relatórios",
        items: ["Relatórios agendados por e-mail ou Telegram, no recorte de cada pessoa.", "Monte um relatório juntando respostas, com PDF e Excel."],
      },
      {
        title: "Controle",
        items: [
          "Cota por pessoa e teto da empresa, com aviso antes de acabar.",
          "Pelas condições do fornecedor de IA, o conteúdo enviado não é usado para treinar modelos.",
        ],
      },
    ],
    who: "Todos, cada um no seu recorte.",
    note: "A Dyn IA é um pacote à parte. O sistema funciona inteiro sem ela.",
  },
];

export const packageHref = (mod: number) => `/pacotes/${PACKAGE_PAGES[mod].slug}`;

export const packageBySlug = (slug: string) => PACKAGE_PAGES.find((p) => p.slug === slug);

export const packageName = (page: PackagePage) => MODULES[page.mod].name;

/** Página de segurança (seção 5 do documento do sistema). Não afirma certificação. */
export const SECURITY_GROUPS: FeatureGroup[] = [
  {
    title: "Seus dados",
    items: ["Cada empresa tem o seu endereço, o seu login e a sua base de dados.", "A sessão expira depois de 4 horas sem uso, com aviso na tela."],
  },
  {
    title: "Acesso",
    items: [
      "Permissão por tela e por ação: ver é uma coisa, exportar é outra.",
      "Cargos sem limite. Antes de aplicar um cargo, o sistema mostra o que a pessoa ganha e perde.",
      "O vendedor vê só os clientes dele; o gestor, a gestão dele. Vale nas telas, na IA e nas planilhas baixadas.",
      "Revisão de acessos a cada 90 dias.",
    ],
  },
  {
    title: "Trilha",
    items: [
      "Quem mudou o quê, quem abriu a ficha de um cliente e quem baixou qual arquivo.",
      "Cada pedido guarda quem enviou, quem decidiu, quando e por quê.",
    ],
  },
  {
    title: "Dados pessoais",
    items: ["CPF, telefone e e-mail saem mascarados no arquivo para quem não tem a permissão.", "O cliente pessoa física fica fora da IA."],
  },
  {
    title: "Dyn IA",
    items: ["A IA propõe; quem confirma é a pessoa.", "Leitura de documento e de foto só por clique."],
  },
];
