import { AnimatedFolder } from "@/components/ui/3d-folder";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";

const PARTNER_FOLDERS = [
  {
    title: "School pilots",
    description: "Early pilot workflows for coordinators, evidence review, and calmer student progress visibility.",
    projects: [
      { id: "school-1", image: "/assets/partners/backgrounds/school-pilot-1.jpg", title: "Coordinator view" },
      { id: "school-2", image: "/assets/partners/backgrounds/school-pilot-2.jpg", title: "Evidence review" },
      { id: "school-3", image: "/assets/partners/backgrounds/school-pilot-3.jpg", title: "Student progress" },
    ],
  },
  {
    title: "NGO partnerships",
    description: "Cleaner volunteering proof and structured touchpoints for service-learning and impact partners.",
    projects: [
      { id: "ngo-1", image: "/assets/partners/backgrounds/ngo-1.jpg", title: "Volunteer proof" },
      { id: "ngo-2", image: "/assets/partners/backgrounds/ngo-2.jpg", title: "Mentor touchpoints" },
      { id: "ngo-3", image: "/assets/partners/backgrounds/ngo-3.jpg", title: "Impact reporting" },
    ],
  },
  {
    title: "University pathways",
    description: "Stronger portfolio context and student stories for pathway partners and admissions conversations.",
    projects: [
      { id: "university-1", image: "/assets/partners/backgrounds/university-1.jpg", title: "Portfolio export" },
      { id: "university-2", image: "/assets/partners/backgrounds/university-2.jpg", title: "Readiness brief" },
      { id: "university-3", image: "/assets/partners/backgrounds/university-3.jpg", title: "Admissions story" },
    ],
  },
];

export const SchoolsSection = () => (
  <section
    id="forschools"
    style={{
      background:
        "radial-gradient(circle at top right, rgba(78,222,163,.09), transparent 24%), linear-gradient(180deg, #171717 0%, #101010 100%)",
      color: "white",
      borderTop: "1px solid rgba(255,255,255,.05)",
      borderBottom: "1px solid rgba(255,255,255,.05)",
      "--color-card": "rgba(24, 27, 26, 0.72)",
      "--color-card-foreground": "#f3f5f2",
      "--color-muted": "rgba(255,255,255,0.08)",
      "--color-muted-foreground": "rgba(232,237,233,0.68)",
      "--color-border": "rgba(255,255,255,0.08)",
      "--color-accent": "#d8ac62",
      "--color-primary-foreground": "#ffffff",
      "--color-folder-back": "#c89552",
      "--color-folder-front": "#e1b76e",
      "--color-folder-tab": "#ba8543",
    }}
  >
    <div id="partners" style={{ position: "relative", top: -80 }} />
    <div className="sect" style={{ paddingTop: 84, paddingBottom: 74 }}>
      <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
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
              fontSize: 38,
              fontWeight: 700,
              letterSpacing: -1.7,
              lineHeight: 1.06,
              color: "#fff",
              marginTop: 22,
              marginBottom: 14,
            }}
          >
            Three early partnership paths
            <br />
            <span style={{ color: "#6ffbbe" }}>for shaping what GoodLog becomes.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p
            className="section-lead"
            style={{
              fontFamily: FONTS.text,
              fontSize: 15,
              lineHeight: 1.68,
              color: "rgba(187,202,191,.88)",
              maxWidth: 660,
              margin: "0 auto 28px",
              letterSpacing: -0.16,
            }}
          >
            A more tactile view of the kinds of pilot conversations we want to open with schools, NGOs, and pathway
            partners before the broader network goes live.
          </p>
        </Reveal>
      </div>

      <div className="schools-folder-grid">
        {PARTNER_FOLDERS.map((folder, index) => (
          <Reveal key={folder.title} delay={0.12 + index * 0.06}>
            <AnimatedFolder title={folder.title} description={folder.description} projects={folder.projects} className="w-full" />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.28}>
        <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
          <a
            href={`mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20School%20Pilot`}
            className="bp-green schools-cta"
            style={{
              minHeight: 48,
              padding: "14px 22px",
              transition: "transform 240ms cubic-bezier(.22,.61,.36,1), box-shadow 240ms cubic-bezier(.22,.61,.36,1)",
            }}
          >
            Request a School Pilot
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);
