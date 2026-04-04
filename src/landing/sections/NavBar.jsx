import { useEffect, useState } from "react";
import { BrandMark } from "../components/BrandMark";
import { ICONS } from "../components/icons";
import { FONTS } from "../constants/fonts";
import { NAV_LINKS } from "../data/content";

export const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="nav-wrap"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: isScrolled ? "10px 24px" : "16px 24px",
        background: "transparent",
        transition: "all .4s ease",
      }}
    >
      <div
        className="glass-panel nav-panel"
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: isScrolled ? "12px 18px" : "14px 18px",
          borderRadius: 24,
          background: isScrolled ? "rgba(255,255,255,.38)" : "rgba(255,255,255,.22)",
          border: isScrolled ? "1px solid rgba(255,255,255,.46)" : "1px solid rgba(255,255,255,.32)",
          boxShadow: isScrolled ? "0 18px 42px rgba(55,73,67,.12)" : "0 10px 26px rgba(55,73,67,.08)",
          transition: "all .4s ease",
        }}
      >
        <BrandMark className="nav-brandmark" />
        <div className="nl" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                fontFamily: FONTS.text,
                fontSize: 13,
                color: "#41564c",
                textDecoration: "none",
                fontWeight: 500,
                transition: "color .2s",
                letterSpacing: -0.1,
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.color = "#15271f";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.color = "#41564c";
              }}
            >
              {link.label}
            </a>
          ))}
          <a href="#waitlist" className="bp nav-cta" style={{ padding: "8px 18px", fontSize: 13 }}>
            Join Waitlist
          </a>
        </div>
        <button
          className="mb nav-toggle"
          onClick={() => setIsMobileMenuOpen((value) => !value)}
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          style={{
            display: "none",
            alignItems: "center",
            justifyContent: "center",
            width: 34,
            height: 34,
            border: "1px solid rgba(255,255,255,.34)",
            borderRadius: 999,
            background: "rgba(255,255,255,.22)",
            cursor: "pointer",
          }}
        >
          {ICONS.menu}
        </button>
      </div>
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="glass-panel mobile-nav-panel"
          style={{
            maxWidth: 1140,
            margin: "10px auto 0",
            padding: "18px 0",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            alignItems: "center",
            borderRadius: 24,
            background: "rgba(255,255,255,.34)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="mobile-nav-link"
              style={{
                fontFamily: FONTS.text,
                fontSize: 15,
                color: "#333",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <a href="#waitlist" className="bp nav-cta" onClick={() => setIsMobileMenuOpen(false)}>
            Join Waitlist
          </a>
        </div>
      )}
    </nav>
  );
};
