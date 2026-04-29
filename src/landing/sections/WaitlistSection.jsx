import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";
import { submitWaitlistLead } from "../services/waitlistService";
import { validateEmail } from "../utils/validation";

export const WaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [helperMessage, setHelperMessage] = useState(
    `No spam. Launch updates and pilot invites only. You can also contact ${SITE_CONFIG.contactEmail}.`,
  );

  const handleSubmit = async () => {
    const validationError = validateEmail(email);

    if (validationError) {
      setStatus("error");
      setErrorMessage(validationError);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const result = await submitWaitlistLead({
        email,
        source: "marketing_waitlist_section",
        company,
      });

      setStatus("success");
      setEmail("");
      setCompany("");
      setHelperMessage(
        result.mode === "remote"
          ? "You’re on the list. We’ll reach out as soon as early access opens."
          : result.message,
      );
    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message);
    }
  };

  return (
    <section id="waitlist" className="waitlist-section" style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center,rgba(62,206,93,.08) 0%, rgba(0,118,250,.04) 48%, rgba(159,109,255,.02) 72%, transparent 78%)",
          pointerEvents: "none",
        }}
      />
      <div className="sect" style={{ textAlign: "center", position: "relative" }}>
        <Reveal>
          <div
            className="hero-badge"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 980,
              background: "color-mix(in srgb, var(--brand-green) 9%, white)",
              border: "1px solid color-mix(in srgb, var(--brand-green) 18%, white)",
              marginBottom: 28,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand-green)", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: FONTS.text, fontSize: 12, fontWeight: 500, color: "var(--brand-green-deep)" }}>Early Access</span>
          </div>
        </Reveal>
        <div className="glass-panel waitlist-card" style={{ maxWidth: 760, margin: "0 auto", padding: "34px 28px", borderRadius: 30, background: "rgba(255,255,255,.26)" }}>
          <Reveal delay={0.08}>
            <h2 className="section-title section-title-lg" style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 600, letterSpacing: -2, lineHeight: 1.08, maxWidth: 560, margin: "0 auto 18px" }}>
              Start building your portfolio <span className="brand-gradient-accent">before everyone else.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="section-lead" style={{ fontFamily: FONTS.text, fontSize: 16, color: "var(--brand-ink-soft)", maxWidth: 420, margin: "0 auto 32px", lineHeight: 1.6 }}>
              Join the waitlist for early access. Be first to organize, verify, and present your impact.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <>
              <div className="glass-panel-soft waitlist-form" style={{ display: "flex", justifyContent: "center", maxWidth: 480, margin: "0 auto", padding: 8, borderRadius: 999 }}>
              <input
                type="text"
                name="company"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  opacity: 0,
                  pointerEvents: "none",
                  width: 1,
                  height: 1,
                }}
              />
              <input
                className="waitlist-input"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@school.com"
                aria-label="Email address"
                onKeyDown={(event) => event.key === "Enter" && handleSubmit()}
                style={{
                  flex: 1,
                  padding: "14px 18px",
                  borderRadius: "980px 0 0 980px",
                  border: "none",
                  fontFamily: FONTS.text,
                  fontSize: 14,
                  color: "#111",
                  background: "transparent",
                  outline: "none",
                }}
              />
              <button
                type="button"
                onClick={handleSubmit}
                disabled={status === "submitting"}
                className="bp-green waitlist-button"
                style={{ borderRadius: "0 980px 980px 0", padding: "14px 24px", opacity: status === "submitting" ? 0.72 : 1 }}
              >
                {status === "submitting" ? "Joining..." : status === "success" ? "✓ Joined" : "Join Waitlist"}
              </button>
            </div>
            <p
              style={{
                fontFamily: FONTS.text,
                fontSize: 11.5,
                color: status === "error" ? "#b42318" : "var(--brand-ink-soft)",
                marginTop: 12,
                lineHeight: 1.55,
              }}
            >
              {status === "error" ? errorMessage : helperMessage}
            </p>
          </>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
