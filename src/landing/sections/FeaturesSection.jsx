import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { useInView } from "../hooks/useInView";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const FEATURE_COLLAGE_ITEMS = [
  {
    id: "discovery",
    src: "/assets/features-collage/opportunity-discovery-cropped.png",
    alt: "Opportunity Discovery feature card",
    layoutClass: "features-collage-spot-discovery",
    tiltClass: "features-collage-tilt-discovery",
    imageClassName: "features-collage-image-discovery",
    shadow: "0 28px 64px rgba(55, 110, 78, 0.18), 0 16px 34px rgba(16, 33, 25, 0.08)",
    delay: 0.02,
    floatDuration: 15.5,
    floatDelay: -2.2,
  },
  {
    id: "logging",
    src: "/assets/features-collage/smart-activity-logging-cropped.png",
    alt: "Smart Activity Logging feature card",
    layoutClass: "features-collage-spot-logging",
    tiltClass: "features-collage-tilt-logging",
    imageClassName: "features-collage-image-logging",
    shadow: "0 30px 62px rgba(63, 116, 185, 0.16), 0 16px 34px rgba(18, 43, 76, 0.08)",
    delay: 0.08,
    floatDuration: 16.8,
    floatDelay: -5.4,
  },
  {
    id: "verification",
    src: "/assets/features-collage/verification-and-proof-cropped.png",
    alt: "Verification and Proof feature card",
    layoutClass: "features-collage-spot-verification",
    tiltClass: "features-collage-tilt-verification",
    imageClassName: "features-collage-image-verification",
    shadow: "0 28px 60px rgba(124, 92, 192, 0.17), 0 16px 34px rgba(41, 32, 66, 0.08)",
    delay: 0.12,
    floatDuration: 14.8,
    floatDelay: -3.1,
  },
  {
    id: "portfolio",
    src: "/assets/features-collage/portfolio-builder-cropped.png",
    alt: "Portfolio Builder feature card",
    layoutClass: "features-collage-spot-portfolio",
    tiltClass: "features-collage-tilt-portfolio",
    imageClassName: "features-collage-image-portfolio",
    shadow: "0 32px 68px rgba(83, 134, 96, 0.2), 0 18px 38px rgba(16, 33, 25, 0.08)",
    delay: 0.16,
    floatDuration: 17.2,
    floatDelay: -6.6,
  },
  {
    id: "ai",
    src: "/assets/features-collage/ai-powered-assistance-cropped.png",
    alt: "AI-powered assistance feature card",
    layoutClass: "features-collage-spot-ai",
    tiltClass: "features-collage-tilt-ai",
    imageClassName: "features-collage-image-ai",
    shadow: "0 30px 66px rgba(63, 121, 192, 0.17), 0 18px 36px rgba(21, 46, 78, 0.08)",
    delay: 0.2,
    floatDuration: 16.1,
    floatDelay: -8.2,
  },
  {
    id: "timeline",
    src: "/assets/features-collage/growth-timeline-cropped.png",
    alt: "Growth Timeline feature card",
    layoutClass: "features-collage-spot-timeline",
    tiltClass: "features-collage-tilt-timeline",
    imageClassName: "features-collage-image-timeline",
    shadow: "0 28px 62px rgba(145, 112, 220, 0.18), 0 16px 34px rgba(52, 38, 88, 0.08)",
    delay: 0.1,
    floatDuration: 15.9,
    floatDelay: -4.8,
  },
];

export const FeaturesSection = () => {
  const [collageRef, isCollageVisible] = useInView({ threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="features" className="glass-section features-section">
      <div className="sect">
        <div className="features-header">
          <Reveal>
            <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "var(--brand-ink-soft)", fontWeight: 600, marginBottom: 14 }}>
              Features
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 600, letterSpacing: -1.7, lineHeight: 1.04, maxWidth: 640, marginBottom: 18 }}>
              Everything you need to build your <span className="brand-gradient-accent">impact story.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p
              className="section-lead"
              style={{
                fontFamily: FONTS.text,
                fontSize: 16,
                lineHeight: 1.68,
                letterSpacing: -0.15,
                color: "var(--brand-ink-soft)",
                maxWidth: 620,
                marginBottom: 0,
              }}
            >
              Discover opportunities, log real activity, verify proof, shape a stronger portfolio, and see progress compound over time in one connected system.
            </p>
          </Reveal>
        </div>

        <div ref={collageRef} className="features-collage-shell">
          <div className="features-collage-canvas" aria-label="GoodLog feature collage">
            {FEATURE_COLLAGE_ITEMS.map((item, index) => {
              const sequenceDelay = 0.06 + index * 0.1;

              return (
                <div
                  key={item.id}
                  className={`features-collage-spot features-collage-sequence-stage ${item.layoutClass}`}
                  style={{
                    opacity: isCollageVisible ? 1 : 0,
                    transform: prefersReducedMotion
                      ? "translate3d(0,0,0)"
                      : isCollageVisible
                        ? "translate3d(0,0,0) scale(1)"
                        : "translate3d(0,34px,0) scale(0.975)",
                    filter: prefersReducedMotion ? "none" : isCollageVisible ? "blur(0px)" : "blur(14px)",
                    willChange: "opacity, transform, filter",
                    transition: prefersReducedMotion
                      ? "opacity .24s ease-out"
                      : `opacity .88s cubic-bezier(.22,1,.36,1) ${sequenceDelay}s, transform .88s cubic-bezier(.22,1,.36,1) ${sequenceDelay}s, filter .88s cubic-bezier(.22,1,.36,1) ${sequenceDelay}s`,
                  }}
                >
                  <div className={`features-collage-tilt ${item.tiltClass}`}>
                    <figure
                      className="features-collage-card"
                      style={{
                        "--features-float-duration": `${item.floatDuration}s`,
                        "--features-float-delay": `${item.floatDelay}s`,
                        "--features-card-shadow": item.shadow,
                      }}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="eager"
                        decoding="async"
                        className={`features-collage-image ${item.imageClassName}`}
                      />
                    </figure>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
