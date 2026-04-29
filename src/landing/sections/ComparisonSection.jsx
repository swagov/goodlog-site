import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { Sparkles } from "@/components/ui/sparkles";
import {
  BadgeCheck,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Landmark,
  School,
  Sparkles as SparklesIcon,
  Trophy,
  UsersRound,
} from "lucide-react";
import { Reveal } from "../components/Reveal";
import { FONTS } from "../constants/fonts";

const PRIMARY_AUDIENCES = [
  {
    label: "IB students",
    icon: GraduationCap,
    tone: "green",
  },
  {
    label: "A-Level students",
    icon: BookOpenCheck,
    tone: "blue",
  },
  {
    label: "CAS coordinators",
    icon: ClipboardCheck,
    tone: "green",
  },
  {
    label: "School counselors",
    icon: Compass,
    tone: "purple",
  },
  {
    label: "Schools",
    icon: School,
    tone: "green",
  },
  {
    label: "Universities",
    icon: Landmark,
    tone: "blue",
  },
  {
    label: "Organizations",
    icon: Building2,
    tone: "blue",
  },
  {
    label: "Foundations",
    icon: HeartHandshake,
    tone: "purple",
  },
];

const SECONDARY_AUDIENCES = [
  {
    label: "Volunteering programs",
    icon: HandHeart,
    tone: "green",
  },
  {
    label: "Youth organizations",
    icon: UsersRound,
    tone: "blue",
  },
  {
    label: "Leadership teams",
    icon: BadgeCheck,
    tone: "green",
  },
  {
    label: "Competition mentors",
    icon: Trophy,
    tone: "purple",
  },
  {
    label: "Service partners",
    icon: HandHeart,
    tone: "green",
  },
  {
    label: "Opportunity providers",
    icon: BriefcaseBusiness,
    tone: "blue",
  },
  {
    label: "Advisors",
    icon: SparklesIcon,
    tone: "purple",
  },
  {
    label: "Portfolio reviewers",
    icon: FileCheck2,
    tone: "green",
  },
];

const AudienceLogo = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="audience-logo-item">
      <span className={`audience-logo-mark audience-logo-mark-${item.tone}`} aria-hidden="true">
        <Icon strokeWidth={1.9} />
      </span>
      <span>{item.label}</span>
    </div>
  );
};

export const ComparisonSection = () => (
  <section className="sect audience-strip-section" id="who-for" aria-labelledby="who-for-title">
    <div className="audience-strip-bg" aria-hidden="true">
      <Sparkles className="audience-strip-sparkles audience-strip-sparkles-green" density={18} color="#67B97D" opacity={0.38} size={2} />
      <Sparkles className="audience-strip-sparkles audience-strip-sparkles-blue" density={14} color="#0076FA" opacity={0.18} size={1.6} />
      <Sparkles className="audience-strip-sparkles audience-strip-sparkles-purple" density={14} color="#9F6DFF" opacity={0.2} size={1.6} />
    </div>

    <Reveal>
      <div className="audience-strip-copy">
        <p className="audience-strip-eyebrow" style={{ fontFamily: FONTS.text }}>
          Who GoodLog is for
        </p>
        <h2 id="who-for-title" className="audience-strip-title" style={{ fontFamily: FONTS.display }}>
          Built for the people behind <span className="brand-gradient-accent">meaningful student work.</span>
        </h2>
      </div>
    </Reveal>

    <Reveal delay={0.12}>
      <div className="audience-slider-card">
        <ProgressiveBlur direction="left" className="audience-slider-blur audience-slider-blur-left" />
        <ProgressiveBlur direction="right" className="audience-slider-blur audience-slider-blur-right" />

        <InfiniteSlider className="audience-slider-row" duration={36} gap={34}>
          {PRIMARY_AUDIENCES.map((item) => (
            <AudienceLogo key={item.label} item={item} />
          ))}
        </InfiniteSlider>

        <InfiniteSlider className="audience-slider-row audience-slider-row-secondary" duration={42} gap={34} reverse>
          {SECONDARY_AUDIENCES.map((item) => (
            <AudienceLogo key={item.label} item={item} />
          ))}
        </InfiniteSlider>
      </div>
    </Reveal>

    <div className="audience-strip-horizon" aria-hidden="true" />
  </section>
);
