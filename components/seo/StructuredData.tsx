import { FAQ } from "@/components/faq/data";
import { MODULES } from "@/components/modules/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Dados estruturados (Organization, SoftwareApplication e FAQPage).
 * Só o que o site já afirma: sem preço, nota ou número de clientes.
 */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organizacao`,
      name: SITE_NAME,
      legalName: "Hubdyn Tech",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/hubdyn-horizontal-claro.svg`,
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Plataforma de gestão que trabalha junto com o ERP",
      operatingSystem: "Navegador e celular",
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
      featureList: MODULES.map((m) => `${m.name}: ${m.promise}`),
    },
    {
      "@type": "FAQPage",
      // Respostas ainda em placeholder (entre colchetes) ficam fora dos dados estruturados.
      mainEntity: FAQ.filter((item) => !item.a.startsWith("[")).map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const StructuredData = () => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
);
