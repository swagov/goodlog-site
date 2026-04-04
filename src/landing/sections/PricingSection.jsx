import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";

const pricingCards = [
  {
    title: "Students",
    price: "Free",
    description:
      "A personal portfolio for extracurriculars, CAS tracking, reflections, and evidence collection.",
    bullets: [
      "Opportunity discovery",
      "Activity logging and evidence uploads",
      "Portfolio timeline and export prep",
      "AI-assisted reflection support",
    ],
    ctaLabel: "Join Waitlist",
    href: "#waitlist",
  },
  {
    title: "Schools & Partners",
    price: "Custom",
    description:
      "Institutional reporting, verification workflows, and school pilots tailored to IB and student-impact programs.",
    bullets: [
      "Verification workflows",
      "Operational dashboards",
      "IB/CAS reporting support",
      "Partner and pilot onboarding",
    ],
    ctaLabel: "Book a Pilot Call",
    href: `mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20School%20Pilot`,
  },
];

export const PricingSection = () => (
  <section id="pricing" className="sect">
    <Reveal>
      <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "#166534", fontWeight: 600, marginBottom: 14 }}>
        Pricing
      </p>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 40, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 580, marginBottom: 18 }}>
        Clear pricing for launch. <span style={{ color: "#166534" }}>No guesswork.</span>
      </h2>
    </Reveal>
    <Reveal delay={0.15}>
      <p className="section-lead" style={{ fontFamily: FONTS.text, fontSize: 16, lineHeight: 1.65, color: "#667d73", maxWidth: 560, marginBottom: 40 }}>
        Students start free. Schools and ecosystem partners onboard through a guided pilot so reporting, permissions,
        and workflows fit the program from day one.
      </p>
    </Reveal>
    <div className="pg" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 18 }}>
      {pricingCards.map((card, index) => (
        <Reveal key={card.title} delay={0.08 * index}>
          <div className="glass-panel section-card" style={{ padding: 28, borderRadius: 24, height: "100%" }}>
            <div style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.2, color: "#6c8077", fontWeight: 700, marginBottom: 10 }}>
              {card.title}
            </div>
            <div style={{ fontFamily: FONTS.display, fontSize: 42, fontWeight: 700, color: "#102119", letterSpacing: -1.6, marginBottom: 10 }}>
              {card.price}
            </div>
            <p className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 14, lineHeight: 1.6, color: "#667d73", marginBottom: 22 }}>
              {card.description}
            </p>
            <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
              {card.bullets.map((bullet) => (
                <div key={bullet} className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 13.5, color: "#203129" }}>
                  {bullet}
                </div>
              ))}
            </div>
            <a href={card.href} className={card.price === "Free" ? "bp" : "bs"} style={{ width: "100%", justifyContent: "center" }}>
              {card.ctaLabel}
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
