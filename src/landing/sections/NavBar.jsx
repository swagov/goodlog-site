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
    "radial-gradient(circle, rgba(62,206,93,0.18) 0%, rgba(62,206,93,0.06) 54%, rgba(62,206,93,0) 100%)",
  "For Schools":
    "radial-gradient(circle, rgba(62,206,93,0.12) 0%, rgba(0,118,250,0.06) 54%, rgba(0,118,250,0) 100%)",
  Pricing:
    "radial-gradient(circle, rgba(62,206,93,0.12) 0%, rgba(159,109,255,0.06) 54%, rgba(159,109,255,0) 100%)",
};

const NAV_ICON_COLORS = {
  Product: "#3ECE5D",
  "For Schools": "#0076FA",
  Pricing: "#9F6DFF",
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
    let frameId = 0;

    const syncScrolledState = () => {
      const nextValue = window.scrollY > 50;
      setIsScrolled((current) => (current === nextValue ? current : nextValue));
      frameId = 0;
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(syncScrolledState);
    };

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
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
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

  const handleBrandClick = () => {
    setActiveItem(DEFAULT_ACTIVE_ITEM);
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
        padding: isScrolled ? "10px var(--layout-gutter)" : "16px var(--layout-gutter)",
        background: "transparent",
        transition: "all .4s ease",
      }}
    >
      <div
        className="glass-panel nav-panel"
        style={{
          maxWidth: "var(--layout-max-width)",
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
        <a
          href="#hero"
          onClick={handleBrandClick}
          title="Go to top of page"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 40,
            padding: "4px 2px",
            textDecoration: "none",
            borderRadius: 14,
            flexShrink: 0,
          }}
        >
          <BrandMark className="nav-brandmark" labelSize={17} iconSize={28} gap={9} />
        </a>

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
            maxWidth: "var(--layout-max-width)",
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
