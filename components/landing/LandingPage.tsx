import { FaqSection } from "./FaqSection";
import { FeaturesSection } from "./FeaturesSection";
import { FinalCtaSection } from "./FinalCtaSection";
import Footer from "./Footer";
import { HeroSection } from "./HeroSection";
import { NavBar } from "./NavBar";
import { PricingSection } from "./PricingSection";

export default function LandingPage(): JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <div className="landing-light-theme min-h-screen bg-bg-primary text-text-primary">
      <NavBar />
      <main>
        <HeroSection />
        <FeaturesSection />
        {/* <PricingSection /> */}
        <FinalCtaSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
