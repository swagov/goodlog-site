import { useEffect, useMemo, useState } from "react";
import { FONTS } from "../constants/fonts";
import {
  COOKIE_NOTICE_RETENTION_DAYS,
  COOKIE_NOTICE_STORAGE_KEY,
} from "../constants/site";

const COOKIE_NOTICE_TTL_MS = COOKIE_NOTICE_RETENTION_DAYS * 24 * 60 * 60 * 1000;

const getStoredPreference = () => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const rawValue = window.localStorage.getItem(COOKIE_NOTICE_STORAGE_KEY);
    if (!rawValue) {
      return null;
    }

    const parsedValue = JSON.parse(rawValue);
    const expiresAt = new Date(parsedValue?.expiresAt).getTime();

    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      window.localStorage.removeItem(COOKIE_NOTICE_STORAGE_KEY);
      return null;
    }

    return parsedValue;
  } catch {
    return null;
  }
};

const storePreference = () => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    COOKIE_NOTICE_STORAGE_KEY,
    JSON.stringify({
      dismissedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + COOKIE_NOTICE_TTL_MS).toISOString(),
    }),
  );
};

export const CookieNotice = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(!getStoredPreference());
  }, []);

  const message = useMemo(
    () =>
      "We use essential browser storage and privacy-friendly Vercel Web Analytics to understand site usage, support the waitlist flow, and improve the launch experience.",
    [],
  );

  if (!isVisible) {
    return null;
  }

  const handleDismiss = () => {
    storePreference();
    setIsVisible(false);
  };

  return (
    <div className="cookie-notice-wrap">
      <div className="glass-panel cookie-notice">
        <div style={{ display: "grid", gap: 10, minWidth: 0 }}>
          <div
            style={{
              fontFamily: FONTS.text,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.2,
              textTransform: "uppercase",
              color: "var(--brand-green)",
            }}
          >
            Privacy Notice
          </div>
          <p
            style={{
              fontFamily: FONTS.text,
              fontSize: 13.5,
              lineHeight: 1.6,
              color: "var(--brand-ink-soft)",
            }}
          >
            {message}
          </p>
        </div>

        <div className="cookie-notice-actions">
          <a href="#security" className="bs">
            Review policy
          </a>
          <button type="button" onClick={handleDismiss} className="bp">
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
