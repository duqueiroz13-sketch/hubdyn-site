"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { useCompanyProfile } from "@/components/company/CompanyProfile";
import type { BrainEngine } from "@/components/hero/brain/engine";
import { PEOPLE, ROLES, SECTORS, sectorEvents } from "@/components/hero/data";
import { useOpenModule } from "@/components/modules/OpenModule";
import { FEED_INTERVAL_MS, SECTOR_ROTATE_MS, useReducedMotion } from "@/lib/motion";

export type HeroView = "over" | "core" | "sec";

export type FeedItem = { id: number; who: string; txt: string; auto: boolean; done: boolean };

type State = {
  view: HeroView;
  sec: number;
  role: number;
  build: boolean;
  feed: FeedItem[];
  evPtr: number;
  autoN: number;
  secTouched: boolean;
};

type Action =
  | { type: "role"; role: number; sec: number }
  | { type: "build"; open: boolean }
  | { type: "sectorsChanged"; has: boolean[] }
  | { type: "enterSec"; index: number }
  | { type: "enterCore" }
  | { type: "back" }
  | { type: "approve"; id: number }
  | { type: "tick"; has: boolean[]; seg: number }
  | { type: "rotate"; sec: number };

const MAX_FEED = 3;
const MAX_PENDING = 2;

const initialState: State = {
  view: "over",
  sec: 0,
  role: -1,
  build: false,
  feed: [],
  evPtr: 0,
  autoN: 0,
  secTouched: false,
};

const pendingCount = (feed: FeedItem[]) => feed.filter((f) => !f.auto && !f.done).length;

const nextFeedEvent = (s: State, has: boolean[], seg: number) => {
  const events = sectorEvents(seg);
  if (s.view === "core") {
    const enabled = has.flatMap((on, i) => (on ? [i] : []));
    const si = enabled[s.evPtr % enabled.length];
    return events[si][Math.floor(s.evPtr / enabled.length) % events[si].length];
  }
  return events[s.sec][s.evPtr % events[s.sec].length];
};

const reducer = (s: State, a: Action): State => {
  switch (a.type) {
    case "role":
      return { ...s, role: a.role, sec: a.sec };
    case "build":
      return { ...s, build: a.open };
    case "sectorsChanged":
      // Se o setor em foco foi desligado, volta para o primeiro ligado.
      if (a.has[s.sec]) return s;
      return { ...s, sec: a.has.indexOf(true), view: s.view === "sec" ? "over" : s.view };
    case "enterSec":
      return { ...s, view: "sec", sec: a.index, secTouched: true, feed: [], evPtr: 0 };
    case "enterCore":
      return { ...s, view: "core", secTouched: true, feed: [], evPtr: 0 };
    case "back":
      return { ...s, view: "over" };
    case "approve":
      return { ...s, feed: s.feed.map((f) => (f.id === a.id ? { ...f, done: true } : f)) };
    case "rotate":
      return { ...s, sec: a.sec };
    case "tick": {
      if (s.view === "over" || pendingCount(s.feed) >= MAX_PENDING) return s;
      const e = nextFeedEvent(s, a.has, a.seg);
      const item: FeedItem = { id: s.evPtr, ...e, done: false };
      return { ...s, feed: [item, ...s.feed].slice(0, MAX_FEED), evPtr: s.evPtr + 1, autoN: s.autoN + (e.auto ? 1 : 0) };
    }
  }
};

/**
 * Estado da primeira tela: painel (apresentação, montador, dentro de um setor
 * ou do núcleo), "Ver como" e o feed simulado. O perfil da empresa vem do
 * CompanyProfile. O cérebro é comandado pelo `engineRef`, sem passar por render.
 */
export const useHero = () => {
  const { profile, pickSeg, pickSize, toggleSector } = useCompanyProfile();
  const { setMod } = useOpenModule();
  const [state, dispatch] = useReducer(reducer, initialState);
  const engineRef = useRef<BrainEngine | null>(null);
  const liveRef = useRef({ state, profile });
  const reduced = useReducedMotion();

  useEffect(() => {
    liveRef.current = { state, profile };
  }, [state, profile]);

  // Feed simulado: só corre dentro de um setor ou do núcleo, com o cérebro visível.
  useEffect(() => {
    const id = setInterval(() => {
      if (engineRef.current && !engineRef.current.visible) return;
      const { has, seg } = liveRef.current.profile;
      dispatch({ type: "tick", has, seg });
    }, FEED_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  // Pulso no cérebro quando chega um evento novo.
  const latestId = state.feed[0]?.id;
  useEffect(() => {
    if (latestId !== undefined) engineRef.current?.burst();
  }, [latestId]);

  // Na visão geral, o setor em destaque gira sozinho até a pessoa interagir.
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      const { state: s, profile: p } = liveRef.current;
      if (s.secTouched || s.view !== "over" || !engineRef.current?.visible) return;
      let n = s.sec;
      do n = (n + 1) % SECTORS.length;
      while (!p.has[n]);
      engineRef.current.aim(n);
      dispatch({ type: "rotate", sec: n });
    }, SECTOR_ROTATE_MS);
    return () => clearInterval(id);
  }, [reduced]);

  const pickRole = useCallback((i: number) => {
    const { state: s, profile: p } = liveRef.current;
    if (s.role === i) {
      dispatch({ type: "role", role: -1, sec: s.sec });
      return;
    }
    const wanted = ROLES[i].sec;
    const sec = s.view === "over" ? (p.has[wanted] ? wanted : s.sec) : s.sec;
    if (s.view === "over") engineRef.current?.aim(sec);
    // "Ver como" também abre o pacote do papel em "Os sete pacotes".
    setMod(ROLES[i].mod);
    dispatch({ type: "role", role: i, sec });
  }, [setMod]);

  const enterSec = useCallback((i: number) => {
    engineRef.current?.aim(i, true);
    dispatch({ type: "enterSec", index: i });
  }, []);

  const enterCore = useCallback(() => {
    engineRef.current?.clearAim();
    dispatch({ type: "enterCore" });
  }, []);

  const back = useCallback(() => {
    engineRef.current?.clearAim();
    dispatch({ type: "back" });
  }, []);

  const approve = useCallback((id: number) => {
    engineRef.current?.burst();
    dispatch({ type: "approve", id });
  }, []);

  const toggleSec = useCallback(
    (index: number) => dispatch({ type: "sectorsChanged", has: toggleSector(index) }),
    [toggleSector],
  );

  const actions = useMemo(
    () => ({
      pickRole,
      enterSec,
      enterCore,
      back,
      approve,
      toggleSec,
      pickSeg,
      pickSize,
      openBuild: () => dispatch({ type: "build", open: true }),
      closeBuild: () => dispatch({ type: "build", open: false }),
    }),
    [pickRole, enterSec, enterCore, back, approve, toggleSec, pickSeg, pickSize],
  );

  const peopleInSector = PEOPLE.filter((p) => p.s.includes(state.sec))
    .map((p) => p.n + (p.app ? " (app)" : ""))
    .join(" · ");

  return {
    state,
    profile,
    actions,
    engineRef,
    pending: pendingCount(state.feed),
    sectorsOn: profile.has.filter(Boolean).length,
    peopleInSector: peopleInSector || "toda a equipe",
  };
};

export type HeroController = ReturnType<typeof useHero>;
