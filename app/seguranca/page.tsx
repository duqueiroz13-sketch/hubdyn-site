import Link from "next/link";
import type { Metadata } from "next";
import { InnerPage } from "@/components/pages/InnerPage";
import { SECURITY_GROUPS } from "@/components/pages/data";

const LEDE = "Quem vê o quê, quem mudou o quê e quem decide. Tudo registrado.";

export const metadata: Metadata = {
  title: "Segurança e controle — Hubdyn, plataforma de gestão além do ERP",
  description: "Base separada por empresa, permissão por tela e por ação, trilha de auditoria e uma IA que só age com a confirmação de alguém.",
  alternates: { canonical: "/seguranca" },
};

/** Página de segurança e governança. */
export default function SecurityRoute() {
  return (
    <InnerPage label="Segurança e controle" title="A decisão é sempre sua." lede={LEDE} groups={SECURITY_GROUPS}>
      <nav aria-label="Continuar" className="flex flex-wrap justify-between gap-4 text-nav font-bold">
        <Link className="ulink" href="/#confianca">
          <span aria-hidden="true">← </span>
          Voltar para Controle
        </Link>
        <Link className="ulink" href="/pacotes/dyn-ia">
          Como a Dyn IA funciona
          <span aria-hidden="true"> →</span>
        </Link>
      </nav>
    </InnerPage>
  );
}
