import { Reveal } from "../components/Reveal";
import { ICONS } from "../components/icons";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";
import { SCHOOL_BENEFITS } from "../data/content";

const PILOT_PREVIEW_ROWS = [
  {
    label: "Student activity feed",
    description: "A cleaner overview of logged work, evidence, reflections, and verification state.",
  },
  {
    label: "Coordinator review flow",
    description: "A structured place to review submissions instead of scattered files and spreadsheets.",
  },
  {
    label: "Reporting readiness",
    description: "Built to support moderation prep, school reporting, and future partner workflows.",
  },
];

export const SchoolsSection = () => (
  <section
    id="forschools"
    style={{
      background:
        "radial-gradient(circle at top right, rgba(78,222,163,.1), transparent 26%), linear-gradient(180deg, #171717 0%, #101010 100%)",
      color: "white",
      borderTop: "1px solid rgba(255,255,255,.05)",
      borderBottom: "1px solid rgba(255,255,255,.05)",
    }}
  >
    <div id="partners" style={{ position: "relative", top: -80 }} />
    <div className="sect" style={{ paddingTop: 96, paddingBottom: 76 }}>
      <div
        className="schg"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.05fr) minmax(320px, .95fr)",
          gap: 44,
          alignItems: "center",
        }}
      >
        <div>
          <Reveal>
            <span
              className="section-eyebrow"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "7px 14px",
                borderRadius: 999,
                background: "rgba(255,255,255,.04)",
                border: "1px solid rgba(255,255,255,.08)",
                fontFamily: FONTS.text,
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: 2.2,
                color: "rgba(229,226,225,.62)",
                fontWeight: 600,
              }}
            >
              For Schools & Partners
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              className="section-title section-title-lg"
              style={{
                fontFamily: FONTS.display,
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: -1.8,
                lineHeight: 1.06,
                color: "#fff",
                marginTop: 22,
                marginBottom: 18,
                maxWidth: 640,
              }}
            >
              A calmer way to manage
              <br />
              <span style={{ color: "#6ffbbe" }}>student impact records.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p
              className="section-lead"
              style={{
                fontFamily: FONTS.text,
                fontSize: 16,
                lineHeight: 1.72,
                color: "rgba(187,202,191,.88)",
                maxWidth: 560,
                marginBottom: 30,
                letterSpacing: -0.18,
              }}
            >
              GoodLog is being shaped for CAS coordinators, school operators, and ecosystem partners who need clearer
              oversight without adding another heavy internal tool.
            </p>
          </Reveal>

          <div style={{ display: "grid", gap: 16, maxWidth: 560 }}>
            {SCHOOL_BENEFITS.slice(0, 3).map((benefit, index) => (
              <Reveal key={benefit.title} delay={0.1 + index * 0.05}>
                <div
                  className="glass-panel-dark section-card"
                  style={{
                    padding: "18px 18px 17px",
                    borderRadius: 18,
                    display: "flex",
                    gap: 14,
                    alignItems: "flex-start",
                    background: "rgba(27,29,28,.52)",
                    border: "1px solid rgba(255,255,255,.07)",
                  }}
                >
                  <div
                    className="schools-icon"
                    style={{
                      marginTop: 1,
                      flexShrink: 0,
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: "rgba(78,222,163,.08)",
                      border: "1px solid rgba(78,222,163,.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4edea3",
                    }}
                  >
                    {benefit.icon}
                  </div>
                  <div>
                    <h3
                      className="card-title"
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#fff",
                        marginBottom: 5,
                        letterSpacing: -0.25,
                      }}
                    >
                      {benefit.title}
                    </h3>
                    <p
                      className="card-copy"
                      style={{
                        fontFamily: FONTS.text,
                        fontSize: 13,
                        lineHeight: 1.58,
                        color: "rgba(187,202,191,.8)",
                      }}
                    >
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28}>
            <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a
                href={`mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20School%20Pilot`}
                className="bp-green"
                style={{ minHeight: 48, padding: "14px 22px" }}
              >
                Request a School Pilot
              </a>
              <a
                href={`mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20Partnership%20Inquiry`}
                className="bs"
                style={{
                  minHeight: 48,
                  padding: "14px 22px",
                  background: "rgba(255,255,255,.08)",
                  color: "#eef5f0",
                  border: "1px solid rgba(255,255,255,.14)",
                  boxShadow: "none",
                }}
              >
                Explore partnerships
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div
            className="section-card glass-panel-dark"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 24,
              padding: 24,
              background: "rgba(34,36,35,.56)",
              border: "1px solid rgba(255,255,255,.08)",
              boxShadow: "0 24px 60px rgba(0,0,0,.24)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -96,
                right: -96,
                width: 220,
                height: 220,
                background: "rgba(78,222,163,.1)",
                filter: "blur(90px)",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />

            <div style={{ position: "relative", zIndex: 1, display: "grid", gap: 20 }}>
              <div style={{ display: "grid", gap: 8 }}>
                <span
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: 1.8,
                    textTransform: "uppercase",
                    color: "#4edea3",
                  }}
                >
                  Pilot Preview
                </span>
                <h3
                  className="card-title"
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#fff",
                    letterSpacing: -0.7,
                  }}
                >
                  What the institutional experience is being designed around.
                </h3>
                <p
                  className="card-copy"
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 13.5,
                    lineHeight: 1.6,
                    color: "rgba(187,202,191,.82)",
                  }}
                >
                  Not a live deployment yet, but a clearer preview of the workflows schools and partner organizations
                  actually care about.
                </p>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {PILOT_PREVIEW_ROWS.map((row, index) => (
                  <div
                    key={row.label}
                    style={{
                      display: "grid",
                      gap: 7,
                      padding: "16px 16px 15px",
                      borderRadius: 18,
                      background: index === 0 ? "rgba(255,255,255,.07)" : "rgba(19,21,20,.62)",
                      border: "1px solid rgba(255,255,255,.08)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                      <span
                        style={{
                          fontFamily: FONTS.display,
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#fff",
                          letterSpacing: -0.28,
                        }}
                      >
                        {row.label}
                      </span>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: index === 0 ? "#6ffbbe" : "rgba(111,251,190,.5)",
                          boxShadow: "0 0 12px rgba(78,222,163,.3)",
                          flexShrink: 0,
                        }}
                      />
                    </div>
                    <p
                      style={{
                        fontFamily: FONTS.text,
                        fontSize: 12.75,
                        lineHeight: 1.58,
                        color: "rgba(187,202,191,.8)",
                      }}
                    >
                      {row.description}
                    </p>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  paddingTop: 2,
                }}
              >
                <div
                  className="schools-icon"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                    background: "rgba(78,222,163,.08)",
                    border: "1px solid rgba(78,222,163,.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#4edea3",
                    flexShrink: 0,
                  }}
                >
                  {ICONS.bolt}
                </div>
                <p
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 12.5,
                    lineHeight: 1.6,
                    color: "rgba(160,177,167,.84)",
                  }}
                >
                  We are framing this as pilot-stage infrastructure, not as an already rolled-out school system.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
