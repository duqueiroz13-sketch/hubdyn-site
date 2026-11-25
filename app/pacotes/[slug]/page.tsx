import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MODULES, moduleNumber } from "@/components/modules/data";
import { InnerPage } from "@/components/pages/InnerPage";
import { PACKAGE_PAGES, packageBySlug, packageHref } from "@/components/pages/data";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => PACKAGE_PAGES.map((p) => ({ slug: p.slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const page = packageBySlug((await params).slug);
  if (!page) return {};
  const { name, promise } = MODULES[page.mod];
  return {
    title: `${name} — pacote da Hubdyn, a plataforma de gestão que vai além do ERP`,
    description: promise,
    alternates: { canonical: packageHref(page.mod) },
  };
};

/** Página de um pacote: o que ele faz, quem usa e os vizinhos. */
export default async function PackageRoute({ params }: Props) {
  const page = packageBySlug((await params).slug);
  if (!page) notFound();
  const { name, promise } = MODULES[page.mod];
  const prev = (page.mod + MODULES.length - 1) % MODULES.length;
  const next = (page.mod + 1) % MODULES.length;

  return (
    <InnerPage label={`Pacote ${moduleNumber(page.mod)} / 07`} title={name} lede={promise} groups={page.groups}>
      <div className="flex flex-col gap-3 border-2 border-ink bg-bg p-7 max-nav:p-5">
        <span className="label text-sm text-acc">Quem usa</span>
        <p className="m-0 text-lead">{page.who}</p>
        {page.note && <p className="m-0 text-lead font-bold">{page.note}</p>}
        <p className="m-0 text-nav text-mut">
          A Hubdyn trabalha junto com o seu ERP: os dados entram por arquivo, de forma guiada e conferida. Você contrata só os pacotes que fazem sentido.
        </p>
      </div>
      <nav aria-label="Outros pacotes" className="flex flex-wrap justify-between gap-4 text-nav font-bold">
        <a className="ulink" href={packageHref(prev)}>
          <span aria-hidden="true">← </span>
          {MODULES[prev].name}
        </a>
        <Link className="ulink" href="/#modulos">
          Os sete pacotes
        </Link>
        <a className="ulink" href={packageHref(next)}>
          {MODULES[next].name}
          <span aria-hidden="true"> →</span>
        </a>
      </nav>
    </InnerPage>
  );
}
