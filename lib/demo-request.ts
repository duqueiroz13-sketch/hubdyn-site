/** Pedido de demonstração: validação compartilhada entre formulário e servidor. */
export type DemoRequest = { nome: string; empresa: string; email: string; whatsapp: string; perfil?: string };

const LIMITS = { nome: 120, empresa: 160, email: 200, whatsapp: 30, perfil: 300 } as const;
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PHONE_DIGITS = 10;
const MAX_PHONE_DIGITS = 13;

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export type DemoValidation = { ok: true; data: DemoRequest } | { ok: false; field: keyof DemoRequest };

export const validateDemoRequest = (input: Record<string, unknown>): DemoValidation => {
  const nome = clean(input.nome, LIMITS.nome);
  const empresa = clean(input.empresa, LIMITS.empresa);
  const email = clean(input.email, LIMITS.email);
  const whatsapp = clean(input.whatsapp, LIMITS.whatsapp);
  const perfil = clean(input.perfil, LIMITS.perfil);
  if (!nome) return { ok: false, field: "nome" };
  if (!empresa) return { ok: false, field: "empresa" };
  if (!EMAIL_SHAPE.test(email)) return { ok: false, field: "email" };
  const digits = whatsapp.replace(/\D/g, "").length;
  if (digits < MIN_PHONE_DIGITS || digits > MAX_PHONE_DIGITS) return { ok: false, field: "whatsapp" };
  return { ok: true, data: { nome, empresa, email, whatsapp, ...(perfil ? { perfil } : {}) } };
};
