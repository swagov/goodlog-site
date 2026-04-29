import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";

export const BrandMark = ({
  labelSize = 18,
  iconSize = 30,
  iconRadius = 10,
  gap = 10,
  labelColor = "#111",
  logoAlt = "GoodLog logo",
  className = "",
}) => (
  <div className={className} style={{ display: "flex", alignItems: "center", gap }}>
    <div
      style={{
        width: iconSize,
        height: iconSize,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <img
        src={SITE_CONFIG.assets.logoSquare}
        alt={logoAlt}
        width={iconSize}
        height={iconSize}
        decoding="async"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "contain",
        }}
      />
    </div>
    <span
      style={{
        fontFamily: FONTS.display,
        fontSize: labelSize,
        fontWeight: 600,
        letterSpacing: -0.5,
        color: labelColor,
      }}
    >
      GoodLog
    </span>
  </div>
);
