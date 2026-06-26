import { ProgramCatalog } from "../../components/summer/ProgramCatalog";
import { SummerHero } from "../../components/summer/SummerHero";
import "./SummerLandingPage.css";

export function SummerLandingPage() {
  return (
    <main className="summerLanding">
      <SummerHero />
      <ProgramCatalog />
    </main>
  );
}
