import { BrandMark } from "../components/BrandMark";
import { ICONS } from "../components/icons";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";
import { FOOTER_COLUMNS } from "../data/content";

const socialLinks = [
  {
    label: "X",
    href: SITE_CONFIG.socialLinks.x || SITE_CONFIG.socialLinks.twitter,
    icon: ICONS.xSocial,
    ariaLabel: "Visit GoodLog on X",
  },
  {
    label: "Instagram",
    href: SITE_CONFIG.socialLinks.instagram,
    icon: ICONS.instagramSocial,
    ariaLabel: "Visit GoodLog on Instagram",
  },
];

export const FooterSection = () => (
  <footer className="footer-section" style={{ padding: "8px var(--layout-gutter) 24px", background: "transparent" }}>
    <div
      className="glass-panel-soft footer-compact"
      style={{
        maxWidth: "var(--layout-max-width)",
        margin: "0 auto",
        padding: "24px 24px 22px",
        borderRadius: 32,
        border: "1px solid rgba(255,255,255,.42)",
        boxShadow: "0 26px 70px rgba(65,83,73,.12)",
      }}
    >
      <div className="footer-top" style={{ marginBottom: 22 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 18,
            flexWrap: "wrap",
            paddingBottom: 18,
            borderBottom: "1px solid rgba(255,255,255,.28)",
          }}
        >
          <div style={{ display: "grid", gap: 8 }}>
            <BrandMark className="footer-brandmark" labelSize={16} iconSize={24} iconRadius={7} glyphSize={11} />
            <span style={{ fontFamily: FONTS.text, fontSize: 13, color: "var(--brand-ink-soft)", lineHeight: 1.5 }}>
              Verified student portfolios for schools, partners, and future-ready applications.
            </span>
          </div>
        </div>

        <div className="footer-links-grid">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} style={{ padding: "10px 0", minWidth: 0 }}>
              <div
                style={{
                  fontFamily: FONTS.text,
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--brand-ink)",
                  textTransform: "uppercase",
                  letterSpacing: 1.2,
                  marginBottom: 16,
                }}
              >
                {column.title}
              </div>
              {column.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    display: "block",
                    fontFamily: FONTS.text,
                    fontSize: 14,
                    color: "var(--brand-ink-soft)",
                    textDecoration: "none",
                    marginBottom: 12,
                    lineHeight: 1.45,
                    transition: "color .2s, transform .2s",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.color = "var(--brand-green-deep)";
                    event.currentTarget.style.transform = "translateX(2px)";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.color = "var(--brand-ink-soft)";
                    event.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,.34)",
          paddingTop: 18,
        }}
      >
        <div className="footer-bottom">
          <div style={{ display: "grid", gap: 6 }}>
            <span style={{ fontFamily: FONTS.text, fontSize: 12.5, color: "var(--brand-ink-soft)" }}>
              © {new Date().getFullYear()} GoodLog. All rights reserved.
            </span>
            <span style={{ fontFamily: FONTS.text, fontSize: 12.5, color: "rgba(95,116,109,.82)" }}>
              Built for launch with real contact routes, real waitlist capture, and school-ready workflows.
            </span>
          </div>

          <div className="footer-socials">
            {socialLinks.map((social) => (
              <a
                className="social-pill"
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.ariaLabel}
                title={social.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  minHeight: 42,
                  padding: "0 14px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,.34)",
                  border: "1px solid rgba(255,255,255,.46)",
                  color: "var(--brand-ink)",
                  textDecoration: "none",
                  fontFamily: FONTS.text,
                  fontSize: 13,
                  fontWeight: 600,
                  transition: "transform .2s ease, background .2s ease, box-shadow .2s ease",
                  boxShadow: "0 10px 24px rgba(61,77,69,.08)",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.transform = "translateY(-2px)";
                  event.currentTarget.style.background = "linear-gradient(135deg, rgba(62,206,93,.18), rgba(0,118,250,.12), rgba(255,255,255,.48))";
                  event.currentTarget.style.boxShadow = "0 14px 28px rgba(0,118,250,.10)";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "translateY(0)";
                  event.currentTarget.style.background = "rgba(255,255,255,.34)";
                  event.currentTarget.style.boxShadow = "0 10px 24px rgba(61,77,69,.08)";
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{social.icon}</span>
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </footer>
);
