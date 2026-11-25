"use client";

import { useState, type FormEvent } from "react";
import { validateDemoRequest, type DemoRequest } from "@/lib/demo-request";

type Status = "idle" | "sending" | "sent" | "error";

/** Envio do formulário de demonstração para /api/demo. */
export const useDemoForm = (perfil: string | null) => {
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState<keyof DemoRequest | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      nome: form.get("nome"),
      empresa: form.get("empresa"),
      email: form.get("email"),
      whatsapp: form.get("whatsapp"),
      site: form.get("site"),
      ...(perfil ? { perfil } : {}),
    };
    const check = validateDemoRequest(payload);
    if (!check.ok) {
      setInvalid(check.field);
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${check.field}"]`)?.focus();
      return;
    }
    setInvalid(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return { status, invalid, submit };
};
