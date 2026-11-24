"use client";

import { useEffect, useMemo, useReducer, useRef, type RefObject } from "react";
import { useCompanyProfile } from "@/components/company/CompanyProfile";
import { DAY_END, DAY_START, DAY_TICK_HOURS, DAY_TICK_MS, dayEvents, type DayEvent } from "@/components/day/data";
import { prefersReducedMotion } from "@/lib/motion";

type State = {
  t: number;
  playing: boolean;
  approved: Record<number, true>;
  /** Índice da decisão que pausou o relógio, ou -1. */
  waiting: number;
  touched: boolean;
};

type Action =
  | { type: "start"; byUser: boolean }
  | { type: "pause" }
  | { type: "scrub"; t: number }
  | { type: "approve"; index: number }
  | { type: "tick"; events: DayEvent[]; has: boolean[] };

const AUTOPLAY_THRESHOLD = 0.35;

const initialState: State = { t: DAY_START, playing: false, approved: {}, waiting: -1, touched: false };

const reducer = (s: State, a: Action): State => {
  switch (a.type) {
    case "start": {
      const t = s.t >= DAY_END ? DAY_START : s.t;
      return { ...s, t, playing: true, waiting: -1, approved: t === DAY_START ? {} : s.approved, touched: s.touched || a.byUser };
    }
    case "pause":
      return { ...s, playing: false, touched: true };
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
      const hit = a.events.find((e) => !e.auto && a.has[e.sec] && !s.approved[e.i] && e.h > s.t && e.h <= next);
      if (hit) return { ...s, t: hit.h, playing: false, waiting: hit.i };
      if (next >= DAY_END) return { ...s, t: DAY_END, playing: false };
      return { ...s, t: next };
    }
  }
};

/**
 * Relógio de "Um dia na sua empresa": toca de 08:00 a 18:00, pausa nas
 * decisões e começa sozinho na primeira vez que a seção aparece.
 */
export const useDay = (sectionRef: RefObject<HTMLElement | null>) => {
  const { profile } = useCompanyProfile();
  const [state, dispatch] = useReducer(reducer, initialState);
  const events = useMemo(() => dayEvents(profile.seg), [profile.seg]);
  const liveRef = useRef({ state, events, has: profile.has });

  useEffect(() => {
    liveRef.current = { state, events, has: profile.has };
  }, [state, events, profile.has]);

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

  const visible = (e: DayEvent) => profile.has[e.sec];
  const isPending = (e: DayEvent) => !e.auto && visible(e) && e.h <= state.t && !state.approved[e.i];

  return {
    state,
    profile,
    events,
    pendingCount: events.filter(isPending).length,
    /** Últimos quatro acontecimentos, do mais novo para o mais antigo. */
    feed: events
      .filter((e) => visible(e) && e.h <= state.t + 1e-6)
      .slice(-4)
      .reverse(),
    toggle: () => dispatch(state.playing ? { type: "pause" } : { type: "start", byUser: true }),
    scrub: (t: number) => dispatch({ type: "scrub", t }),
    approve: (index: number) => dispatch({ type: "approve", index }),
  };
};
