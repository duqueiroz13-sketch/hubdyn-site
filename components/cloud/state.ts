"use client";

import { useSyncExternalStore } from "react";
import type { Signal } from "@/components/cloud/synapses";

/**
 * O que a página quer que a nuvem mostre. Os capítulos escrevem aqui e a
 * nuvem lê a cada quadro, sem renderizar o React de novo.
 */
export type CloudState = {
  /** Setor em destaque no cérebro (índice de SECTORS) ou -1. */
  sector: number;
  /** Hora do dia simulado (8 a 18), mostrada pelos ponteiros do relógio. */
  hour: number;
  /** Pacote aberto (índice de MODULES): o bloco dele acende. */
  block: number;
};

let state: CloudState = { sector: 0, hour: 8, block: 0 };
const listeners = new Set<() => void>();

export const getCloudState = () => state;

export const setCloudState = (patch: Partial<CloudState>) => {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
};

export const subscribeCloudState = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

const signalListeners = new Set<(signal: Signal) => void>();

/** Dispara um sinal nas sinapses do cérebro (rotina, alerta ou resposta da Dyn IA). */
export const emitSignal = (signal: Signal) => signalListeners.forEach((fn) => fn(signal));

export const onSignal = (fn: (signal: Signal) => void) => {
  signalListeners.add(fn);
  return () => signalListeners.delete(fn);
};

/** Lê um campo do estado da nuvem dentro de um componente. */
export const useCloudState = <T,>(pick: (s: CloudState) => T) =>
  useSyncExternalStore(
    subscribeCloudState,
    () => pick(state),
    () => pick(state),
  );
