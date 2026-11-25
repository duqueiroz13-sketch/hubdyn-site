import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Urbanist } from "next/font/google";
import Script from "next/script";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { SiteIntro } from "@/components/finish/SiteIntro";
import { INTRO_SESSION_KEY } from "@/lib/intro-key";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import { THEME_STORAGE_KEY } from "@/lib/theme-key";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1020" },
  ],
};

// Antes da primeira pintura: aplica o tema (sem piscar) e decide se a
// abertura aparece (primeira visita da sessão, sem movimento reduzido).
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.setAttribute('data-theme',t)}catch(e){d.setAttribute('data-theme','light')}try{if(!sessionStorage.getItem('${INTRO_SESSION_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light" suppressHydrationWarning className={`${urbanist.variable} ${jetbrains.variable}`}>
      <body>
        <SiteIntro />
        {children}
        <ConsentBanner />
        <Script id="tema" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} />
      </body>
    </html>
  );
}
