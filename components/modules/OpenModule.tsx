"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/** Pacote aberto em "Os sete pacotes". "Ver como", no topo, também muda. */
type OpenModuleContext = { mod: number; setMod: (mod: number) => void };

const Context = createContext<OpenModuleContext | null>(null);

export const OpenModuleProvider = ({ children }: { children: ReactNode }) => {
  const [mod, setMod] = useState(0);
  return <Context.Provider value={{ mod, setMod }}>{children}</Context.Provider>;
};

export const useOpenModule = () => {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useOpenModule precisa do OpenModuleProvider");
  return ctx;
};
