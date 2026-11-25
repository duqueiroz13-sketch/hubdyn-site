/**
 * Os sete pacotes reais (referencia/HUBDYN_o_que_o_sistema_faz.md, seção 2.18).
 * Textos copiados do protótipo.
 */
export type Module = { name: string; promise: string; bullets: string[] };

export const MODULES: Module[] = [
  { name: "Comercial", promise: "Quanto vendemos, por quê, e quem precisa de ajuda para bater a meta.", bullets: ["Análise de vendas por qualquer recorte, em segundos", "Pedidos com preço da tabela e aprovação por alçada", "Carteira cruzada com o estoque: \"Meu pedido sai?\""] },
  { name: "Trade Field", promise: "A equipe de campo e a loja dentro do mesmo sistema do escritório.", bullets: ["Visita em seis passos no celular, com GPS e foto carimbada", "Funciona com sinal fraco e envia quando o sinal volta", "O combinado com a rede conferido loja a loja"] },
  { name: "Estoque e Logística", promise: "Onde está o estoque, quando zera e como a entrega sai.", bullets: ["Cobertura em dias e a data em que cada produto zera", "Rota de entrega do dia seguinte, com km e tempo pelas ruas", "Frete por transportadora, comparado com o normal dela"] },
  { name: "Pós-venda e Qualidade", promise: "Devolução com porta para o cliente, prazo para cada área e lote rastreado.", bullets: ["Portal do cliente pela nota e CNPJ, com acompanhamento por link", "Fila de cada área, com prazo", "Ficha do lote com quem recebeu, para recall"] },
  { name: "Financeiro", promise: "A leitura gerencial do resultado e do que vai entrar.", bullets: ["DRE gerencial até a receita líquida", "Previsão de recebimentos pelos pedidos aprovados", "Dependência dos maiores clientes, mês a mês"] },
  { name: "Fiscal", promise: "O imposto que some no preço, visível por estado e por produto.", bullets: ["Carga tributária por dentro e por fora", "Radar de inconsistências", "Dados fiscais de clientes e produtos em ordem"] },
  { name: "Dyn IA", promise: "Uma IA que conhece os seus números, mostra de onde tirou e só age com o seu clique.", bullets: ["Perguntas em português, com gráficos e tabelas", "Respeita o que cada pessoa pode ver", "Relatórios agendados por e-mail ou Telegram"] },
];

export const moduleNumber = (i: number) => String(i + 1).padStart(2, "0");
