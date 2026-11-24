/**
 * Conteúdo da primeira tela, copiado literalmente do protótipo
 * (referencia/HomeOusada.dc.html). Eventos, nomes e contadores são
 * simulação com dados fictícios e continuam marcados assim na tela.
 */

export type Vec3 = [number, number, number];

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

export type Person = { n: string; a: number; app: boolean; s: number[] };

export const PEOPLE: Person[] = [
  { n: "Diretoria", a: 0.3, app: true, s: [1, 6] },
  { n: "Vendedor", a: 1.35, app: true, s: [0, 6] },
  { n: "Equipe de campo", a: 2.4, app: true, s: [5] },
  { n: "Estoque", a: 3.45, app: false, s: [3] },
  { n: "Logística", a: 4.5, app: false, s: [2] },
  { n: "Qualidade", a: 5.55, app: false, s: [4] },
];

/** `mod` aponta o pacote aberto em "Módulos" (seção de etapa futura). */
export type Role = { n: string; mod: number; sec: number; text: string };

export const ROLES: Role[] = [
  { n: "Diretoria", mod: 0, sec: 1, text: "O placar do mês contra a meta, com a projeção e a explicação de por que o resultado está assim. Os pedidos que só você decide chegam com o motivo pronto, no computador ou no celular." },
  { n: "Financeiro", mod: 4, sec: 1, text: "A leitura gerencial do resultado e a previsão do que vai entrar, a partir dos pedidos aprovados. Bonificações, acordos e sell-out sob controle, com trilha de quem decidiu." },
  { n: "Comercial", mod: 0, sec: 0, text: "O pedido já vem com o preço da tabela, e você sabe antes de enviar se ele aprova sozinho. \"Meu pedido sai?\" responde na hora, pelo estoque." },
  { n: "Operação", mod: 2, sec: 3, text: "Cobertura do estoque e a data em que cada produto zera. A rota de entrega do dia seguinte pronta, e as devoluções com prazo para cada área." },
];

export const HERO_DEFAULT_TEXT =
  "O seu ERP registra. A Hubdyn mostra o que fazer. Venda, pedidos, estoque, equipe de campo e pós-venda em um lugar só, com os dados que o seu ERP já tem. A Dyn IA explica, resume e propõe o próximo passo, sempre com a sua confirmação.";

export const CORE_TEXT =
  "Aqui chega tudo, de todos os setores. A rotina anda mais rápido com a ajuda da IA. As decisões continuam com você.";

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

/** [quem, texto, automático?] por setor, na ordem de SECTORS. */
type RawEvent = [string, string, boolean];

const RAW_EVENTS: RawEvent[][] = [
  [["Pedidos", "Pedido novo, com o preço puxado da tabela.", true], ["Pedidos", "Dentro do teto da política: aprovado sozinho.", true], ["Pedidos", "Desconto acima do teto para {cli}. Aprovar?", false], ["Pedidos", "Proposta confirmada pelo cliente, pelo link.", true]],
  [["Vendas", "Dados do ERP atualizados e conferidos.", true], ["Dyn IA", "Resumo da semana pronto, com a explicação da variação.", true], ["Dyn IA", "Proposta de desdobrar a meta por vendedor. Confirmar?", false]],
  [["Logística", "Os pedidos faturados ontem viraram a rota de hoje.", true], ["Logística", "Ordem das entregas sugerida pela janela de cada cliente.", true], ["Logística", "Entrega não realizada voltou para a fila. Reprogramar?", false], ["Logística", "Baixa da entrega registrada.", true]],
  [["Estoque", "{stock}", true], ["Estoque", "Pedido da carteira sem estoque no centro de distribuição. Mover de outro?", false], ["Estoque", "Posição de estoque atualizada pelo arquivo do ERP.", true]],
  [["Pós-venda", "Devolução aberta pelo cliente no portal.", true], ["Dyn IA", "Parecer sugerido para o chamado. Você concorda?", false], ["Pós-venda", "Cliente avisado do andamento por e-mail.", true]],
  [["Campo", "Equipe de campo registrou a chegada na loja, com GPS.", true], ["Campo", "A contagem da visita virou um pedido sugerido.", true], ["Campo", "Visita curta e fora do raio da loja. Conferir?", false]],
  [["Clientes", "Cliente há mais de 60 dias sem comprar entrou em risco.", true], ["Dyn IA", "Reunião com {cli} proposta para quinta. Confirmar?", false], ["Clientes", "Rota do dia montada para reativar clientes.", true]],
];

export type SectorEvent = { who: string; txt: string; auto: boolean };

export const sectorEvents = (segmentIndex: number): SectorEvent[][] => {
  const seg = SEGMENTS[segmentIndex < 0 ? DEFAULT_SEGMENT : segmentIndex];
  return RAW_EVENTS.map((list) =>
    list.map(([who, txt, auto]) => ({ who, auto, txt: txt.replace("{cli}", seg.cli).replace("{stock}", seg.stock) })),
  );
};

export const MIN_SECTORS_ON = 2;
