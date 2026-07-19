import { FAQSection } from "./components/FAQSection/FAQSection";
import { FinalCTASection } from "./components/FinalCTASection/FinalCTASection";
import { Hero } from "./components/Hero/Hero";
import { ProgramCatalog } from "./components/ProgramCatalog/ProgramCatalog";
import { RegularProgramsSection } from "./components/RegularProgramsSection/RegularProgramsSection";
import { SummerScheduleSection } from "./components/SummerScheduleSection/SummerScheduleSection";
import "./SummerLandingPage.css";

export function SummerLandingPage() {
  return (
    <main className="summerLanding">
      <Hero />
      <ProgramCatalog />
      <SummerScheduleSection />
      <RegularProgramsSection />
      <FAQSection />
      <FinalCTASection />
    </main>
  );
}
