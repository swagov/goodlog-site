import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";

const legalCards = [
  {
    id: "privacy",
    title: "Privacy",
    description:
      "Student and school data should be collected minimally, processed transparently, and retained with clear accountability.",
  },
  {
    id: "terms",
    title: "Terms",
    description:
      "Platform access, school pilots, and partner workflows should be governed by explicit product and use terms before rollout.",
  },
  {
    id: "security",
    title: "Security",
    description:
      "Production launch should include role-based access, secure integrations, auditability, and managed secrets through environment configuration.",
  },
];

export const LegalSection = () => (
  <section className="sect" style={{ paddingTop: 60 }}>
    <Reveal>
      <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "#166534", fontWeight: 600, marginBottom: 14 }}>
        Legal & Launch Readiness
      </p>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 600, letterSpacing: -1.3, lineHeight: 1.12, maxWidth: 720, marginBottom: 18 }}>
        The launch surface is ready. The formal policies still need final legal review.
      </h2>
    </Reveal>
    <Reveal delay={0.15}>
      <p className="section-lead" style={{ fontFamily: FONTS.text, fontSize: 15, lineHeight: 1.65, color: "#667d73", maxWidth: 700, marginBottom: 30 }}>
        Rather than shipping fake policy links, this version exposes the operating intent clearly and routes legal
        requests to a real contact channel until final policy documents are published.
      </p>
    </Reveal>
    <div className="lggrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 18 }}>
      {legalCards.map((card, index) => (
        <Reveal key={card.id} delay={0.08 * index}>
          <div id={card.id} className="glass-panel-soft section-card" style={{ padding: 24, borderRadius: 22, height: "100%" }}>
            <div className="card-title" style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, color: "#102119", marginBottom: 10 }}>
              {card.title}
            </div>
            <p className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 14, lineHeight: 1.6, color: "#667d73", marginBottom: 18 }}>
              {card.description}
            </p>
            <a href={`mailto:${SITE_CONFIG.privacyEmail}?subject=GoodLog%20${encodeURIComponent(card.title)}%20Request`} className="bs">
              Contact Legal
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
