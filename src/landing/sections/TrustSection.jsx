import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { TRUST_ORGANIZATIONS } from "../data/content";

export const TrustSection = () => (
  <Reveal>
    <div
      className="glass-panel-soft trust-shell"
      style={{
        textAlign: "center",
        padding: "32px 24px",
        maxWidth: "var(--layout-trust-max-width)",
        margin: "0 auto 80px",
        borderRadius: 28,
      }}
    >
      <p
        className="section-eyebrow"
        style={{
          fontFamily: FONTS.text,
          fontSize: 11,
          color: "var(--brand-ink-soft)",
          textTransform: "uppercase",
          letterSpacing: 1.8,
          marginBottom: 22,
          fontWeight: 500,
        }}
      >
        Designed for leading IB schools & organizations
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: 36, alignItems: "center", opacity: 0.65, flexWrap: "wrap" }}>
        {TRUST_ORGANIZATIONS.map((name) => (
          <span key={name} className="trust-brand" style={{ fontFamily: FONTS.display, fontSize: 14, fontWeight: 600, color: "var(--brand-ink)", letterSpacing: 0.2 }}>
            {name}
          </span>
        ))}
      </div>
    </div>
  </Reveal>
);
