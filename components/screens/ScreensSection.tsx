"use client";

import { useRef, type PointerEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { useScrollAnimation } from "@/lib/gsap";

/**
 * [CAPTURAS] Três a cinco telas reais do sistema, com dados fictícios, a
 * pedir ao dono. Enquanto não chegam, cada moldura mostra um espaço marcado.
 * Para trocar: ponha os arquivos em public/telas/ e preencha `src`.
 */
const SCREENS: { id: string; label: string; src?: string }[] = [
  { id: "tela-1", label: "[CAPTURA 1 — tela do sistema com dados fictícios]" },
  { id: "tela-2", label: "[CAPTURA 2 — tela do sistema com dados fictícios]" },
  { id: "tela-3", label: "[CAPTURA 3 — tela do sistema com dados fictícios]" },
];

/** Inclinação ao entrar; fica de frente ao chegar no centro da tela. */
const ENTER_TILT = 24;
const MOUSE_TILT = 8;

const tiltFromPointer = (e: PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const b = el.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width - 0.5;
  const y = (e.clientY - b.top) / b.height - 0.5;
  el.style.transform = `rotateY(${(x * MOUSE_TILT * 2).toFixed(2)}deg) rotateX(${(-y * MOUSE_TILT * 2).toFixed(2)}deg)`;
};

const resetTilt = (e: PointerEvent<HTMLDivElement>) => {
  e.currentTarget.style.transform = "";
};

/**
 * Telas do produto em 3D (frente 5): capturas em perspectiva que inclinam com
 * o mouse e ficam de frente ao chegar no centro da tela.
 * [TÍTULO E TEXTO DA SEÇÃO — confirmar com o dono; não estão no protótipo.]
 */
export const ScreensSection = () => {
  const listRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(({ gsap }) => {
    listRef.current?.querySelectorAll<HTMLElement>("[data-screen]").forEach((el, i) => {
      gsap.fromTo(
        el,
        { rotateX: ENTER_TILT, rotateY: i % 2 ? -ENTER_TILT / 2 : ENTER_TILT / 2 },
        { rotateX: 0, rotateY: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } },
      );
    });
  });

  return (
    <section id="telas" aria-labelledby="telas-titulo" className="bg-bg px-7 py-30 text-ink">
      <div className="mx-auto flex max-w-page flex-col gap-14">
        <Reveal className="flex max-w-title flex-col gap-4.5">
          <span className="label text-sm">[RÓTULO DA SEÇÃO]</span>
          <h2 id="telas-titulo" className="m-0 text-section font-extrabold tracking-title text-balance">
            [TÍTULO DA SEÇÃO DE TELAS]
          </h2>
        </Reveal>
        <div ref={listRef} className="screens flex flex-col gap-20">
          {SCREENS.map((screen) => (
            <div key={screen.id} data-screen className="screen-scroll">
              <div className="screen-tilt" onPointerMove={tiltFromPointer} onPointerLeave={resetTilt}>
                <figure className="m-0 aspect-video border-2 border-ink bg-bg2 shadow-hard-12">
                  {screen.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={screen.src} alt={screen.label} className="block size-full object-cover" loading="lazy" />
                  ) : (
                    <figcaption className="label flex size-full items-center justify-center p-6 text-center text-mut">{screen.label}</figcaption>
                  )}
                </figure>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
