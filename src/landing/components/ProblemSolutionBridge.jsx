import {
  BarChart3,
  BadgeCheck,
  Building2,
  FolderClosed,
  Globe2,
  GraduationCap,
  Heart,
  Landmark,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SITE_CONFIG } from "../constants/site";

const NODES = [
  {
    id: "schools",
    title: "Schools",
    subtitle: "Student Information",
    tone: "green",
    icon: GraduationCap,
    className: "bridge-node-schools",
    delay: 0.02,
  },
  {
    id: "universities",
    title: "Universities",
    subtitle: "Academic Data",
    tone: "green",
    icon: Landmark,
    className: "bridge-node-universities",
    delay: 0.06,
  },
  {
    id: "organizations",
    title: "Organizations",
    subtitle: "Program Data",
    tone: "blue",
    icon: Building2,
    className: "bridge-node-organizations",
    delay: 0.1,
  },
  {
    id: "foundations",
    title: "Foundations",
    subtitle: "Impact Initiatives",
    tone: "purple",
    icon: Heart,
    className: "bridge-node-foundations",
    delay: 0.14,
  },
  {
    id: "verification",
    title: "Verification",
    subtitle: "Proof & Trust",
    tone: "green",
    icon: ShieldCheck,
    className: "bridge-node-verification bridge-node-wide",
    delay: 0.08,
  },
  {
    id: "analytics",
    title: "Analytics",
    subtitle: "Insights & Reports",
    tone: "blue",
    icon: BarChart3,
    className: "bridge-node-analytics",
    delay: 0.1,
  },
  {
    id: "portfolio",
    title: "Portfolio",
    subtitle: "Student Achievements",
    tone: "blue",
    icon: FolderClosed,
    className: "bridge-node-portfolio",
    delay: 0.14,
  },
  {
    id: "opportunities",
    title: "Opportunities",
    subtitle: "Grants & Programs",
    tone: "purple",
    icon: BadgeCheck,
    className: "bridge-node-opportunities",
    delay: 0.18,
  },
  {
    id: "global",
    title: "Global Impact",
    subtitle: "Stronger Communities",
    tone: "purple",
    icon: Globe2,
    className: "bridge-node-global",
    delay: 0.22,
  },
  {
    id: "secure",
    title: "Secure Infrastructure",
    subtitle: "Privacy • Security • Compliance",
    tone: "purple",
    icon: LockKeyhole,
    className: "bridge-node-secure bridge-node-wide bridge-node-wide-lg",
    delay: 0.24,
  },
];

const BridgeNode = ({ icon: Icon, title, subtitle, tone, className, delay }) => (
  <div className={`bridge-node ${className}`}>
    <Reveal delay={delay} className="bridge-node-reveal">
      <article className={`bridge-node-card bridge-node-card-${tone}`}>
        <span className={`bridge-node-icon bridge-node-icon-${tone}`} aria-hidden="true">
          <Icon strokeWidth={2.2} />
        </span>
        <span className="bridge-node-copy">
          <span className="bridge-node-title">{title}</span>
          <span className="bridge-node-subtitle">{subtitle}</span>
        </span>
      </article>
    </Reveal>
  </div>
);

