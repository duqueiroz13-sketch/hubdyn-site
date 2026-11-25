"use client";

import { useState } from "react";
import { ORDERS } from "@/components/questions/data";

/** Tela A, "Meu pedido sai?": a carteira cruzada com o estoque, pedido a pedido. */
export const OrderCheck = () => {
  const [open, setOpen] = useState(0);
  const order = ORDERS[open];

  return (
    <>
      <div role="group" aria-label="Pedidos da carteira" className="flex flex-col">
        {ORDERS.map((o, i) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={i === open}
            onClick={() => setOpen(i)}
            className="rowbtn flex min-h-13 cursor-pointer items-center gap-3 border-0 border-b-2 border-line2 bg-transparent px-4 text-left text-base text-ink"
          >
            <span className="tabular flex-none font-mono text-meta">{o.id}</span>
            <span className="min-w-0 flex-auto font-bold">{o.client}</span>
            <span className={`dot size-3 flex-none ${o.ships ? "bg-ok" : "border-2 border-ink"}`} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div key={open} aria-live="polite" className="pop flex flex-auto flex-col gap-1.5 px-4 py-4">
        <span className={`label text-sm ${order.ships ? "text-ok" : "text-ink"}`}>{order.ships ? "Sai na data" : "Não sai"}</span>
        <span className="text-base leading-snug">{order.why}</span>
        <span className="text-meta text-mut">
          Pedido {order.id}, {order.due}
        </span>
      </div>
    </>
  );
};
