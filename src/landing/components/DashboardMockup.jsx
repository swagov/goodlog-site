import { FONTS } from "../constants/fonts";
import { BrandMark } from "./BrandMark";
import {
  DASHBOARD_ACTIVITY_ITEMS,
  DASHBOARD_METRICS,
  DASHBOARD_NAV_ITEMS,
} from "../data/content";

export const DashboardMockup = () => (
  <div
    style={{
      width: "100%",
      maxWidth: 820,
      margin: "0 auto",
      background: "rgba(255,255,255,.34)",
      borderRadius: 24,
      border: "1px solid rgba(255,255,255,.46)",
      backdropFilter: "blur(24px) saturate(150%)",
      WebkitBackdropFilter: "blur(24px) saturate(150%)",
      boxShadow: "0 32px 80px rgba(66,84,77,.12), 0 4px 16px rgba(0,0,0,.03)",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 18px",
        borderBottom: "1px solid rgba(255,255,255,.42)",
        background: "rgba(255,255,255,.18)",
      }}
    >
      <div style={{ display: "flex", gap: 6 }}>
        {["#ff5f57", "#ffbd2e", "#28c840"].map((color) => (
          <div key={color} style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
        ))}
      </div>
      <div style={{ flex: 1, textAlign: "center" }}>
        <span
          style={{
            background: "rgba(255,255,255,.32)",
            borderRadius: 5,
            padding: "3px 28px",
            fontSize: 11,
            color: "var(--brand-ink-soft)",
            fontFamily: FONTS.mono,
          }}
        >
          goodlog.app/dashboard
        </span>
      </div>
      <div style={{ width: 34 }} />
    </div>
    <div style={{ display: "flex", minHeight: 340 }}>
      <div
        style={{
          width: 180,
          borderRight: "1px solid rgba(255,255,255,.34)",
          padding: "18px 12px",
          background: "rgba(255,255,255,.14)",
        }}
      >
        <div style={{ marginBottom: 18, paddingLeft: 6 }}>
          <BrandMark labelSize={15} iconSize={24} iconRadius={8} gap={8} />
        </div>
        {DASHBOARD_NAV_ITEMS.map((item, index) => (
          <div
            key={item}
            style={{
              padding: "7px 10px",
              borderRadius: 7,
              fontSize: 12.5,
              fontFamily: FONTS.text,
              color: index === 0 ? "var(--brand-green-deep)" : "var(--brand-ink-soft)",
              background: index === 0 ? "var(--brand-green-soft)" : "transparent",
              fontWeight: index === 0 ? 600 : 400,
              marginBottom: 2,
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontFamily: FONTS.display, fontSize: 16, fontWeight: 600, color: "#111" }}>
              Welcome back
            </div>
            <div style={{ fontFamily: FONTS.text, fontSize: 12, color: "var(--brand-ink-soft)", marginTop: 2 }}>
              3 activities this week · 2 pending
            </div>
          </div>
          <div
            style={{
              padding: "6px 13px",
              borderRadius: 7,
              background: "linear-gradient(135deg, var(--brand-green), var(--brand-blue))",
              color: "white",
              fontSize: 11.5,
              fontFamily: FONTS.text,
              fontWeight: 500,
              border: "1px solid rgba(255,255,255,.24)",
            }}
          >
            + Log Activity
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 18 }}>
          {DASHBOARD_METRICS.map((metric) => (
            <div key={metric.label} style={{ padding: 14, borderRadius: 14, border: "1px solid rgba(255,255,255,.38)", background: "rgba(255,255,255,.18)" }}>
              <div
                style={{
                  fontSize: 10.5,
                  color: "var(--brand-ink-soft)",
                  fontFamily: FONTS.text,
                  textTransform: "uppercase",
                  letterSpacing: 0.6,
                  fontWeight: 500,
                }}
              >
                {metric.label}
              </div>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 600,
                  color: "#111",
                  fontFamily: FONTS.display,
                  marginTop: 3,
                  letterSpacing: -0.5,
                }}
              >
                {metric.value}
              </div>
                <div style={{ fontSize: 10.5, color: "var(--brand-blue)", fontFamily: FONTS.text, marginTop: 2, fontWeight: 500 }}>
                  {metric.caption}
                </div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#111", fontFamily: FONTS.text, marginBottom: 8 }}>
          Recent
        </div>
        {DASHBOARD_ACTIVITY_ITEMS.map((activity) => (
          <div
            key={activity.title}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 12px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,.34)",
              background: "rgba(255,255,255,.16)",
              marginBottom: 4,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: activity.color }} />
              <span style={{ fontSize: 12.5, fontFamily: FONTS.text, color: "#222" }}>{activity.title}</span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <span
                style={{
                  fontSize: 10.5,
                  padding: "2px 7px",
                  borderRadius: 4,
                  background: "rgba(255,255,255,.3)",
                  color: "var(--brand-ink-soft)",
                  fontFamily: FONTS.text,
                }}
              >
                {activity.tag}
              </span>
              <span
                style={{
                  fontSize: 10.5,
                  padding: "2px 7px",
                  borderRadius: 4,
                  background: activity.status === "Verified" ? "var(--brand-green-soft)" : "var(--brand-purple-soft)",
                  color: activity.color,
                  fontFamily: FONTS.text,
                  fontWeight: 500,
                }}
              >
                {activity.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
