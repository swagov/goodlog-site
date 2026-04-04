import { lazy, Suspense } from "react";
import { FONTS } from "../constants/fonts";

const LazyMeshGradientCanvas = lazy(() =>
  import("../components/MeshGradientCanvas").then((module) => ({
    default: module.MeshGradientCanvas,
  })),
);

export const HeroSection = () => (
  <section
    className="hero-stage"
    style={{
      position: "relative",
      minHeight: "100vh",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Suspense fallback={null}>
      <LazyMeshGradientCanvas />
    </Suspense>
    <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.2)", pointerEvents: "none" }} />

    <div
      className="glass-panel hero-card"
      style={{
        position: "relative",
        zIndex: 2,
        textAlign: "center",
        padding: "34px 30px",
        maxWidth: 840,
        borderRadius: 32,
        background: "rgba(255,255,255,.24)",
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div
          className="hero-badge"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 980,
            background: "rgba(255,255,255,.38)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,.52)",
            marginBottom: 32,
            animation: "badgeIn .7s cubic-bezier(.16,1,.3,1) .15s both",
          }}
        >
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#166534", animation: "pulse 2s infinite" }} />
          <span style={{ fontFamily: FONTS.text, fontSize: 12, fontWeight: 500, color: "#333", letterSpacing: 0.2 }}>
            Launching Soon — Early Access Open
          </span>
        </div>

        <h1
          className="hh"
          style={{
            fontFamily: FONTS.display,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2.5,
            color: "#102119",
            maxWidth: 760,
            margin: "0 auto 24px",
            animation: "fadeUp 1s cubic-bezier(.16,1,.3,1) .3s both",
          }}
        >
          Everything Students Do
          <br />
          <span style={{ color: "#166534" }}>Outside the Classroom</span>
        </h1>

        <p
          className="hsub hero-copy"
          style={{
            fontFamily: FONTS.text,
            fontSize: 19,
            lineHeight: 1.6,
            color: "rgba(16,33,25,.7)",
            maxWidth: 520,
            margin: "0 auto 40px",
            fontWeight: 400,
            letterSpacing: -0.2,
            animation: "fadeUpSlow .9s cubic-bezier(.16,1,.3,1) .55s both",
          }}
        >
          Discover opportunities, log activities, verify achievements, and build a portfolio that matters
          {" "}
          for school and beyond.
        </p>

        <div
          className="hctas hero-actions"
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            animation: "fadeUpSlow .9s cubic-bezier(.16,1,.3,1) .7s both",
          }}
        >
          <a href="#waitlist" className="bp" style={{ padding: "16px 32px", fontSize: 15, borderRadius: 980 }}>
            Join Waitlist
          </a>
          <a href="#product" className="bs" style={{ padding: "16px 32px", fontSize: 15, borderRadius: 980 }}>
            See How It Works
          </a>
        </div>

        <p
          className="hero-meta"
          style={{
            fontFamily: FONTS.text,
            fontSize: 12,
            color: "rgba(16,33,25,.45)",
            marginTop: 18,
            animation: "fadeUpSlow .9s cubic-bezier(.16,1,.3,1) .85s both",
          }}
        >
          Free for students · No credit card required
        </p>
      </div>
    </div>
  </section>
);
