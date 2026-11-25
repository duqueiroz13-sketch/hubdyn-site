"use client";

import { useEffect, useState } from "react";
import { useCompanyProfile } from "@/components/company/CompanyProfile";
import { APPROVAL, UNDO_MS } from "@/components/questions/data";

type Stage = "waiting" | "undo" | "done";

/** Tela B, "Por que veio a você": a aprovação por alçada, com "Desfazer". */
export const ApprovalCard = () => {
  const [stage, setStage] = useState<Stage>("waiting");
  const { addDecision } = useCompanyProfile();

  useEffect(() => {
    if (stage !== "undo") return;
    const timer = setTimeout(() => {
      setStage("done");
      addDecision();
    }, UNDO_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  return (
    <div className="flex flex-auto flex-col gap-4 px-4 py-4">
      <div className="flex flex-col gap-1">
        <span className="text-base font-bold">{APPROVAL.order}</span>
        <span className="text-meta text-mut">{APPROVAL.sender}</span>
      </div>
      <ul className="m-0 flex list-none flex-col p-0">
        {APPROVAL.items.map((item) => (
          <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b-2 border-line2 py-2.5 text-meta">
            <span className="font-bold">{item.name}</span>
            <span className="text-mut">{item.qty}</span>
            <span className={item.flag ? "font-bold text-acc" : "text-mut"}>{item.price}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-1.5 border-2 border-line2 bg-bg2 px-3.5 py-3">
        <span className="label text-xs text-acc">Por que veio a você</span>
        <span className="text-base leading-snug">{APPROVAL.reason}</span>
      </div>
      <div aria-live="polite" className="mt-auto flex min-h-12 flex-wrap items-center gap-3">
        {stage === "waiting" && (
          <button
            type="button"
            onClick={() => setStage("undo")}
            className="hard min-h-12 cursor-pointer border-2 border-ink bg-hd-purple px-5 text-base font-extrabold text-hd-white shadow-hard-3"
          >
            Aprovar
          </button>
        )}
        {stage === "undo" && (
          <>
            <span className="label text-sm text-ok">Aprovado por você</span>
            <button type="button" onClick={() => setStage("waiting")} className="ulink min-h-11 cursor-pointer border-0 bg-transparent p-0 text-base font-bold text-ink">
              Desfazer
            </button>
          </>
        )}
        {stage === "done" && <span className="text-base leading-snug">Aprovado. Fica na trilha quem decidiu, quando e por quê.</span>}
      </div>
    </div>
  );
};