export const ProblemSolutionBridge = () => (
  <section className="problem-solution-bridge" aria-label="GoodLog ecosystem diagram">
    <div className="sect bridge-shell">
      <div className="bridge-mobile-scene">
        <div className="bridge-mobile-scene-frame glass-panel">
          <img
            src="/assets/problem/bridge-mobile-desktop-snapshot.png"
            alt="GoodLog ecosystem diagram connecting student data, verification, analytics, portfolio, and secure infrastructure."
            className="bridge-mobile-scene-image"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      <div className="bridge-diagram bridge-diagram-live">
        <svg className="bridge-lines" viewBox="0 0 1600 620" fill="none" aria-hidden="true" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bridge-brand-line" x1="-320" y1="0" x2="1920" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#18cf62" />
              <stop offset="32%" stopColor="#2b7cff" />
              <stop offset="68%" stopColor="#8457ff" />
              <stop offset="100%" stopColor="#18cf62" />
              <animateTransform attributeName="gradientTransform" type="translate" from="-420 0" to="420 0" dur="4.8s" repeatCount="indefinite" />
            </linearGradient>
            <linearGradient id="bridge-brand-arrow" x1="0" y1="0" x2="10" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#18cf62" />
              <stop offset="50%" stopColor="#2b7cff" />
              <stop offset="100%" stopColor="#8457ff" />
              <animateTransform attributeName="gradientTransform" type="translate" from="-8 0" to="8 0" dur="3.6s" repeatCount="indefinite" />
            </linearGradient>
            <marker id="bridge-arrow-brand" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0 0L6 3L0 6Z" fill="url(#bridge-brand-arrow)" />
            </marker>
          </defs>

          <path className="bridge-line bridge-line-green" d="M680 218C560 218 560 114 340 114" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-green" d="M672 288C548 288 548 224 340 224" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-green" d="M258 142V178" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-green bridge-line-dashed" d="M800 184V78" markerEnd="url(#bridge-arrow-brand)" />

          <path className="bridge-line bridge-line-blue" d="M652 342C528 342 528 338 340 338" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-blue" d="M920 218C1040 218 1040 114 1260 114" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-blue" d="M928 288C1052 288 1052 224 1260 224" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-blue bridge-line-dashed" d="M1518 114V224" />
          <path className="bridge-line bridge-line-blue bridge-line-dashed" d="M1518 114H1462" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-blue bridge-line-dashed" d="M1518 224H1462" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-blue" d="M1364 252V292" markerEnd="url(#bridge-arrow-brand)" />

          <path className="bridge-line bridge-line-purple" d="M680 404C560 404 560 446 340 446" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-purple" d="M948 342C1072 342 1072 338 1260 338" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-purple" d="M920 404C1040 404 1040 446 1260 446" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-purple bridge-line-dashed" d="M800 438V516" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-purple bridge-line-dashed" d="M258 486V506" />
          <path className="bridge-line bridge-line-purple bridge-line-dashed" d="M258 506H650" markerEnd="url(#bridge-arrow-brand)" />
          <path className="bridge-line bridge-line-purple bridge-line-dashed" d="M1364 486V506" />
          <path className="bridge-line bridge-line-purple bridge-line-dashed" d="M1518 446V506H1364" />
          <path className="bridge-line bridge-line-purple bridge-line-dashed" d="M1518 506H950" markerEnd="url(#bridge-arrow-brand)" />

          <circle className="bridge-dot bridge-dot-green" cx="680" cy="218" r="7" />
          <circle className="bridge-dot bridge-dot-green" cx="672" cy="288" r="7" />
          <circle className="bridge-dot bridge-dot-green" cx="800" cy="166" r="7" />
          <circle className="bridge-dot bridge-dot-blue" cx="652" cy="342" r="7" />
          <circle className="bridge-dot bridge-dot-blue" cx="920" cy="218" r="7" />
          <circle className="bridge-dot bridge-dot-blue" cx="928" cy="288" r="7" />
          <circle className="bridge-dot bridge-dot-purple" cx="680" cy="404" r="7" />
          <circle className="bridge-dot bridge-dot-purple" cx="948" cy="342" r="7" />
          <circle className="bridge-dot bridge-dot-purple" cx="920" cy="404" r="7" />
          <circle className="bridge-dot bridge-dot-purple" cx="800" cy="438" r="6" />
        </svg>

        <div className="bridge-center-node">
          <Reveal delay={0.12} className="bridge-center-reveal">
            <div className="bridge-center-orbit">
              <span className="bridge-center-ring bridge-center-ring-outer" aria-hidden="true" />
              <span className="bridge-center-ring bridge-center-ring-mid" aria-hidden="true" />
              <span className="bridge-center-ring bridge-center-ring-inner" aria-hidden="true" />
              <div className="bridge-center-core">
                <img src={SITE_CONFIG.assets.logoSquare} alt="GoodLog mark" className="bridge-center-logo" />
              </div>
            </div>
          </Reveal>
        </div>

        {NODES.map((node) => (
          <BridgeNode key={node.id} {...node} />
        ))}
      </div>
    </div>
  </section>
);
