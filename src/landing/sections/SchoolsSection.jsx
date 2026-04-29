import { AnimatedFolder } from "@/components/ui/3d-folder";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";
import { SITE_CONFIG } from "../constants/site";

const PARTNER_FOLDERS = [
  {
    title: "School pilots",
    description: "Early pilot workflows for coordinators, evidence review, and calmer student progress visibility.",
    palette: {
      glow: "radial-gradient(circle at 50% 72%, rgba(62,206,93,.18) 0%, rgba(62,206,93,.06) 34%, transparent 72%)",
      border: "rgba(62,206,93,.16)",
      folderBack: "#2f9b47",
      folderFront: "#54c96e",
      folderTab: "#267b3a",
    },
    projects: [
      { id: "school-1", image: "/assets/partners/backgrounds/school-pilot-1.jpg", title: "Coordinator view" },
      { id: "school-2", image: "/assets/partners/backgrounds/school-pilot-2.jpg", title: "Evidence review" },
      { id: "school-3", image: "/assets/partners/backgrounds/school-pilot-3.jpg", title: "Student progress" },
    ],
  },
  {
    title: "NGO partnerships",
    description: "Cleaner volunteering proof and structured touchpoints for service-learning and impact partners.",
    palette: {
      glow: "radial-gradient(circle at 50% 72%, rgba(0,118,250,.18) 0%, rgba(0,118,250,.06) 34%, transparent 72%)",
      border: "rgba(0,118,250,.16)",
      folderBack: "#1564c8",
      folderFront: "#3d8df2",
      folderTab: "#0f4fa0",
    },
    projects: [
      { id: "ngo-1", image: "/assets/partners/backgrounds/ngo-1.jpg", title: "Volunteer proof" },
      { id: "ngo-2", image: "/assets/partners/backgrounds/ngo-2.jpg", title: "Mentor touchpoints" },
      { id: "ngo-3", image: "/assets/partners/backgrounds/ngo-3.jpg", title: "Impact reporting" },
    ],
  },
  {
    title: "University pathways",
    description: "Stronger portfolio context and student stories for pathway partners and admissions conversations.",
    palette: {
      glow: "radial-gradient(circle at 50% 72%, rgba(159,109,255,.18) 0%, rgba(159,109,255,.06) 34%, transparent 72%)",
      border: "rgba(159,109,255,.18)",
      folderBack: "#7551c6",
      folderFront: "#a27aff",
      folderTab: "#5f3ead",
    },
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
    className="schools-section"
    style={{
      background:
        "radial-gradient(circle at top right, rgba(62,206,93,.11), transparent 24%), radial-gradient(circle at 18% 18%, rgba(159,109,255,.09), transparent 30%), radial-gradient(circle at 78% 62%, rgba(0,118,250,.08), transparent 28%), linear-gradient(180deg, #171717 0%, #101010 100%)",
      color: "white",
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
            <span className="brand-gradient-accent-on-dark">
              for shaping what GoodLog becomes.
            </span>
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
            <AnimatedFolder
              title={folder.title}
              description={folder.description}
              projects={folder.projects}
              palette={folder.palette}
              className="w-full"
            />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.28}>
        <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
          <a
            href={`mailto:${SITE_CONFIG.schoolPilotEmail}?subject=GoodLog%20School%20Pilot`}
            className="bp-green waitlist-button schools-cta"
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
