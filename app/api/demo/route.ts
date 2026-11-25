import { validateDemoRequest } from "@/lib/demo-request";

/**
 * Recebe o pedido de demonstração e repassa para DEMO_WEBHOOK_URL.
 * [DESTINO: CRM, e-mail ou planilha — confirmar] Qualquer um deles aceita um
 * webhook (CRM, Zapier/Make, Google Apps Script de uma planilha, serviço de e-mail).
 * Os dados pessoais não são gravados em log.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Campo-isca: invisível para pessoas; robôs costumam preenchê-lo.
  if (typeof body.site === "string" && body.site.length > 0) return Response.json({ ok: true });

  const result = validateDemoRequest(body);
  if (!result.ok) return Response.json({ ok: false, error: "invalid", field: result.field }, { status: 422 });

  const webhook = process.env.DEMO_WEBHOOK_URL;
  if (!webhook) {
    // Sem destino configurado: em desenvolvimento aceita para testar a tela;
    // em produção recusa, para nunca dizer "Recebido" sem ter enviado.
    if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, delivered: false });
    return Response.json({ ok: false, error: "unconfigured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...result.data, origem: "site", recebidoEm: new Date().toISOString() }),
    });
    if (!res.ok) return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  } catch {
    return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  }
  return Response.json({ ok: true, delivered: true });
}
