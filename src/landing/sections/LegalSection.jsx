import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";
import { LEGAL_DOCUMENTS } from "../data/legalContent";

const renderInventoryTable = (inventory) => (
  <div className="legal-table-wrap">
    <div className="legal-table legal-table-head">
      <span>Name</span>
      <span>Type</span>
      <span>Purpose</span>
      <span>Retention</span>
    </div>
    {inventory.map((entry) => (
      <div key={entry.name} className="legal-table">
        {[
          ["Name", entry.name],
          ["Type", entry.type],
          ["Purpose", entry.purpose],
          ["Retention", entry.retention],
        ].map(([label, value]) => (
          <div key={`${entry.name}-${label}`} className="legal-table-cell">
            <span className="legal-cell-label">{label}</span>
            <span className="legal-cell-value">{value}</span>
          </div>
        ))}
      </div>
    ))}
  </div>
);

export const LegalSection = () => (
  <section className="sect" style={{ paddingTop: 60 }}>
    <Reveal>
      <p
        className="section-eyebrow"
        style={{
          fontFamily: FONTS.text,
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: 1.6,
          color: "#166534",
          fontWeight: 600,
          marginBottom: 14,
        }}
      >
        Legal, Privacy & Cookie Notice
      </p>
    </Reveal>
    <Reveal delay={0.08}>
      <h2
        className="section-title"
        style={{
          fontFamily: FONTS.display,
          fontSize: 34,
          fontWeight: 600,
          letterSpacing: -1.3,
          lineHeight: 1.12,
          maxWidth: 760,
          marginBottom: 18,
        }}
      >
        Clear launch-ready policies, written to match how the website actually operates today.
      </h2>
    </Reveal>
    <Reveal delay={0.15}>
      <p
        className="section-lead"
        style={{
          fontFamily: FONTS.text,
          fontSize: 15,
          lineHeight: 1.65,
          color: "#667d73",
          maxWidth: 780,
          marginBottom: 30,
        }}
      >
        This section documents the current website behavior, including privacy-friendly analytics, temporary browser
        storage used for the cookie notice, and the waitlist fallback that can briefly save a request on-device if the
        API is unavailable.
      </p>
    </Reveal>

    <div style={{ display: "grid", gap: 18 }}>
      {LEGAL_DOCUMENTS.map((document, index) => (
        <Reveal key={document.id} delay={0.08 * index}>
          <article
            id={document.id}
            className="glass-panel-soft legal-card"
            style={{
              padding: 28,
              borderRadius: 26,
              border: "1px solid rgba(255,255,255,.42)",
              boxShadow: "0 20px 48px rgba(70,88,80,.09)",
            }}
          >
            <div className="legal-card-top">
              <div style={{ display: "grid", gap: 10, minWidth: 0 }}>
                <span
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    color: "#166534",
                  }}
                >
                  {document.eyebrow}
                </span>
                <h3
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 28,
                    fontWeight: 600,
                    color: "#102119",
                    lineHeight: 1.14,
                    letterSpacing: -1.1,
                  }}
                >
                  {document.title}
                </h3>
                <p
                  className="legal-meta"
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 13,
                    color: "#6f877c",
                    lineHeight: 1.5,
                  }}
                >
                  Last updated: {document.lastUpdated}
                </p>
              </div>

              <a
                href={`mailto:${SITE_CONFIG.securityEmail}?subject=GoodLog%20${encodeURIComponent(document.contactLabel)}`}
                className="bs legal-contact"
              >
                Contact security
              </a>
            </div>

            <p
              style={{
                fontFamily: FONTS.text,
                fontSize: 14.5,
                lineHeight: 1.7,
                color: "#556d63",
                marginTop: 18,
              }}
            >
              {document.intro}
            </p>

            <div className="legal-body">
              {document.sections.map((section) => (
                <section key={section.title} style={{ display: "grid", gap: 12 }}>
                  <h4
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 19,
                      fontWeight: 600,
                      letterSpacing: -0.5,
                      color: "#172820",
                    }}
                  >
                    {section.title}
                  </h4>

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      style={{
                        fontFamily: FONTS.text,
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: "#5e756a",
                      }}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.list ? (
                    <ul className="legal-list">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}

                  {section.inventory ? renderInventoryTable(section.inventory) : null}
                </section>
              ))}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);
