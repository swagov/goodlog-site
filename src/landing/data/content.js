import { ICONS } from "../components/icons";

export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "For Schools", href: "#forschools" },
  { label: "Pricing", href: "#pricing" },
];

export const TRUST_ORGANIZATIONS = [
  "IB World Schools",
  "Dubai Cares",
  "KHDA",
  "Al Noor POD",
  "Sheraa",
];

export const DASHBOARD_NAV_ITEMS = [
  "Dashboard",
  "Opportunities",
  "Activities",
  "Portfolio",
  "Verification",
];

export const DASHBOARD_METRICS = [
  { label: "Activities", value: "24", caption: "+3 this week" },
  { label: "Verified", value: "18", caption: "75% rate" },
  { label: "Hours", value: "142", caption: "CAS compliant" },
];

export const DASHBOARD_ACTIVITY_ITEMS = [
  {
    title: "Beach Cleanup — Jumeirah",
    tag: "Service",
    status: "Verified",
    color: "#3ECE5D",
  },
  {
    title: "MUN Conference — THIMUN",
    tag: "Leadership",
    status: "Pending",
    color: "#9F6DFF",
  },
  {
    title: "Coding Workshop — Al Noor",
    tag: "Creativity",
    status: "Verified",
    color: "#0076FA",
  },
];

export const MOBILE_PORTFOLIO_CATEGORIES = [
  { label: "Service", count: "8 activities" },
  { label: "Leadership", count: "9 activities" },
  { label: "Creativity", count: "7 activities" },
];

export const PROBLEM_SECTION_COPY = {
  eyebrow: "The Problem",
  title: "Students do meaningful work.",
  accent: "Most of it disappears.",
  description:
    "Before universities, CAS coordinators, or schools can value a student's contribution, that work has to be captured, structured, and trusted. Today it usually isn't.",
};

export const PROBLEM_PROOF_ITEMS = [
  {
    title: "Scattered Evidence",
    description:
      "Hours, photos, notes, screenshots, and confirmations live in different places long before anyone reviews them.",
    status: "Disconnected trail",
  },
  {
    title: "Weak Structure",
    description:
      "Reflections get rushed, records become inconsistent, and the context behind real effort fades over time.",
    status: "Context gets lost",
  },
  {
    title: "Low Trust",
    description:
      "Without verification, even meaningful work becomes difficult to prove and easy to overlook when it matters most.",
    status: "0 verified signals",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Find volunteering, CAS, leadership, and project opportunities matched to your interests.",
    icon: ICONS.search,
  },
  {
    number: "02",
    title: "Log",
    description:
      "Record activities, hours, and reflections as you go. No more scrambling before deadlines.",
    icon: ICONS.layers,
  },
  {
    number: "03",
    title: "Verify",
    description:
      "Get work confirmed by coordinators and partner organizations. Real proof, not claims.",
    icon: ICONS.shield,
  },
  {
    number: "04",
    title: "Present",
    description:
      "Build a structured portfolio ready for CAS submissions, university apps, and scholarships.",
    icon: ICONS.grid,
  },
];

export const FEATURE_CARDS = [
  {
    title: "Opportunity Discovery",
    description:
      "Browse curated volunteering, CAS, leadership, and project opportunities filtered by interest and location.",
    icon: ICONS.search,
  },
  {
    title: "Smart Activity Logging",
    description:
      "Log with structured fields — hours, reflections, evidence, outcomes. AI helps write clearer reflections.",
    icon: ICONS.layers,
  },
  {
    title: "Verification & Proof",
    description:
      "Get activities verified by coordinators and partners. Every entry backed by real confirmation.",
    icon: ICONS.shield,
  },
  {
    title: "Portfolio Builder",
    description:
      "Organize everything into a clean, exportable portfolio for CAS submissions and college apps.",
    icon: ICONS.grid,
  },
  {
    title: "AI-Powered Assistance",
    description:
      "AI suggests opportunities, improves reflections, categorizes activities, and highlights portfolio gaps.",
    icon: ICONS.sparkle,
  },
  {
    title: "Growth Timeline",
    description:
      "See your entire journey — every activity, milestone, and achievement mapped across school years.",
    icon: ICONS.timeline,
  },
];

export const WITHOUT_GOODLOG = [
  "Activities scattered across apps and notes",
  "No way to verify what you've done",
  "Hours and reflections forgotten over time",
  "Weak, last-minute application portfolios",
];

export const WITH_GOODLOG = [
  "One place for all activities, evidence, and hours",
  "Every achievement verified and confirmed",
  "AI-assisted reflections and smart categorization",
  "A structured, export-ready portfolio",
];

export const SCHOOL_BENEFITS = [
  {
    title: "Real-time CAS Tracking",
    description:
      "Monitor student progress across creativity, activity, and service instantly.",
    icon: ICONS.stats,
  },
  {
    title: "Streamlined Verification",
    description:
      "Automated workflows for partner signatures and supervisor approvals.",
    icon: ICONS.task,
  },
  {
    title: "IB Compliance Reporting",
    description:
      "Generate one-click structured reports ready for external moderation.",
    icon: ICONS.document,
  },
  {
    title: "Vetted Partnerships",
    description:
      "Connect your students with premium, pre-verified NGO and local partners.",
    icon: ICONS.hub,
  },
];

export const SCHOOL_STATS = [
  {
    metric: "Unified",
    label: "Activity Visibility",
    caption: "One structured place for coordinators to review logs, reflections, and supporting evidence.",
    progress: "84%",
  },
  {
    metric: "Faster",
    label: "Approval Flow",
    caption: "Designed to reduce manual back-and-forth between students, supervisors, and school staff.",
    progress: "78%",
  },
  {
    metric: "Cleaner",
    label: "Reporting Workflow",
    caption:
      "Built to make institutional reporting and moderation prep more structured than spreadsheet-based workflows.",
  },
];

export const INSTITUTIONAL_PROOF = {
  trustLabel: "Designed for pilot-ready school workflows",
  trustCaption: "Shaped around early conversations with coordinators, school operators, and ecosystem partners ahead of launch.",
  avatars: [
    { initials: "SA", background: "linear-gradient(135deg, #3b3b3a, #1f1f1f)" },
    { initials: "IE", background: "linear-gradient(135deg, #0076FA, #2357d9)" },
    { initials: "PR", background: "linear-gradient(135deg, #9F6DFF, #6f4ae3)" },
  ],
};

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "For Students", href: "#students" },
      { label: "For Schools", href: "#forschools" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#product" },
      { label: "Partnerships", href: "#partners" },
      { label: "Contact", href: "#contact" },
      { label: "School Pilots", href: "#careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Security & Cookies", href: "#security" },
    ],
  },
];
