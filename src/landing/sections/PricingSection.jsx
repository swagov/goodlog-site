import { motion } from "framer-motion";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";

const PRICING_CARDS = [
  {
    id: "student",
    alt: "GoodLog free student pricing card with portfolio dashboard preview",
    href: "#waitlist",
    className: "pricing-reference-card-student",
    ctaClassName: "pricing-reference-cta-student",
    ctaLabel: "Create your free portfolio",
    ctaMeta: "No credit card required",
    src: "/assets/pricing/pricing-student-reference-v2.png",
  },
  {
    id: "school",
    alt: "GoodLog school and partner pricing card with institutional dashboard preview",
    href: `mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20School%20Pilot`,
    className: "pricing-reference-card-school",
    ctaClassName: "pricing-reference-cta-school",
    ctaLabel: "Explore school solutions",
    ctaMeta: "Book a pilot call",
    src: "/assets/pricing/pricing-school-reference-v2.png",
  },
];

function PricingReferenceCard({ alt, className, ctaClassName, ctaLabel, ctaMeta, href, src }) {
  return (
    <article className={`pricing-reference-card ${className}`}>
      <motion.div
        className="pricing-reference-visual"
        whileHover={{ y: -6, scale: 1.006 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={src}
          alt={alt}
          className="pricing-reference-image"
          loading="eager"
          decoding="async"
        />
      </motion.div>

      <motion.a
        href={href}
        className={`pricing-reference-cta ${ctaClassName}`}
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="pricing-reference-cta-copy">
          <strong>{ctaLabel}</strong>
          <small>{ctaMeta}</small>
        </span>
        <span className="pricing-reference-cta-arrow" aria-hidden="true">
          →
        </span>
      </motion.a>
    </article>
  );
}

export const PricingSection = () => (
  <section id="pricing" className="sect pricing-access-section">
    <Reveal>
      <div className="pricing-access-intro pricing-access-intro-minimal">
        <p
          className="section-eyebrow"
          style={{
            fontFamily: FONTS.text,
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: 1.6,
            color: "var(--brand-ink-soft)",
            fontWeight: 600,
            marginBottom: 14,
          }}
        >
          Pricing
        </p>
        <h2
          className="section-title"
          style={{
            fontFamily: FONTS.display,
            fontSize: 38,
            fontWeight: 600,
            letterSpacing: -1.5,
            lineHeight: 1.08,
            maxWidth: 760,
            margin: "0 auto 14px",
          }}
        >
          Start free as a student. <span className="brand-gradient-accent">Scale with your school.</span>
        </h2>
        <p
          className="section-lead"
          style={{
            fontFamily: FONTS.text,
            fontSize: 15,
            lineHeight: 1.6,
            color: "var(--brand-ink-soft)",
            maxWidth: 520,
            margin: "0 auto",
          }}
        >
          Two clear entry points: one for students building their portfolio, one for institutions running impact at scale.
        </p>
      </div>
    </Reveal>
    <div className="pricing-access-grid pricing-reference-grid">
      {PRICING_CARDS.map((card, index) => (
        <Reveal key={card.id} delay={0.08 + index * 0.06}>
          <PricingReferenceCard {...card} />
        </Reveal>
      ))}
    </div>
  </section>
);
