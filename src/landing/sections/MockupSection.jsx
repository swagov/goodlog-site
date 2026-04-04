import { DashboardMockup } from "../components/DashboardMockup";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { MOBILE_PORTFOLIO_CATEGORIES } from "../data/content";

export const MockupSection = () => (
  <Reveal>
    <div id="students" className="mockup-stage" style={{ padding: "0 24px 100px", maxWidth: 1140, margin: "0 auto" }}>
      <div className="dm">
        <DashboardMockup />
      </div>
      <div className="mm" style={{ display: "none" }}>
        <div
          className="glass-panel mobile-mockup-card"
          style={{
            width: 280,
            margin: "0 auto",
            padding: 20,
            background: "rgba(255,255,255,.28)",
            borderRadius: 20,
            border: "1px solid rgba(255,255,255,.44)",
            boxShadow: "0 20px 60px rgba(66,84,77,.10)",
          }}
        >
          <div className="mobile-mockup-title" style={{ fontFamily: FONTS.display, fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Your Portfolio</div>
          <div className="mobile-mockup-meta" style={{ fontFamily: FONTS.text, fontSize: 12, color: "#888", marginBottom: 14 }}>24 activities · 142 hours</div>
          {MOBILE_PORTFOLIO_CATEGORIES.map((category, index) => (
            <div
              key={category.label}
              className="mobile-mockup-row"
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "9px 0",
                borderBottom: index < MOBILE_PORTFOLIO_CATEGORIES.length - 1 ? "1px solid rgba(0,0,0,.04)" : "none",
                fontFamily: FONTS.text,
                fontSize: 13,
              }}
            >
              <span style={{ color: "#333" }}>{category.label}</span>
              <span style={{ color: "#166534", fontWeight: 500 }}>{category.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </Reveal>
);
