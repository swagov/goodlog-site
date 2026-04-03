import { globalCss } from "./styles/globalCss";
import { ComparisonSection } from "./sections/ComparisonSection";
import { ContactSection } from "./sections/ContactSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { LegalSection } from "./sections/LegalSection";
import { MockupSection } from "./sections/MockupSection";
import { NavBar } from "./sections/NavBar";
import { PricingSection } from "./sections/PricingSection";
import { ProblemSection } from "./sections/ProblemSection";
import { SchoolsSection } from "./sections/SchoolsSection";
import { TrustSection } from "./sections/TrustSection";
import { WaitlistSection } from "./sections/WaitlistSection";

export default function GoodLog() {
  return (
    <>
      <style>{globalCss}</style>
      <NavBar />
      <HeroSection />
      <TrustSection />
      <MockupSection />
      <ProblemSection />
      <HowItWorksSection />
      <FeaturesSection />
      <ComparisonSection />
      <SchoolsSection />
      <PricingSection />
      <WaitlistSection />
      <ContactSection />
      <LegalSection />
      <FooterSection />
    </>
  );
}
