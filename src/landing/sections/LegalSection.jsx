import { useEffect, useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";
import { LEGAL_DOCUMENTS } from "../data/legalContent";

const LEGAL_IDS = new Set(LEGAL_DOCUMENTS.map((document) => document.id));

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

export const LegalSection = () => {
  const [activeDocumentId, setActiveDocumentId] = useState(null);

  const activeDocument = useMemo(
    () => LEGAL_DOCUMENTS.find((document) => document.id === activeDocumentId) || null,
    [activeDocumentId],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hashId = window.location.hash.replace("#", "");
      setActiveDocumentId(LEGAL_IDS.has(hashId) ? hashId : null);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);

    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (!activeDocument) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        window.history.replaceState(null, "", "#legal");
        setActiveDocumentId(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDocument]);

  const openDocument = (documentId) => {
    window.history.replaceState(null, "", `#${documentId}`);
    setActiveDocumentId(documentId);
  };

  const closeDocument = () => {
    window.history.replaceState(null, "", "#legal");
    setActiveDocumentId(null);
  };

  return (
    <section id="legal" className="sect" style={{ paddingTop: 60 }}>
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
          Legal, Privacy & Security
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
          Clear policies, presented as compact launch cards instead of a heavy wall of text.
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
            maxWidth: 760,
            marginBottom: 30,
          }}
        >
          Each document opens in a focused reading view, while the landing page keeps a lighter and more premium
          footprint.
        </p>
      </Reveal>

      <div className="lggrid legal-card-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 18 }}>
        {LEGAL_DOCUMENTS.map((document, index) => (
          <Reveal key={document.id} delay={0.08 * index}>
            <article
              id={document.id}
              className="glass-panel-soft section-card legal-summary-card"
              style={{
                padding: 24,
                borderRadius: 22,
                height: "100%",
                display: "grid",
                gap: 14,
                border: "1px solid rgba(255,255,255,.42)",
                boxShadow: "0 20px 48px rgba(70,88,80,.08)",
              }}
            >
              <div style={{ display: "grid", gap: 8 }}>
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
                  className="card-title"
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#102119",
                    lineHeight: 1.16,
                    letterSpacing: -0.7,
                  }}
                >
                  {document.title}
                </h3>
                <p
                  className="card-copy"
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 13.5,
                    lineHeight: 1.62,
                    color: "#667d73",
                  }}
                >
                  {document.summary}
                </p>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: "auto" }}>
                <span
                  style={{
                    fontFamily: FONTS.text,
                    fontSize: 12,
                    color: "#7a9087",
                  }}
                >
                  Last updated: {document.lastUpdated}
                </span>

                <button type="button" onClick={() => openDocument(document.id)} className="bs legal-read-button">
                  Read policy
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {activeDocument ? (
        <div className="legal-modal-shell" role="dialog" aria-modal="true" aria-labelledby={`${activeDocument.id}-title`}>
          <div className="legal-modal-backdrop" onClick={closeDocument} />
          <div className="glass-panel legal-modal">
            <div className="legal-modal-head">
              <div style={{ display: "grid", gap: 8 }}>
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
                  {activeDocument.eyebrow}
                </span>
                <h3
                  id={`${activeDocument.id}-title`}
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 28,
                    fontWeight: 600,
                    color: "#102119",
                    lineHeight: 1.14,
                    letterSpacing: -1.1,
                  }}
                >
                  {activeDocument.title}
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
                  Last updated: {activeDocument.lastUpdated}
                </p>
              </div>

              <div className="legal-modal-actions">
                <a
                  href={`mailto:${SITE_CONFIG.securityEmail}?subject=GoodLog%20${encodeURIComponent(activeDocument.contactLabel)}`}
                  className="bs legal-contact"
                >
                  Contact security
                </a>
                <button type="button" className="bp legal-close-button" onClick={closeDocument}>
                  Close
                </button>
              </div>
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
              {activeDocument.intro}
            </p>

            <div className="legal-body">
              {activeDocument.sections.map((section) => (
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
          </div>
        </div>
      ) : null}
    </section>
  );
};
