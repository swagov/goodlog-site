import { DashboardMockup } from "../components/DashboardMockup";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import {
  DASHBOARD_ACTIVITY_ITEMS,
  DASHBOARD_METRICS,
  MOBILE_PORTFOLIO_CATEGORIES,
} from "../data/content";

export const MockupSection = () => (
  <Reveal>
    <div
      id="students"
      className="mockup-stage"
      style={{ padding: "0 var(--layout-gutter) 100px", maxWidth: "var(--layout-max-width)", margin: "0 auto" }}
    >
      <div className="dm">
        <DashboardMockup />
      </div>
      <div className="mm" style={{ display: "none" }}>
        <div
          className="glass-panel mobile-mockup-card"
          style={{
            width: 280,
            margin: "0 auto",
            padding: 0,
            background: "rgba(255,255,255,.28)",
            borderRadius: 20,
            border: "1px solid rgba(255,255,255,.44)",
            boxShadow: "0 20px 60px rgba(66,84,77,.10)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 14px",
              borderBottom: "1px solid rgba(255,255,255,.42)",
              background: "rgba(255,255,255,.16)",
            }}
          >
            <div style={{ display: "flex", gap: 5 }}>
              {["#ff5f57", "#ffbd2e", "#28c840"].map((color) => (
                <div key={color} style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              ))}
            </div>
            <div
              style={{
                flex: 1,
                textAlign: "center",
                fontFamily: FONTS.mono,
                fontSize: 10.5,
                color: "var(--brand-ink-soft)",
              }}
            >
              goodlog.app/dashboard
            </div>
          </div>

          <div style={{ padding: 16 }}>
            <div className="mobile-mockup-title" style={{ fontFamily: FONTS.display, fontSize: 15, fontWeight: 600, marginBottom: 4 }}>
              Your Portfolio
            </div>
            <div className="mobile-mockup-meta" style={{ fontFamily: FONTS.text, fontSize: 12, color: "var(--brand-ink-soft)", marginBottom: 14 }}>
              24 activities · 142 hours · school-ready
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8, marginBottom: 12 }}>
              {DASHBOARD_METRICS.slice(0, 2).map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    padding: 10,
                    borderRadius: 14,
                    border: "1px solid rgba(255,255,255,.4)",
                    background: "rgba(255,255,255,.22)",
                  }}
                >
                  <div style={{ fontFamily: FONTS.text, fontSize: 10, color: "var(--brand-ink-soft)", textTransform: "uppercase", letterSpacing: 0.6 }}>
                    {metric.label}
                  </div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, color: "#102119", marginTop: 3 }}>
                    {metric.value}
                  </div>
                  <div style={{ fontFamily: FONTS.text, fontSize: 10.5, color: "var(--brand-blue)", marginTop: 2, fontWeight: 500 }}>
                    {metric.caption}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 10 }}>
              {DASHBOARD_ACTIVITY_ITEMS.slice(0, 2).map((activity) => (
                <div
                  key={activity.title}
                  className="mobile-mockup-row"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 0",
                    borderBottom: "1px solid rgba(0,0,0,.05)",
                    fontFamily: FONTS.text,
                    fontSize: 12.5,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: "var(--brand-ink)", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {activity.title}
                    </div>
                    <div style={{ color: "var(--brand-ink-soft)", fontSize: 11, marginTop: 2 }}>
                      {activity.tag}
                    </div>
                  </div>
                  <span
                    style={{
                      flexShrink: 0,
                      fontSize: 10.5,
                      padding: "4px 8px",
                      borderRadius: 999,
                      background: activity.status === "Verified" ? "var(--brand-green-soft)" : "var(--brand-purple-soft)",
                      color: activity.color,
                      fontWeight: 600,
                    }}
                  >
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>

            {MOBILE_PORTFOLIO_CATEGORIES.map((category, index) => (
              <div
                key={category.label}
                className="mobile-mockup-row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: index === 0 ? "4px 0 8px" : "8px 0",
                  borderTop: index === 0 ? "none" : "1px solid rgba(0,0,0,.04)",
                  fontFamily: FONTS.text,
                  fontSize: 12.5,
                }}
              >
                <span style={{ color: "var(--brand-ink)" }}>{category.label}</span>
                <span style={{ color: "var(--brand-green-deep)", fontWeight: 600 }}>{category.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </Reveal>
);
