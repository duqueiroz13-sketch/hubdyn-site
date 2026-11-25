import { DEFAULT_SEGMENT, SEGMENTS } from "@/components/hero/data";

/**
 * O que acontece em cada setor do cérebro. Textos do protótipo original;
 * tudo é simulação com dados fictícios, marcada assim na tela.
 * [quem, texto, automático?] por setor, na ordem de SECTORS.
 */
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

/** `auto`: o sistema fez sozinho. `alert`: pede a decisão de alguém. `ai`: a Dyn IA preparou ou sugere. */
export type EventKind = "auto" | "alert" | "ai";

export type SectorEvent = { txt: string; kind: EventKind; needsYou: boolean };

export const EVENT_TAG: Record<EventKind, string> = { auto: "Automático", alert: "Alerta", ai: "Dyn IA sugere" };

const AI = "Dyn IA";

export const sectorEvents = (segmentIndex: number): SectorEvent[][] => {
  const seg = SEGMENTS[segmentIndex < 0 ? DEFAULT_SEGMENT : segmentIndex];
  return RAW_EVENTS.map((list) =>
    list.map(([who, txt, auto]) => ({
      txt: txt.replace("{cli}", seg.cli).replace("{stock}", seg.stock),
      kind: who === AI ? "ai" : auto ? "auto" : "alert",
      needsYou: !auto,
    })),
  );
};

/** Intervalo entre um acontecimento e o seguinte dentro de um setor. */
export const EVENT_MS = 2100;
/** Folga depois do último acontecimento, antes de o passeio seguir. */
export const SECTOR_REST_MS = 1800;
