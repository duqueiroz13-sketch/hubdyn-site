import type { MetadataRoute } from "next";
import { PACKAGE_PAGES } from "@/components/pages/data";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...PACKAGE_PAGES.map((p) => ({ url: `${SITE_URL}/pacotes/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/seguranca`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
