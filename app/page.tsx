import { CompanyProfileProvider } from "@/components/company/CompanyProfile";
import { DaySection } from "@/components/day/DaySection";
import { DemoSection } from "@/components/demo/DemoSection";
import { DifferenceSection } from "@/components/difference/DifferenceSection";
import { FaqSection } from "@/components/faq/FaqSection";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { SiteHeader } from "@/components/header/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { Marquee } from "@/components/marquee/Marquee";
import { Cursor } from "@/components/motion/Cursor";
import { LiveType } from "@/components/motion/LiveType";
import { ScrollStory } from "@/components/motion/ScrollStory";
import { ScrollProgress } from "@/components/nav/ScrollProgress";
import { SectionSpy } from "@/components/nav/SectionSpy";
import { ModulesSection } from "@/components/modules/ModulesSection";
import { OpenModuleProvider } from "@/components/modules/OpenModule";
import { RolloutSection } from "@/components/rollout/RolloutSection";
import { ScreensSection } from "@/components/screens/ScreensSection";
import { SecuritySection } from "@/components/security/SecuritySection";
import { StructuredData } from "@/components/seo/StructuredData";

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
            <Marquee />
            <DaySection />
            <ScreensSection />
            <DifferenceSection />
            <ModulesSection />
            <SecuritySection />
            <RolloutSection />
            <FaqSection />
            <DemoSection />
          </OpenModuleProvider>
        </CompanyProfileProvider>
      </main>
      <SiteFooter />
      <StructuredData />
      <ScrollStory />
      <LiveType />
      <Cursor />
    </>
  );
}
