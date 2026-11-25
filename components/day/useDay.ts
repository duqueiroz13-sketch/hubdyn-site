"use client";

import { useEffect, useMemo, useReducer, useRef, useState, type RefObject } from "react";
import { useCompanyProfile } from "@/components/company/CompanyProfile";
import { DAY_END, DAY_START, DAY_TICK_HOURS, DAY_TICK_MS, dayEvents, type DayEvent } from "@/components/day/data";
import { ROLES } from "@/components/hero/data";
import { useOpenModule } from "@/components/modules/OpenModule";
import { prefersReducedMotion } from "@/lib/motion";
import { track } from "@/lib/track";

type State = {
  t: number;
  playing: boolean;
  approved: Record<number, true>;
  /** Índice da decisão que pausou o relógio, ou -1. */
  waiting: number;
  touched: boolean;
  /** Decisões até esta hora já estavam resolvidas quando o visitante chegou. */
  settledUntil: number;
  /** Hora local na chegada, quando cai dentro do expediente. */
  openedAt: number | null;
};

type Action =
  | { type: "start"; byUser: boolean }
  | { type: "pause" }
  | { type: "scrub"; t: number }
  | { type: "open-at"; t: number }
  | { type: "approve"; index: number }
  | { type: "tick"; events: DayEvent[]; has: boolean[] };

const AUTOPLAY_THRESHOLD = 0.35;
/** Perto do fim do expediente o dia abre do começo, para haver o que assistir. */
const LATE_MARGIN_HOURS = 0.5;

const initialState: State = { t: DAY_START, playing: false, approved: {}, waiting: -1, touched: false, settledUntil: 0, openedAt: null };

const reducer = (s: State, a: Action): State => {
  switch (a.type) {
    case "start": {
      const t = s.t >= DAY_END ? DAY_START : s.t;
      const fresh = t === DAY_START;
      return { ...s, t, playing: true, waiting: -1, approved: fresh ? {} : s.approved, settledUntil: fresh ? 0 : s.settledUntil, touched: s.touched || a.byUser };
    }
    case "pause":
      return { ...s, playing: false, touched: true };
    case "open-at":
      return s.touched || s.playing ? s : { ...s, t: a.t, settledUntil: a.t, openedAt: a.t };
    case "scrub":
      return { ...s, t: a.t, playing: false, waiting: -1, touched: true };
    case "approve": {
      const resume = s.waiting === a.index;
      return { ...s, approved: { ...s.approved, [a.index]: true }, waiting: resume ? -1 : s.waiting, playing: resume ? true : s.playing };
    }
    case "tick": {
      if (!s.playing) return s;
      const next = Math.min(DAY_END, s.t + DAY_TICK_HOURS);
      // Uma decisão no caminho pausa o relógio até a pessoa aprovar.
      const hit = a.events.find((e) => !e.auto && a.has[e.sec] && !s.approved[e.i] && e.h > s.settledUntil && e.h > s.t && e.h <= next);
      if (hit) return { ...s, t: hit.h, playing: false, waiting: hit.i };
      if (next >= DAY_END) return { ...s, t: DAY_END, playing: false };
      return { ...s, t: next };
    }
  }
};

/**
 * Relógio de "Um dia na sua empresa": toca de 08:00 a 18:00, pausa nas
 * decisões e começa sozinho na primeira vez que a seção aparece. Abre na
 * hora local do visitante e pode ser visto pelo recorte de um papel.
 */
export const useDay = (sectionRef: RefObject<HTMLElement | null>) => {
  const { profile, addDecision } = useCompanyProfile();
  const { setMod } = useOpenModule();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [role, setRole] = useState(-1);
  const events = useMemo(() => dayEvents(profile.seg), [profile.seg]);
  /** Setores à mostra: os ligados no montador, dentro do recorte do papel. */
  const shown = useMemo(() => profile.has.map((on, i) => on && (role < 0 || ROLES[role].secs.includes(i))), [profile.has, role]);
  const liveRef = useRef({ state, events, has: shown });

  useEffect(() => {
    liveRef.current = { state, events, has: shown };
  }, [state, events, shown]);

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours() + now.getMinutes() / 60;
    if (hour <= DAY_START || hour >= DAY_END - LATE_MARGIN_HOURS) return;
    dispatch({ type: "open-at", t: hour });
  }, []);

  useEffect(() => {
    if (!state.playing) return;
    const id = setInterval(() => {
      const { events: ev, has } = liveRef.current;
      dispatch({ type: "tick", events: ev, has });
    }, DAY_TICK_MS);
    return () => clearInterval(id);
  }, [state.playing]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const s = liveRef.current.state;
        if (!s.touched && !s.playing) dispatch({ type: "start", byUser: false });
      },
      { threshold: AUTOPLAY_THRESHOLD },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sectionRef]);

  const visible = (e: DayEvent) => shown[e.sec];
  const isPending = (e: DayEvent) => !e.auto && visible(e) && e.h <= state.t && !state.approved[e.i] && e.h > state.settledUntil;

  return {
    state,
    profile,
    events,
    shown,
    role,
    openedAt: state.openedAt,
    pickRole: (i: number) => {
      const next = i === role ? -1 : i;
      setRole(next);
      if (next >= 0) setMod(ROLES[next].mod);
    },
    pendingCount: events.filter(isPending).length,
    /** Últimos quatro acontecimentos, do mais novo para o mais antigo. */
    feed: events
      .filter((e) => visible(e) && e.h <= state.t + 1e-6)
      .slice(-4)
      .reverse(),
    toggle: () => {
      if (!state.playing) track("dia_iniciado");
      dispatch(state.playing ? { type: "pause" } : { type: "start", byUser: true });
    },
    scrub: (t: number) => dispatch({ type: "scrub", t }),
    approve: (index: number) => {
      dispatch({ type: "approve", index });
      addDecision();
    },
  };
};
