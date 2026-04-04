import { Reveal } from "../components/Reveal";
import { ICONS } from "../components/icons";
import { FONTS } from "../constants/fonts";
import { WITH_GOODLOG, WITHOUT_GOODLOG } from "../data/content";

export const ComparisonSection = () => (
  <section className="sect">
    <Reveal>
      <p className="section-eyebrow" style={{ fontFamily: FONTS.text, fontSize: 11, textTransform: "uppercase", letterSpacing: 1.6, color: "#166534", fontWeight: 600, marginBottom: 14 }}>
        Why It Matters
      </p>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="section-title" style={{ fontFamily: FONTS.display, fontSize: 40, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 520, marginBottom: 52 }}>
        The difference between trying and <span style={{ color: "#166534" }}>presenting.</span>
      </h2>
    </Reveal>
    <div className="cg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <Reveal>
        <div className="section-card" style={{ padding: "32px 28px", borderRadius: 18, border: "1px solid rgba(255,255,255,.36)", background: "rgba(255,255,255,.22)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)" }}>
          <div className="card-title" style={{ fontFamily: FONTS.display, fontSize: 14, fontWeight: 600, color: "#dc2626", marginBottom: 22 }}>
            Without GoodLog
          </div>
          {WITHOUT_GOODLOG.map((item) => (
            <div key={item} style={{ display: "flex", gap: 9, marginBottom: 12, alignItems: "flex-start" }}>
              <div style={{ color: "#e5e5e5", marginTop: 2 }}>{ICONS.close}</div>
              <span className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 13.5, color: "#999", lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="section-card" style={{ padding: "32px 28px", borderRadius: 18, border: "1px solid rgba(111,251,190,.26)", background: "rgba(196,255,229,.16)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)" }}>
          <div className="card-title" style={{ fontFamily: FONTS.display, fontSize: 14, fontWeight: 600, color: "#166534", marginBottom: 22 }}>
            With GoodLog
          </div>
          {WITH_GOODLOG.map((item) => (
            <div key={item} style={{ display: "flex", gap: 9, marginBottom: 12, alignItems: "flex-start" }}>
              <div style={{ color: "#166534", marginTop: 1 }}>{ICONS.check}</div>
              <span className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 13.5, color: "#444", lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
