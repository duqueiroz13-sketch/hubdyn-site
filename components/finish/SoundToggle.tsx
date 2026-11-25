"use client";

import { useEffect, useState } from "react";

const SOUND_KEY = "hubdyn-som";
const CLICKABLE = "a,button,summary";
const TICK = { freq: 880, gain: 0.04, seconds: 0.05 };

/**
 * Som nos cliques (frente 7): opcional, desligado por padrão, com botão
 * visível. Um tique curto gerado pelo navegador; nenhum arquivo é baixado.
 */
export const SoundToggle = () => {
  const [on, setOn] = useState(false);

  useEffect(() => {
    try {
      // Preferência guardada só neste navegador; lida depois da hidratação.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(SOUND_KEY) === "ligado") setOn(true);
    } catch {
      // Sem armazenamento: fica desligado.
    }
  }, []);

  useEffect(() => {
    if (!on) return;
    let audio: AudioContext | null = null;
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest(CLICKABLE)) return;
      audio ??= new AudioContext();
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.frequency.value = TICK.freq;
      gain.gain.setValueAtTime(TICK.gain, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + TICK.seconds);
      osc.connect(gain).connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + TICK.seconds);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      audio?.close();
    };
  }, [on]);

  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      localStorage.setItem(SOUND_KEY, next ? "ligado" : "desligado");
    } catch {
      // Vale só para esta visita.
    }
  };

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={toggle}
      className="xbtn inline-flex min-h-11 cursor-pointer items-center gap-2 border-2 border-ink bg-bg px-3.5 font-mono text-sm text-ink uppercase"
    >
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square">
        <path d="M4 9h4l5-4v14l-5-4H4z" />
        {on ? <path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
      </svg>
      Som {on ? "ligado" : "desligado"}
    </button>
  );
};
