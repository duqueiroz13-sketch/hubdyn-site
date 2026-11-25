/**
 * Conteúdo da primeira tela, copiado literalmente do protótipo
 * (referencia/HomeOusada.dc.html). Eventos, nomes e contadores são
 * simulação com dados fictícios e continuam marcados assim na tela.
 */

export type Vec3 = [number, number, number];

/** Pacote (índice de MODULES) que cuida de cada setor, na ordem de SECTORS. */
export const SECTOR_MODULE = [0, 0, 2, 2, 3, 1, 0];

export type Sector = { name: string; p: Vec3; links: number[]; text: string };

export const SECTORS: Sector[] = [
  { name: "Pedidos", p: [-0.9, 0.5, 0.6], links: [3, 1, 2], text: "O preço vem da tabela, e o pedido aprova sozinho até o teto da política. Acima disso, chega a quem decide com o motivo pronto." },
  { name: "Vendas", p: [0.9, 0.55, 0.5], links: [0, 6], text: "Quanto vendemos e por quê, por qualquer recorte, em segundos. O mesmo número na tela, no relatório e na IA." },
  { name: "Logística", p: [1, -0.2, -0.6], links: [0, 3, 4], text: "Os pedidos faturados do dia viram a rota do dia seguinte, com km e tempo pelas ruas e baixa de cada entrega." },
  { name: "Estoque", p: [-1, -0.25, -0.5], links: [0, 2], text: "Cobertura em dias e a data em que cada produto zera. A carteira de pedidos é cruzada com o estoque, pedido a pedido." },
  { name: "Pós-venda", p: [0, 0.95, -0.5], links: [2, 6], text: "O cliente abre a devolução pela nota e acompanha por link. Cada área tem a sua fila, com prazo." },
  { name: "Campo", p: [-0.25, -0.7, 0.9], links: [6, 0], text: "A visita em seis passos no celular, com GPS e foto carimbada, mesmo com sinal fraco." },
  { name: "Clientes", p: [0.35, 0.3, 1.1], links: [0, 4, 5], text: "Quem está há tempo sem comprar aparece no mapa, com a rota do dia para reativar." },
];

/** `mod` é o pacote aberto em "Os sete pacotes"; `secs` são os setores que o papel acompanha em "Um dia". */
export type Role = { n: string; mod: number; secs: number[]; text: string };

export const ROLES: Role[] = [
  { n: "Diretoria", mod: 0, secs: [0, 1, 6], text: "O placar do mês contra a meta, com a projeção e a explicação de por que o resultado está assim. Os pedidos que só você decide chegam com o motivo pronto, no computador ou no celular." },
  { n: "Financeiro", mod: 4, secs: [0, 1], text: "A leitura gerencial do resultado e a previsão do que vai entrar, a partir dos pedidos aprovados. Bonificações, acordos e sell-out sob controle, com trilha de quem decidiu." },
  { n: "Comercial", mod: 0, secs: [0, 1, 5, 6], text: "O pedido já vem com o preço da tabela, e você sabe antes de enviar se ele aprova sozinho. \"Meu pedido sai?\" responde na hora, pelo estoque." },
  { n: "Operação", mod: 2, secs: [2, 3, 4, 5], text: "Cobertura do estoque e a data em que cada produto zera. A rota de entrega do dia seguinte pronta, e as devoluções com prazo para cada área." },
];

export type Segment = { n: string; cli: string; stock: string };

export const SEGMENTS: Segment[] = [
  { n: "Indústria", cli: "o cliente Aurora", stock: "Consumo da matéria-prima A acelerou. Reposição sugerida." },
  { n: "Distribuição", cli: "a revenda Aurora", stock: "Saída do item mais vendido subiu. Reposição sugerida." },
  { n: "Comércio", cli: "a loja Aurora", stock: "Venda do produto mais vendido subiu. Reposição sugerida." },
  { n: "Serviços", cli: "o cliente Aurora", stock: "Consumo de insumos de atendimento subiu. Reposição sugerida." },
  { n: "Outro", cli: "o cliente Aurora", stock: "Saída do produto mais vendido subiu. Reposição sugerida." },
];

/** Segmento usado quando a pessoa ainda não escolheu ("Outro"). */
export const DEFAULT_SEGMENT = 4;

export const SIZE_NAMES = ["Até 20 pessoas", "20 a 100 pessoas", "Mais de 100 pessoas"];

export const MIN_SECTORS_ON = 2;
