import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { HOW_IT_WORKS_STEPS } from "../data/content";

export const HowItWorksSection = () => (
  <section id="product" className="sect">
    <Reveal>
      <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "#166534", fontWeight: 600, marginBottom: 14 }}>
        How It Works
      </p>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 40, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 540, marginBottom: 52 }}>
        From scattered activities to a <span style={{ color: "#166534" }}>verified portfolio.</span>
      </h2>
    </Reveal>
    <div className="sg" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
      {HOW_IT_WORKS_STEPS.map((step, index) => (
        <Reveal key={step.number} delay={0.08 * index}>
          <div
            className="section-card"
            style={{
              padding: "28px 22px",
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,.38)",
              background: "rgba(255,255,255,.22)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              height: "100%",
              transition: "border-color .3s, box-shadow .3s",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.borderColor = "rgba(111,251,190,.34)";
              event.currentTarget.style.boxShadow = "0 18px 34px rgba(22,101,52,.10)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.borderColor = "rgba(255,255,255,.38)";
              event.currentTarget.style.boxShadow = "none";
            }}
          >
            <div className="card-icon" style={{ color: "#166534", marginBottom: 14 }}>{step.icon}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10.5, color: "#ccc", letterSpacing: 1, marginBottom: 6 }}>
              {step.number}
            </div>
            <div className="card-title" style={{ fontFamily: FONTS.display, fontSize: 17, fontWeight: 600, color: "#111", marginBottom: 8, letterSpacing: -0.3 }}>
              {step.title}
            </div>
            <p className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 13.5, color: "#667d73", lineHeight: 1.55, letterSpacing: -0.1 }}>
              {step.description}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
