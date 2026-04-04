import { Reveal } from "../components/Reveal";
import { ICONS } from "../components/icons";
import { FONTS } from "../constants/fonts";
import { PROBLEM_POINTS } from "../data/content";

export const ProblemSection = () => (
  <section className="glass-section" style={{ borderTop: "1px solid rgba(255,255,255,.24)", borderBottom: "1px solid rgba(255,255,255,.24)" }}>
    <div className="sect">
      <Reveal>
        <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "#166534", fontWeight: 600, marginBottom: 14 }}>
          The Problem
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 40, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 580, marginBottom: 20 }}>
          Students do meaningful work. Most of it <span style={{ color: "#bbb" }}>disappears.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="section-lead" style={{ fontFamily: FONTS.text, fontSize: 16.5, lineHeight: 1.65, color: "#777", maxWidth: 520, marginBottom: 44, letterSpacing: -0.15 }}>
          Volunteering hours, CAS reflections, leadership roles, project outcomes — scattered across notes,
          screenshots, chats, and memory.
        </p>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 12 }}>
        {PROBLEM_POINTS.map((point, index) => (
          <Reveal key={point} delay={0.08 * index}>
            <div
              className="section-card"
              style={{
                padding: "18px 20px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,.34)",
                background: "rgba(255,255,255,.22)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
              }}
            >
              <div style={{ color: "#dc2626", marginTop: 1, flexShrink: 0 }}>{ICONS.close}</div>
              <span className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 14, color: "#555", lineHeight: 1.5, letterSpacing: -0.1 }}>
                {point}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
