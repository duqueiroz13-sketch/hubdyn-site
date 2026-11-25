/** Estado de um quadro da nuvem, calculado no hook e entregue ao desenho. */
export type CloudView = {
  w: number;
  h: number;
  dpr: number;
  /** Forma de partida e de chegada (índices de SHAPES) e o progresso entre elas. */
  a: number;
  b: number;
  t: number;
  /** Centro e raio na tela, em px. */
  cx: number;
  cy: number;
  radius: number;
  yawA: number;
  tiltA: number;
  yawB: number;
  tiltB: number;
  /** Entrada: 0 = pontos espalhados, 1 = forma montada. */
  ease: number;
  time: number;
  px: number;
  py: number;
  alpha: number;
  size: number;
  /** Setor em destaque no cérebro e bloco em destaque nos pacotes (-1 = nenhum). */
  hiSector: number;
  hiBlock: number;
  /** Ângulos dos ponteiros do relógio, em radianos a partir do alto. */
  hourAngle: number;
  minuteAngle: number;
  /** Três cores (r, g, b em 0..1) do degradê por ponto. */
  colors: [number[], number[], number[]];
};

export type CloudRenderer = { render: (v: CloudView) => void; dispose: () => void };

/** Distância da câmera na perspectiva (a mesma no WebGL e no 2D). */
export const CAMERA = 3.6;
/** Quanto a partida de cada ponto atrasa em relação aos outros. */
export const STAGGER = 0.35;
/** Destaque: o grupo escolhido cresce e clareia; o resto recua. */
export const HIGHLIGHT = { grow: 0.5, lift: 0.3, dim: 0.62 };
/** Índices das formas que respondem ao estado da página. */
export const SHAPE_INDEX = { brain: 0, ring: 2, blocks: 3 };
