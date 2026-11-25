"use client";

import { useState, type CSSProperties } from "react";
import { useCompanyProfile } from "@/components/company/CompanyProfile";
import { AI_ANSWERS } from "@/components/questions/data";

/** Tela C, Dyn IA: pergunta pronta, resposta com gráfico, origem do número e ação com confirmação. */
export const AskAi = () => {
  const [open, setOpen] = useState(0);
  const [confirmed, setConfirmed] = useState<Record<number, true>>({});
  const { addDecision } = useCompanyProfile();
  const answer = AI_ANSWERS[open];

  const confirm = () => {
    setConfirmed((c) => ({ ...c, [open]: true }));
    addDecision();
  };

  return (
    <>
      <div role="group" aria-label="Perguntas prontas" className="flex flex-wrap gap-2 border-b-2 border-line2 px-4 py-4">
        {AI_ANSWERS.map((item, i) => (
          <button
            key={item.q}
            type="button"
            aria-pressed={i === open}
            onClick={() => setOpen(i)}
            className="chip min-h-11 cursor-pointer border-2 border-mut bg-transparent px-3 text-left text-meta font-semibold text-ink"
          >
            {item.q}
          </button>
        ))}
      </div>
      <div key={open} aria-live="polite" className="pop flex flex-auto flex-col gap-3.5 px-4 py-4">
        <p className="m-0 text-base leading-snug">{answer.a}</p>
        <div className="ai-bars flex h-24 items-end gap-2.5" aria-hidden="true">
          {answer.bars.map((bar) => (
            <div key={bar.label} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1">
              <span className={`ai-bar block w-full origin-bottom ${bar.mark ? "bg-hd-purple" : "bg-line2"}`} style={{ "--v": bar.value } as CSSProperties} />
              <span className="truncate font-mono text-xs text-mut">{bar.label}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="label text-xs text-acc2">De onde tirei</span>
          <span className="text-meta text-mut">{answer.source}</span>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-2 border-ink px-3.5 py-3">
          {confirmed[open] ? (
            <span className="text-base leading-snug text-ok">{answer.done}</span>
          ) : (
            <>
              <span className="min-w-0 flex-1 text-base leading-snug font-bold">{answer.action}</span>
              <button type="button" onClick={confirm} className="hard min-h-11 cursor-pointer border-2 border-ink bg-hd-purple px-4 text-btn font-extrabold text-hd-white shadow-hard-3">
                Confirmar
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
};
