import { Lightbulb } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";

export const ProblemSection = () => (
  <section className="glass-section problem-section">
    <div className="sect">
      <div className="problem-story-shell">
        <div className="problem-story-header">
          <div className="problem-story-heading-wrap">
            <Reveal>
              <p
                className="section-eyebrow"
                style={{
                  fontFamily: FONTS.text,
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: 1.6,
                  color: "var(--brand-ink-soft)",
                  fontWeight: 600,
                  marginBottom: 14,
                }}
              >
                The Problem
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h2
                className="problem-story-heading"
                style={{
                  fontFamily: FONTS.display,
                }}
              >
                <span>Impact happens.</span>
                <span className="brand-gradient-accent">But the story gets lost.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <p
              className="problem-story-lead"
              style={{
                fontFamily: FONTS.text,
              }}
            >
              Students contribute in many places. But without structure, context, and verification, their impact is hard
              to see and even harder to trust.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <div className="problem-scene-shell">
            <div className="problem-scene-frame">
              <img
                src="/assets/problem/problem-scene-reference-v2.png"
                alt="Three-step GoodLog problem scene showing scattered student work, disappearing context, and incomplete review confidence."
                className="problem-scene-image"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="problem-story-bridge-note">
            <div className="problem-story-bridge-icon">
              <Lightbulb strokeWidth={1.8} />
            </div>
            <div className="problem-story-bridge-copy">
              <strong>
                There&apos;s a gap between <span className="brand-gradient-accent">effort and recognition.</span>
              </strong>
            </div>
            <div className="problem-story-bridge-divider" aria-hidden="true" />
            <p className="problem-story-bridge-text">
              We built <span className="brand-gradient-accent">GoodLog</span> to close it.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
