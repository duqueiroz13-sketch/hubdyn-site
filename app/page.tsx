import { Cloud } from "@/components/cloud/Cloud";
import { CompanyProfileProvider } from "@/components/company/CompanyProfile";
import { ProfileBar } from "@/components/company/ProfileBar";
import { DaySection } from "@/components/day/DaySection";
import { DemoSection } from "@/components/demo/DemoSection";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { SiteHeader } from "@/components/header/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { LiveType } from "@/components/motion/LiveType";
import { ModulesSection } from "@/components/modules/ModulesSection";
import { OpenModuleProvider } from "@/components/modules/OpenModule";
import { ScrollProgress } from "@/components/nav/ScrollProgress";
import { SectionSpy } from "@/components/nav/SectionSpy";
import { QuestionsSection } from "@/components/questions/QuestionsSection";
import { StructuredData } from "@/components/seo/StructuredData";
import { TrustSection } from "@/components/trust/TrustSection";

/** A home em seis capítulos, com a nuvem de pontos como fio condutor. */
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SectionSpy />
      <SiteHeader />
      <main>
        <CompanyProfileProvider>
          <OpenModuleProvider>
            <Hero />
            <QuestionsSection />
            <DaySection />
            <ModulesSection />
            <TrustSection />
            <DemoSection />
            <ProfileBar />
          </OpenModuleProvider>
        </CompanyProfileProvider>
      </main>
      <SiteFooter />
      <Cloud />
      <StructuredData />
      <LiveType />
    </>
  );
}
