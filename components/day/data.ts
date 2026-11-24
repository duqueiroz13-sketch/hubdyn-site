import { DEFAULT_SEGMENT, SEGMENTS } from "@/components/hero/data";

/**
 * "Um dia na sua empresa": roteiro simulado, copiado do protótipo.
 * [hora, setor (índice de SECTORS), texto, automático?]
 */
type RawDayEvent = [number, number, string, boolean];

const RAW: RawDayEvent[] = [
  [8.2, 0, "Primeiros pedidos do dia chegam, com o preço da tabela.", true],
  [8.5, 3, "{stock}", true],
  [8.9, 5, "Equipe de campo começa as visitas, com a rota do dia.", true],
  [9.4, 1, "Dados do ERP atualizados: o placar do mês já mostra a projeção.", true],
  [9.9, 0, "Desconto acima do teto para {cli}. Aprovar?", false],
  [10.4, 2, "Entregas do dia organizadas em rotas, com km e tempo.", true],
  [11.0, 4, "Devolução aberta pelo cliente no portal entra na fila da triagem.", true],
  [11.6, 3, "Pedido da carteira sem estoque no centro de distribuição. Mover de outro?", false],
  [12.3, 6, "Cliente há mais de 60 dias sem comprar entra na lista de reativar.", true],
  [13.1, 5, "A contagem de uma visita virou pedido sugerido para o vendedor.", true],
  [13.8, 4, "Parecer sugerido pela Dyn IA para um chamado. Você concorda?", false],
  [14.4, 2, "Baixa das entregas da manhã registrada.", true],
  [15.0, 1, "A Dyn IA propõe desdobrar a meta por vendedor. Confirmar?", false],
  [15.6, 0, "Pedidos dentro da política aprovados sozinhos.", true],
  [16.2, 6, "Rota de amanhã montada para reativar clientes.", true],
  [16.8, 2, "Rota de entrega de amanhã montada com os pedidos faturados.", true],
  [17.4, 1, "Meta do mês: quem precisa de ajuda já aparece para o gestor.", true],
  [17.9, 1, "Resumo do dia pronto para a diretoria.", true],
];

export type DayEvent = { i: number; h: number; sec: number; txt: string; auto: boolean };

export const dayEvents = (segmentIndex: number): DayEvent[] => {
  const seg = SEGMENTS[segmentIndex < 0 ? DEFAULT_SEGMENT : segmentIndex];
  return RAW.map(([h, sec, txt, auto], i) => ({ i, h, sec, auto, txt: txt.replace("{cli}", seg.cli).replace("{stock}", seg.stock) }));
};

export const DAY_START = 8;
export const DAY_END = 18;
export const DAY_HOURS = DAY_END - DAY_START;

/** Avanço do relógio: 0,025 h a cada 50 ms (o dia inteiro em 20 s, sem as pausas). */
export const DAY_TICK_MS = 50;
export const DAY_TICK_HOURS = 0.025;
export const DAY_SCRUB_STEP = 0.05;

/** Tamanho usado quando a pessoa ainda não escolheu ("20 a 100 pessoas"). */
const DEFAULT_SIZE = 1;

/** Totais fictícios ao fim do dia, por tamanho de empresa. */
const TOTALS = {
  launched: [38, 214, 860],
  approved: [31, 188, 790],
  delivered: [22, 140, 610],
};

export const dayCounters = (t: number, sizeIndex: number) => {
  const size = sizeIndex < 0 ? DEFAULT_SIZE : sizeIndex;
  return {
    launched: Math.round((TOTALS.launched[size] * (t - 8)) / 10),
    approved: Math.round((TOTALS.approved[size] * Math.max(0, t - 9)) / 9),
    delivered: Math.round((TOTALS.delivered[size] * Math.max(0, t - 10)) / 8),
  };
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Relógio corrido (arredonda para baixo). */
export const clockText = (t: number) => {
  const h = Math.floor(t + 1e-6);
  return `${pad(h)}:${pad(Math.floor((t - h) * 60 + 1e-6))}`;
};

/** Hora de um evento (arredonda para o minuto). */
export const eventTime = (t: number) => {
  const h = Math.floor(t);
  return `${pad(h)}:${pad(Math.round((t - h) * 60))}`;
};

export const AXIS_HOURS = [8, 10, 12, 14, 16, 18];

/** Posição na linha do tempo, em %. */
export const dayPosition = (t: number) => ((t - DAY_START) / DAY_HOURS) * 100;
