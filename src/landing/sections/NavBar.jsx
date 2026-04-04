import { useEffect, useMemo, useState } from "react";
import { BadgeDollarSign, Building2, Sparkles } from "lucide-react";
import { MenuBar } from "@/components/ui/glow-menu";
import { BrandMark } from "../components/BrandMark";
import { ICONS } from "../components/icons";
import { NAV_LINKS } from "../data/content";

const NAV_ICONS = {
  Product: Sparkles,
  "For Schools": Building2,
  Pricing: BadgeDollarSign,
};

const NAV_GRADIENTS = {
  Product:
    "radial-gradient(circle, rgba(22,101,52,0.16) 0%, rgba(22,101,52,0.06) 54%, rgba(22,101,52,0) 100%)",
  "For Schools":
    "radial-gradient(circle, rgba(59,130,246,0.14) 0%, rgba(37,99,235,0.05) 54%, rgba(29,78,216,0) 100%)",
  Pricing:
    "radial-gradient(circle, rgba(245,158,11,0.14) 0%, rgba(217,119,6,0.05) 54%, rgba(180,83,9,0) 100%)",
};

const NAV_ICON_COLORS = {
  Product: "#166534",
  "For Schools": "#2563eb",
  Pricing: "#d97706",
};

const DEFAULT_ACTIVE_ITEM = NAV_LINKS[0]?.label ?? "Product";

export const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(DEFAULT_ACTIVE_ITEM);

  const menuItems = useMemo(
    () =>
      NAV_LINKS.map((link) => ({
        ...link,
        icon: NAV_ICONS[link.label] ?? Sparkles,
        gradient: NAV_GRADIENTS[link.label] ?? NAV_GRADIENTS.Product,
        iconColor: NAV_ICON_COLORS[link.label] ?? NAV_ICON_COLORS.Product,
      })),
    [],
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const handleHashChange = () => {
      const matchedItem = menuItems.find((item) => item.href === window.location.hash);
      if (matchedItem) {
        setActiveItem(matchedItem.label);
      }
    };

    handleScroll();
    handleHashChange();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [menuItems]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return undefined;
    }

    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleMenuClick = (label) => {
    setActiveItem(label);
    setIsMobileMenuOpen(false);
  };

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
          gap: 14,
          padding: isScrolled ? "10px 16px" : "12px 16px",
          borderRadius: 24,
          background: isScrolled ? "rgba(255,255,255,.36)" : "rgba(255,255,255,.2)",
          border: isScrolled ? "1px solid rgba(255,255,255,.44)" : "1px solid rgba(255,255,255,.3)",
          boxShadow: isScrolled ? "0 16px 38px rgba(55,73,67,.1)" : "0 8px 22px rgba(55,73,67,.06)",
          transition: "all .4s ease",
        }}
      >
        <BrandMark className="nav-brandmark" />

        <div className="nl" style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
          <MenuBar
            items={menuItems}
            activeItem={activeItem}
            onItemClick={handleMenuClick}
            className="nav-glow-menu"
          />
          <a href="#waitlist" className="bp nav-cta" style={{ padding: "10px 16px", fontSize: 13 }}>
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
            width: 40,
            height: 40,
            border: "1px solid rgba(255,255,255,.34)",
            borderRadius: 999,
            background: "rgba(255,255,255,.22)",
            cursor: "pointer",
          }}
        >
          {ICONS.menu}
        </button>
      </div>

      {isMobileMenuOpen ? (
        <div
          id="mobile-navigation-menu"
          className="glass-panel mobile-nav-panel"
          style={{
            maxWidth: 1140,
            margin: "10px auto 0",
            padding: "18px",
            display: "grid",
            gap: 12,
            borderRadius: 24,
            background: "rgba(255,255,255,.34)",
          }}
        >
          <MenuBar
            items={menuItems}
            activeItem={activeItem}
            onItemClick={handleMenuClick}
            orientation="vertical"
            className="mobile-glow-menu"
          />
          <a href="#waitlist" className="bp nav-cta" onClick={() => setIsMobileMenuOpen(false)}>
            Join Waitlist
          </a>
        </div>
      ) : null}
    </nav>
  );
};
