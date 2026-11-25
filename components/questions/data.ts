/**
 * Capítulo 2, "Três perguntas". Tudo aqui é simulação com dados fictícios,
 * e a seção diz isso na tela. As funções vêm de
 * referencia/HUBDYN_o_que_o_sistema_faz.md (2.3 Pedidos e 4 Dyn IA).
 */

export type Order = { id: string; client: string; due: string; ships: boolean; why: string };

export const ORDERS: Order[] = [
  { id: "1042", client: "Mercado Aurora", due: "entrega em 2 dias", ships: true, why: "Há estoque para o pedido inteiro no centro de distribuição." },
  { id: "1043", client: "Rede Horizonte", due: "entrega em 3 dias", ships: false, why: "Falta o produto B. Mover de outro centro de distribuição resolve." },
  { id: "1044", client: "Loja Central", due: "entrega em 3 dias", ships: true, why: "Há estoque para o pedido inteiro no centro de distribuição." },
  { id: "1045", client: "Atacado Litoral", due: "entrega em 5 dias", ships: false, why: "O estoque do produto B foi para pedidos com entrega anterior." },
  { id: "1046", client: "Distribuidora Vale", due: "entrega em 6 dias", ships: true, why: "A produção prevista chega antes da data de entrega." },
];

export const APPROVAL = {
  order: "Pedido 1047 · Mercado Aurora",
  reason: "O produto A está 9% abaixo da tabela. O teto deste canal é 5%.",
  items: [
    { name: "Produto A", qty: "40 caixas", price: "9% abaixo da tabela", flag: true },
    { name: "Produto C", qty: "12 caixas", price: "na tabela", flag: false },
    { name: "Produto D", qty: "8 caixas", price: "na tabela", flag: false },
  ],
  sender: "Enviado pelo vendedor há 12 minutos",
};

/** Tempo que o "Desfazer" fica disponível depois de aprovar. */
export const UNDO_MS = 6000;

export type AiAnswer = {
  q: string;
  a: string;
  bars: { label: string; value: number; mark?: boolean }[];
  source: string;
  action: string;
  done: string;
};

export const AI_ANSWERS: AiAnswer[] = [
  {
    q: "Por que a venda caiu no Sul?",
    a: "A venda no Sul caiu 12% contra o mês anterior. Dois clientes grandes concentram quase toda a queda.",
    bars: [
      { label: "Ago", value: 0.82 },
      { label: "Set", value: 0.9 },
      { label: "Out", value: 0.94 },
      { label: "Nov", value: 0.78, mark: true },
    ],
    source: "Faturamento do ERP, últimos 12 meses, no seu recorte.",
    action: "Marcar reunião com a gestão Sul na quinta?",
    done: "Reunião marcada na agenda.",
  },
  {
    q: "Quem precisa de ajuda para bater a meta?",
    a: "Três vendedores estão com a projeção abaixo da meta do mês. O vendedor C é o mais distante.",
    bars: [
      { label: "Vend. A", value: 0.88 },
      { label: "Vend. B", value: 0.81 },
      { label: "Vend. C", value: 0.62, mark: true },
      { label: "Meta", value: 1 },
    ],
    source: "Metas e faturamento do mês, pelos dias úteis que faltam.",
    action: "Passar uma tarefa de acompanhamento ao gestor?",
    done: "Tarefa enviada ao gestor.",
  },
  {
    q: "Qual produto zera primeiro?",
    a: "No ritmo atual, o produto B zera em 6 dias. Os outros têm cobertura para mais de duas semanas.",
    bars: [
      { label: "Prod. A", value: 0.9 },
      { label: "Prod. B", value: 0.28, mark: true },
      { label: "Prod. C", value: 0.74 },
      { label: "Prod. D", value: 0.66 },
    ],
    source: "Posição de estoque do ERP e saída dos últimos 30 dias.",
    action: "Montar um rascunho de pedido de reposição?",
    done: "Rascunho montado. O pedido só segue depois que alguém conferir.",
  },
  {
    q: "Quanto entra na semana que vem?",
    a: "Pelos pedidos já aprovados, a previsão de recebimentos da semana que vem é de R$ 184 mil.",
    bars: [
      { label: "Seg", value: 0.42 },
      { label: "Ter", value: 0.7 },
      { label: "Qua", value: 0.55 },
      { label: "Qui", value: 0.96, mark: true },
      { label: "Sex", value: 0.6 },
    ],
    source: "Pedidos aprovados e o prazo de pagamento de cada um.",
    action: "Receber este relatório toda segunda, às 8h?",
    done: "Relatório agendado para toda segunda, às 8h.",
  },
];
