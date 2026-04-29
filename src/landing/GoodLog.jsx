import { Suspense, lazy } from "react";
import { globalCss } from "./styles/globalCss";
import { CookieNotice } from "./components/CookieNotice";
import { DeferredSection } from "./components/DeferredSection";
import { ProblemSolutionBridge } from "./components/ProblemSolutionBridge";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { NavBar } from "./sections/NavBar";
import { ProblemSection } from "./sections/ProblemSection";

const FeaturesSection = lazy(() => import("./sections/FeaturesSection").then((module) => ({ default: module.FeaturesSection })));
const ComparisonSection = lazy(() => import("./sections/ComparisonSection").then((module) => ({ default: module.ComparisonSection })));
const SchoolsSection = lazy(() => import("./sections/SchoolsSection").then((module) => ({ default: module.SchoolsSection })));
const PricingSection = lazy(() => import("./sections/PricingSection").then((module) => ({ default: module.PricingSection })));
const WaitlistSection = lazy(() => import("./sections/WaitlistSection").then((module) => ({ default: module.WaitlistSection })));
const ContactSection = lazy(() => import("./sections/ContactSection").then((module) => ({ default: module.ContactSection })));
const LegalSection = lazy(() => import("./sections/LegalSection").then((module) => ({ default: module.LegalSection })));
const FooterSection = lazy(() => import("./sections/FooterSection").then((module) => ({ default: module.FooterSection })));

export default function GoodLog() {
  return (
    <>
      <style>{globalCss}</style>
      <NavBar />
      <main className="landing-shell">
        <div className="landing-band landing-band-intro">
          <HeroSection />
          <CookieNotice />
          <div className="flow-step flow-step-problem">
            <ProblemSection />
          </div>
          <div className="flow-step flow-step-bridge">
            <ProblemSolutionBridge />
          </div>
          <div className="flow-step flow-step-how">
            <HowItWorksSection />
          </div>
          <div className="flow-step flow-step-features">
            <DeferredSection placeholderHeight="1040px" rootMargin="220px 0px">
              <Suspense fallback={null}>
                <FeaturesSection />
              </Suspense>
            </DeferredSection>
          </div>
        </div>

      <div className="landing-band landing-band-story">
          <DeferredSection className="flow-step flow-step-comparison" placeholderHeight="420px">
            <Suspense fallback={null}>
              <ComparisonSection />
            </Suspense>
          </DeferredSection>
        </div>

        <div className="landing-band landing-band-dark">
          <DeferredSection placeholderHeight="980px">
            <Suspense fallback={null}>
              <SchoolsSection />
            </Suspense>
          </DeferredSection>
        </div>

      <div className="landing-band landing-band-story">
          <DeferredSection className="flow-step flow-step-pricing" placeholderHeight="920px">
            <Suspense fallback={null}>
              <PricingSection />
            </Suspense>
          </DeferredSection>
          <DeferredSection className="flow-step flow-step-waitlist" placeholderHeight="620px">
            <Suspense fallback={null}>
              <WaitlistSection />
            </Suspense>
          </DeferredSection>
          <DeferredSection className="flow-step flow-step-contact" placeholderHeight="660px">
            <Suspense fallback={null}>
              <ContactSection />
            </Suspense>
          </DeferredSection>
          <DeferredSection className="flow-step flow-step-legal" placeholderHeight="560px">
            <Suspense fallback={null}>
              <LegalSection />
            </Suspense>
          </DeferredSection>
          <DeferredSection className="flow-step flow-step-footer" placeholderHeight="320px">
            <Suspense fallback={null}>
              <FooterSection />
            </Suspense>
          </DeferredSection>
        </div>
      </main>
    </>
  );
}
