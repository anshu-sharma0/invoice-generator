import { FaqSection } from "./FaqSection";
import { FeaturesSection } from "./FeaturesSection";
import { FinalCtaSection } from "./FinalCtaSection";
import { HeroSection } from "./HeroSection";
import { NavBar } from "./NavBar";
import { PricingSection } from "./PricingSection";

export default function LandingPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <NavBar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <FinalCtaSection />
        <FaqSection />
      </main>
    </div>
  );
}
