import { Reveal } from "../components/Reveal";
import { ICONS } from "../components/icons";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";
import { INSTITUTIONAL_PROOF, SCHOOL_BENEFITS, SCHOOL_STATS } from "../data/content";

export const SchoolsSection = () => (
  <section
    id="forschools"
    style={{
      background:
        "radial-gradient(circle at top right, rgba(78,222,163,.12), transparent 25%), linear-gradient(180deg, #171717 0%, #101010 100%)",
      color: "white",
      borderTop: "1px solid rgba(255,255,255,.05)",
      borderBottom: "1px solid rgba(255,255,255,.05)",
    }}
  >
    <div id="partners" style={{ position: "relative", top: -80 }} />
    <div className="sect" style={{ paddingTop: 96, paddingBottom: 72 }}>
      <div
        className="schg"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.15fr) minmax(320px, .85fr)",
          gap: 56,
          alignItems: "start",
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
                fontSize: 46,
                fontWeight: 800,
                letterSpacing: -2,
                lineHeight: 1.05,
                color: "#fff",
                marginTop: 22,
                marginBottom: 18,
              }}
            >
              Better visibility.
              <br />
              <span style={{ color: "#6ffbbe", textShadow: "0 0 24px rgba(78,222,163,.18)" }}>
                Cleaner records.
              </span>
              <br />
              Stronger outcomes.
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p
              className="section-lead"
              style={{
                fontFamily: FONTS.text,
                fontSize: 16,
                lineHeight: 1.7,
                color: "rgba(187,202,191,.88)",
                maxWidth: 560,
                marginBottom: 32,
                letterSpacing: -0.2,
              }}
            >
              GoodLog gives CAS coordinators and administrators a structured view into student engagement
              {" "}
              without the spreadsheet chaos.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 22 }}>
            {SCHOOL_BENEFITS.map((benefit, index) => (
              <Reveal key={benefit.title} delay={0.08 + index * 0.05}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div
                    className="schools-icon"
                    style={{
                      marginTop: 2,
                      flexShrink: 0,
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      background: "rgba(14,14,14,.85)",
                      border: "1px solid rgba(60,74,66,.45)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4edea3",
                      transition: "border-color .2s ease",
                    }}
                  >
                    {benefit.icon}
                  </div>
                  <div>
                    <h3
                      className="card-title"
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 15.5,
                        fontWeight: 700,
                        color: "#fff",
                        marginBottom: 4,
                        letterSpacing: -0.3,
                      }}
                    >
                      {benefit.title}
                    </h3>
                    <p
                      className="card-copy"
                      style={{
                        fontFamily: FONTS.text,
                        fontSize: 12.5,
                        lineHeight: 1.55,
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
            <div style={{ marginTop: 28 }}>
              <a
                href={`mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20School%20Pilot`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 24px",
                  borderRadius: 16,
                  background: "linear-gradient(135deg, #4edea3 0%, #10b981 100%)",
                  color: "#002113",
                  fontFamily: FONTS.text,
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: "none",
                  letterSpacing: 0.4,
                  boxShadow: "0 18px 40px rgba(78,222,163,.18)",
                  transition: "transform .25s ease, box-shadow .25s ease",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.transform = "translateY(-2px)";
                  event.currentTarget.style.boxShadow = "0 22px 50px rgba(78,222,163,.26)";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "translateY(0)";
                  event.currentTarget.style.boxShadow = "0 18px 40px rgba(78,222,163,.18)";
                }}
              >
                Request a School Pilot
                <span style={{ display: "inline-flex", color: "#002113" }}>{ICONS.arrow}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div
            className="section-card"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 24,
              padding: 26,
              background: "rgba(53,53,52,.6)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(60,74,66,.35)",
              boxShadow: "0 24px 60px rgba(0,0,0,.28)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -96,
                right: -96,
                width: 240,
                height: 240,
                background: "rgba(78,222,163,.12)",
                filter: "blur(100px)",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />

            <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div className="card-title" style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>
                  Operational Impact
                </div>
                <span
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: 1.8,
                    textTransform: "uppercase",
                    color: "#4edea3",
                    border: "1px solid rgba(78,222,163,.25)",
                    padding: "4px 8px",
                    borderRadius: 999,
                  }}
                >
                  Platform Preview
                </span>
              </div>

              <div style={{ display: "grid", gap: 22 }}>
                {SCHOOL_STATS.slice(0, 2).map((stat) => (
                  <div key={stat.metric} style={{ display: "grid", gap: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16 }}>
                      <span
                        style={{
                          fontFamily: FONTS.text,
                          fontSize: 11,
                          textTransform: "uppercase",
                          letterSpacing: 1.6,
                          color: "rgba(134,148,138,.95)",
                          fontWeight: 700,
                        }}
                      >
                        {stat.label}
                      </span>
                      <span
                        style={{
                          fontFamily: FONTS.display,
                          fontSize: stat.metric.length > 6 ? 28 : 32,
                          fontWeight: 800,
                          color: "#fff",
                          letterSpacing: -1.4,
                          textShadow: "0 0 16px rgba(78,222,163,.24)",
                        }}
                      >
                        {stat.metric}
                      </span>
                    </div>
                    <div className="card-copy" style={{ fontFamily: FONTS.text, fontSize: 13.5, lineHeight: 1.55, color: "rgba(187,202,191,.82)" }}>
                      {stat.caption}
                    </div>
                    <div style={{ height: 6, width: "100%", background: "#0e0e0e", borderRadius: 999, overflow: "hidden" }}>
                      <div
                        style={{
                          height: "100%",
                          width: stat.progress,
                          background: "#4edea3",
                          borderRadius: 999,
                          boxShadow: "0 0 10px rgba(78,222,163,.45)",
                        }}
                      />
                    </div>
                  </div>
                ))}

                <div
                  style={{
                    background: "rgba(14,14,14,.9)",
                    padding: 20,
                    borderRadius: 18,
                    border: "1px solid rgba(60,74,66,.25)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      className="schools-icon"
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: "rgba(78,222,163,.1)",
                        color: "#4edea3",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {ICONS.bolt}
                    </div>
                    <div>
                      <div style={{ fontFamily: FONTS.display, fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: -0.8 }}>
                        {SCHOOL_STATS[2].metric} Faster
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.text,
                          fontSize: 11,
                          textTransform: "uppercase",
                          letterSpacing: 1.6,
                          color: "rgba(134,148,138,.95)",
                          fontWeight: 700,
                        }}
                      >
                        {SCHOOL_STATS[2].label}
                      </div>
                    </div>
                  </div>
                  <p className="card-copy" style={{ marginTop: 14, fontFamily: FONTS.text, fontSize: 12.5, lineHeight: 1.6, color: "rgba(187,202,191,.82)" }}>
                    {SCHOOL_STATS[2].caption}
                  </p>
                </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 10, borderTop: "1px solid rgba(60,74,66,.22)" }}>
                  <div style={{ display: "flex", marginRight: 2 }}>
                    {INSTITUTIONAL_PROOF.avatars.map((avatar, index) => (
                      <div
                        key={avatar.initials}
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          border: "2px solid #131313",
                          background: avatar.background,
                          color: "#fff",
                          fontFamily: FONTS.text,
                          fontSize: 11,
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginLeft: index === 0 ? 0 : -10,
                        }}
                      >
                        {avatar.initials}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "grid", gap: 2 }}>
                    <span style={{ fontFamily: FONTS.text, fontSize: 12, fontWeight: 600, color: "rgba(226,235,230,.88)" }}>
                      {INSTITUTIONAL_PROOF.trustLabel}
                    </span>
                    <span style={{ fontFamily: FONTS.text, fontSize: 11.5, lineHeight: 1.5, color: "rgba(152,171,159,.82)" }}>
                      {INSTITUTIONAL_PROOF.trustCaption}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
