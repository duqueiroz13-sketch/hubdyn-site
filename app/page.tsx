import { CompanyProfileProvider } from "@/components/company/CompanyProfile";
import { DaySection } from "@/components/day/DaySection";
import { SiteHeader } from "@/components/header/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { Marquee } from "@/components/marquee/Marquee";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <CompanyProfileProvider>
          <Hero />
          <Marquee />
          <DaySection />
        </CompanyProfileProvider>
      </main>
    </>
  );
}
