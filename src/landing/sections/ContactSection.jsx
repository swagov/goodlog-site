import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";

const contactCards = [
  {
    id: "contact",
    title: "General Inquiries",
    description:
      "Questions about launch timing, student onboarding, partnerships, or product access.",
    actionLabel: SITE_CONFIG.contactEmail,
    href: `mailto:${SITE_CONFIG.contactEmail}?subject=GoodLog%20Inquiry`,
  },
  {
    id: "careers",
    title: "School Pilots & Partnerships",
    description:
      "For schools, CAS coordinators, NGOs, and ecosystem partners exploring a structured pilot.",
    actionLabel: SITE_CONFIG.schoolPilotEmail,
    href: `mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20School%20Pilot`,
  },
];

export const ContactSection = () => (
  <section className="sect contact-section" style={{ paddingTop: 80 }}>
    <div className="contact-shell">
      <div className="contact-copy">
        <Reveal>
          <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "var(--brand-ink-soft)", fontWeight: 600, marginBottom: 14 }}>
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 38, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 620, marginBottom: 18 }}>
            Ready to talk to a human? <span className="brand-gradient-accent">So are we.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="section-lead" style={{ fontFamily: FONTS.text, fontSize: 16, lineHeight: 1.65, color: "var(--brand-ink-soft)", maxWidth: 520, marginBottom: 0 }}>
            GoodLog is designed to launch with real school operations in mind, so every inquiry route below is wired to
            a meaningful next step instead of a dead-end footer link.
          </p>
        </Reveal>
      </div>

      <div className="pg contact-card-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 18 }}>
        {contactCards.map((card, index) => (
          <Reveal key={card.title} delay={0.08 * index}>
            <div id={card.id} className="glass-panel section-card contact-card" style={{ padding: 26, borderRadius: 24, height: "100%" }}>
              <div className="contact-card-body">
                <div className="card-title" style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: "#102119", letterSpacing: -0.5 }}>
                  {card.title}
                </div>
                <p className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 14, lineHeight: 1.6, color: "var(--brand-ink-soft)", marginBottom: 0 }}>
                  {card.description}
                </p>
              </div>
              <a href={card.href} className="bs contact-card-action">
                {card.actionLabel}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
