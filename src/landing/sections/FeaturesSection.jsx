import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { FEATURE_CARDS } from "../data/content";

export const FeaturesSection = () => (
  <section id="features" className="glass-section" style={{ borderTop: "1px solid rgba(255,255,255,.24)", borderBottom: "1px solid rgba(255,255,255,.24)" }}>
    <div className="sect">
      <Reveal>
        <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "#166534", fontWeight: 600, marginBottom: 14 }}>
          Features
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 40, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 480, marginBottom: 52 }}>
          Built for how students actually work.
        </h2>
      </Reveal>
      <div className="fg" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {FEATURE_CARDS.map((feature, index) => (
          <Reveal key={feature.title} delay={0.06 * index}>
            <div
              className="section-card"
              style={{
                padding: "28px 24px",
                borderRadius: 18,
                border: "1px solid rgba(255,255,255,.38)",
                background: "rgba(255,255,255,.22)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                height: "100%",
                transition: "all .3s",
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = "rgba(255,255,255,.32)";
                event.currentTarget.style.borderColor = "rgba(111,251,190,.34)";
                event.currentTarget.style.boxShadow = "0 18px 34px rgba(22,101,52,.10)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = "rgba(255,255,255,.22)";
                event.currentTarget.style.borderColor = "rgba(255,255,255,.38)";
                event.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="card-icon" style={{ color: "#166534", marginBottom: 14 }}>{feature.icon}</div>
              <div className="card-title" style={{ fontFamily: FONTS.display, fontSize: 15.5, fontWeight: 600, color: "#111", marginBottom: 7, letterSpacing: -0.2 }}>
                {feature.title}
              </div>
                  <p className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 13.5, color: "#667d73", lineHeight: 1.55, letterSpacing: -0.1 }}>
                    {feature.description}
                  </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
