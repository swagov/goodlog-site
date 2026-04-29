import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { HOW_IT_WORKS_STEPS } from "../data/content";

const STEP_ACCENT = { color: "var(--brand-green)", wash: "var(--brand-green-soft)" };
const HOW_IT_WORKS_BACKGROUND = "/assets/how-it-works/how-it-works-relief-drive-cutout.png";

export const HowItWorksSection = () => (
  <section id="product" className="sect how-it-works-section">
    <div className="how-shell">
      <Reveal className="how-story-reveal">
        <div
          className="how-story glass-panel"
          style={{
            padding: "34px 30px",
            borderRadius: 28,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="how-story-content">
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-22% auto auto -8%",
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(62,206,93,.2), transparent 68%)",
              pointerEvents: "none",
            }}
          />
          <p
            className="section-eyebrow"
            style={{
              fontFamily: FONTS.text,
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: 1.8,
              color: "var(--brand-ink-soft)",
              fontWeight: 600,
              marginBottom: 14,
              position: "relative",
            }}
          >
            How It Works
          </p>
          <h2
            className="section-title"
            style={{
              fontFamily: FONTS.display,
              fontSize: 40,
              fontWeight: 600,
              letterSpacing: -1.5,
              lineHeight: 1.08,
              maxWidth: 520,
              marginBottom: 18,
              position: "relative",
            }}
          >
            From scattered activities to a <span className="brand-gradient-accent">verified portfolio.</span>
          </h2>
          <p
            className="section-lead"
            style={{
              fontFamily: FONTS.text,
              fontSize: 15.5,
              lineHeight: 1.68,
              letterSpacing: -0.15,
              color: "var(--brand-ink-soft)",
              maxWidth: 480,
              marginBottom: 26,
              position: "relative",
            }}
          >
            GoodLog turns the whole student journey into one clean flow, from discovering the right opportunity to presenting real, structured proof when it matters.
          </p>
          </div>
          <div className="how-story-scene" aria-hidden="true">
            <div className="how-story-scene-glow" />
            <img
              src={HOW_IT_WORKS_BACKGROUND}
              alt=""
              loading="lazy"
              decoding="async"
              className="how-story-scene-image"
            />
          </div>
        </div>
      </Reveal>
      <div className="how-grid">
        {HOW_IT_WORKS_STEPS.map((step, index) => (
          <Reveal key={step.number} delay={0.08 * index} className="how-card-reveal">
            {(() => {
              const accent = STEP_ACCENT;

              return (
            <article
              className="how-card section-card"
              style={{
                padding: "22px 20px 20px",
                borderRadius: 22,
                border: "1px solid rgba(255,255,255,.42)",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,.34), rgba(255,255,255,.18))",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                minHeight: 0,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <span className="how-card-number" aria-hidden="true">
                {step.number}
              </span>
              <div className="how-card-top">
                <span className="how-card-step" style={{ color: accent.color, background: accent.wash, borderColor: accent.wash }}>
                  {step.number}
                </span>
                <div className="card-icon how-card-icon" style={{ color: accent.color }}>
                  {step.icon}
                </div>
              </div>
              <div
                className="card-title"
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 24,
                  fontWeight: 600,
                  color: "#0f1d17",
                  marginBottom: 8,
                  letterSpacing: -0.56,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {step.title}
              </div>
              <p
                className="card-copy"
                style={{
                  fontFamily: FONTS.text,
                  fontSize: 14.25,
                  color: "var(--brand-ink-soft)",
                  lineHeight: 1.56,
                  letterSpacing: -0.13,
                  maxWidth: 244,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {step.description}
              </p>
            </article>
              );
            })()}
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
