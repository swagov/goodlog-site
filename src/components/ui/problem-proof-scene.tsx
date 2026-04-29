"use client";

import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { FONTS } from "@/landing/constants/fonts";
import { usePrefersReducedMotion } from "@/landing/hooks/usePrefersReducedMotion";
import { useInView } from "@/landing/hooks/useInView";

const PROBLEM_PROOF_SCENE_STYLES = `
  .problem-proof-root {
    position: relative;
    width: 100%;
  }

  .problem-proof-surface {
    position: relative;
    overflow: hidden;
    min-height: 640px;
    border-radius: 36px;
    padding: 30px;
    border: 1px solid rgba(255, 255, 255, 0.58);
    background:
      linear-gradient(180deg, rgba(255,255,255,0.46), rgba(255,255,255,0.18)),
      linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04));
    backdrop-filter: blur(22px) saturate(155%);
    -webkit-backdrop-filter: blur(22px) saturate(155%);
    box-shadow:
      0 28px 80px rgba(65, 87, 76, 0.12),
      inset 0 1px 0 rgba(255,255,255,0.58);
    isolation: isolate;
  }

  .problem-proof-surface::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 16% 20%, rgba(103,185,125,0.16), transparent 24%),
      radial-gradient(circle at 84% 16%, rgba(0,118,250,0.08), transparent 20%),
      radial-gradient(circle at 58% 64%, rgba(216,106,106,0.10), transparent 26%),
      linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
    pointer-events: none;
    z-index: 0;
  }

  .problem-proof-surface::after {
    content: "";
    position: absolute;
    inset: auto -8% -28% auto;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.52), transparent 72%);
    opacity: 0.7;
    filter: blur(10px);
    pointer-events: none;
    z-index: 0;
  }

  .problem-proof-orb {
    position: absolute;
    border-radius: 999px;
    pointer-events: none;
    filter: blur(24px);
    opacity: 0.72;
    z-index: 0;
  }

  .problem-proof-orb-a {
    inset: 8% auto auto 4%;
    width: 180px;
    height: 180px;
    background: radial-gradient(circle, rgba(103,185,125,0.22), transparent 70%);
  }

  .problem-proof-orb-b {
    inset: auto 2% 12% auto;
    width: 220px;
    height: 220px;
    background: radial-gradient(circle, rgba(0,118,250,0.14), transparent 72%);
  }

  .problem-proof-stage {
    position: relative;
    min-height: 580px;
    z-index: 1;
  }

  .problem-proof-student-anchor {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate3d(-46%, -46%, 0);
    width: min(100%, 320px);
    z-index: 5;
  }

  .problem-proof-connector {
    position: absolute;
    height: 1px;
    border-radius: 999px;
    transform-origin: 0 50%;
    background: linear-gradient(90deg, rgba(16,33,25,0.12), rgba(16,33,25,0.02));
    z-index: 1;
    pointer-events: none;
  }

  .problem-proof-connector::before,
  .problem-proof-connector::after {
    content: "";
    position: absolute;
    top: 50%;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    transform: translateY(-50%);
  }

  .problem-proof-connector::before {
    left: 0;
    background: rgba(16,33,25,0.12);
  }

  .problem-proof-connector::after {
    right: 0;
    background: rgba(216,106,106,0.22);
    box-shadow: 0 0 0 5px rgba(216,106,106,0.06);
  }

  .problem-artifact-shell {
    position: absolute;
    z-index: 2;
    width: var(--artifact-width, 200px);
    animation: problemArtifactFloat var(--artifact-float-duration, 11s) ease-in-out infinite;
    animation-delay: var(--artifact-float-delay, 0s);
    will-change: transform;
  }

  .problem-proof-root.problem-proof-reduced .problem-artifact-shell {
    animation: none;
  }

  .problem-artifact-card {
    position: relative;
    display: grid;
    gap: 12px;
    min-height: 124px;
    padding: 14px;
    border-radius: 24px;
    border: 1px solid rgba(255,255,255,0.54);
    background: linear-gradient(180deg, rgba(255,255,255,0.58), rgba(255,255,255,0.24));
    box-shadow: 0 22px 46px rgba(77, 94, 86, 0.10), inset 0 1px 0 rgba(255,255,255,0.65);
    backdrop-filter: blur(20px) saturate(145%);
    -webkit-backdrop-filter: blur(20px) saturate(145%);
    transform: translate3d(0, 0, 0) rotate(var(--artifact-rotate, 0deg));
    transform-origin: center center;
    transition:
      opacity .72s cubic-bezier(.22,1,.36,1),
      transform .72s cubic-bezier(.22,1,.36,1),
      box-shadow .34s cubic-bezier(.22,1,.36,1),
      border-color .34s ease;
  }

  .problem-artifact-card[data-visible="false"] {
    opacity: 0;
    transform: translate3d(0, 26px, 0) scale(.98) rotate(var(--artifact-rotate, 0deg));
  }

  .problem-artifact-card[data-visible="true"] {
    opacity: 1;
    transition-delay: var(--artifact-enter-delay, 0ms);
  }

  .problem-artifact-card:hover {
    transform: translate3d(0, -6px, 0) rotate(var(--artifact-rotate, 0deg));
    box-shadow: 0 28px 56px rgba(77, 94, 86, 0.14), inset 0 1px 0 rgba(255,255,255,0.72);
    border-color: rgba(255,255,255,0.72);
  }

  .problem-artifact-card[data-tone="warning"] {
    background: linear-gradient(180deg, rgba(255,248,240,0.72), rgba(255,248,240,0.30));
  }

  .problem-artifact-card[data-tone="danger"] {
    background: linear-gradient(180deg, rgba(255,245,244,0.72), rgba(255,245,244,0.28));
  }

  .problem-artifact-card[data-tone="neutral"] {
    background: linear-gradient(180deg, rgba(247,250,249,0.66), rgba(247,250,249,0.24));
  }

  .problem-artifact-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .problem-artifact-label {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 28px;
    padding: 0 10px;
    border-radius: 999px;
    background: rgba(255,255,255,0.46);
    border: 1px solid rgba(255,255,255,0.52);
    font-family: ${FONTS.mono};
    font-size: 10px;
    letter-spacing: 1.05px;
    text-transform: uppercase;
    color: var(--brand-ink-soft);
    white-space: nowrap;
  }

  .problem-artifact-label svg {
    width: 13px;
    height: 13px;
    flex-shrink: 0;
  }

  .problem-artifact-content {
    display: grid;
    gap: 6px;
  }

  .problem-artifact-title {
    font-family: ${FONTS.display};
    font-size: 18px;
    line-height: 1.04;
    letter-spacing: -0.04em;
    color: var(--brand-ink);
  }

  .problem-artifact-body {
    font-family: ${FONTS.text};
    font-size: 12.75px;
    line-height: 1.58;
    letter-spacing: -0.015em;
    color: var(--brand-ink-soft);
  }

  .problem-artifact-meta {
    font-family: ${FONTS.text};
    font-size: 11px;
    line-height: 1.45;
    color: rgba(16,33,25,0.58);
  }

  .problem-artifact-figure {
    position: relative;
    overflow: hidden;
    border-radius: 18px;
    aspect-ratio: 1.45;
    background: linear-gradient(135deg, rgba(114,151,124,0.20), rgba(122,150,178,0.16));
    border: 1px solid rgba(255,255,255,0.44);
  }

  .problem-artifact-figure img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .problem-artifact-figure::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(16,33,25,0.12));
    pointer-events: none;
  }

  .problem-status-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 28px;
    padding: 0 10px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.46);
    font-family: ${FONTS.text};
    font-size: 11px;
    font-weight: 600;
    letter-spacing: -0.01em;
    white-space: nowrap;
  }

  .problem-status-badge[data-tone="danger"] {
    background: rgba(216,106,106,0.10);
    border-color: rgba(216,106,106,0.18);
    color: var(--brand-red-deep);
  }

  .problem-status-badge[data-tone="warning"] {
    background: rgba(227,163,110,0.12);
    border-color: rgba(227,163,110,0.18);
    color: #9a6236;
  }

  .problem-status-badge[data-tone="success"] {
    background: rgba(103,185,125,0.12);
    border-color: rgba(103,185,125,0.18);
    color: var(--brand-green-deep);
  }

  .problem-status-badge[data-tone="neutral"] {
    background: rgba(16,33,25,0.06);
    border-color: rgba(16,33,25,0.08);
    color: var(--brand-ink-soft);
  }

  .problem-proof-item {
    position: relative;
    display: grid;
    gap: 10px;
    padding: 20px 20px 20px 22px;
    border-radius: 24px;
    border: 1px solid rgba(255,255,255,0.52);
    background: linear-gradient(180deg, rgba(255,255,255,0.44), rgba(255,255,255,0.18));
    box-shadow: 0 22px 48px rgba(77, 94, 86, 0.08), inset 0 1px 0 rgba(255,255,255,0.52);
    backdrop-filter: blur(18px) saturate(145%);
    -webkit-backdrop-filter: blur(18px) saturate(145%);
    overflow: hidden;
  }

  .problem-proof-item::before {
    content: "";
    position: absolute;
    left: 0;
    top: 18px;
    bottom: 18px;
    width: 3px;
    border-radius: 999px;
    background: linear-gradient(180deg, rgba(216,106,106,0.72), rgba(103,185,125,0.42));
  }

  .problem-proof-item-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }

  .problem-proof-item-index {
    font-family: ${FONTS.mono};
    font-size: 10px;
    letter-spacing: 1.15px;
    text-transform: uppercase;
    color: rgba(16,33,25,0.52);
  }

  .problem-proof-item-title {
    font-family: ${FONTS.display};
    font-size: 22px;
    line-height: 1.06;
    letter-spacing: -0.04em;
    color: var(--brand-ink);
  }

  .problem-proof-item-copy {
    font-family: ${FONTS.text};
    font-size: 14px;
    line-height: 1.7;
    letter-spacing: -0.014em;
    color: var(--brand-ink-soft);
    max-width: 34ch;
  }

  .problem-student-card {
    position: relative;
    overflow: hidden;
    padding: 16px;
    border-radius: 30px;
    border: 1px solid rgba(255,255,255,0.68);
    background:
      linear-gradient(180deg, rgba(255,255,255,0.78), rgba(255,255,255,0.38)),
      linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02));
    box-shadow:
      0 26px 68px rgba(66, 84, 76, 0.16),
      inset 0 1px 0 rgba(255,255,255,0.74);
    backdrop-filter: blur(22px) saturate(160%);
    -webkit-backdrop-filter: blur(22px) saturate(160%);
  }

  .problem-student-card::before {
    content: "";
    position: absolute;
    inset: -26% auto auto -16%;
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(103,185,125,0.14), transparent 70%);
    pointer-events: none;
  }

  .problem-student-card::after {
    content: "";
    position: absolute;
    inset: auto -18% -20% auto;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(216,106,106,0.10), transparent 70%);
    pointer-events: none;
  }

  .problem-student-header,
  .problem-student-summary,
  .problem-student-metrics,
  .problem-student-readiness,
  .problem-student-warning {
    position: relative;
    z-index: 1;
  }

  .problem-student-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 14px;
    margin-bottom: 18px;
  }

  .problem-student-persona {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .problem-student-avatar {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid rgba(255,255,255,0.74);
    box-shadow: 0 12px 24px rgba(65, 87, 76, 0.10);
    flex-shrink: 0;
  }

  .problem-student-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .problem-student-name {
    font-family: ${FONTS.display};
    font-size: 24px;
    line-height: 1.02;
    letter-spacing: -0.045em;
    color: var(--brand-ink);
  }

  .problem-student-track {
    margin-top: 4px;
    font-family: ${FONTS.text};
    font-size: 12px;
    line-height: 1.5;
    letter-spacing: -0.012em;
    color: var(--brand-ink-soft);
  }

  .problem-student-summary {
    display: grid;
    gap: 10px;
    margin-bottom: 16px;
    padding: 14px;
    border-radius: 22px;
    border: 1px solid rgba(255,255,255,0.56);
    background: rgba(255,255,255,0.42);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.55);
  }

  .problem-student-summary-label {
    font-family: ${FONTS.mono};
    font-size: 10px;
    letter-spacing: 1.05px;
    text-transform: uppercase;
    color: rgba(16,33,25,0.52);
  }

  .problem-student-summary-title {
    font-family: ${FONTS.display};
    font-size: 19px;
    line-height: 1.08;
    letter-spacing: -0.035em;
    color: var(--brand-ink);
  }

  .problem-student-summary-copy {
    font-family: ${FONTS.text};
    font-size: 12.8px;
    line-height: 1.58;
    letter-spacing: -0.012em;
    color: var(--brand-ink-soft);
  }

  .problem-student-metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 16px;
  }

  .problem-student-metric {
    display: grid;
    gap: 5px;
    padding: 12px 10px;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.54);
    background: rgba(255,255,255,0.34);
    text-align: center;
  }

  .problem-student-metric-value {
    font-family: ${FONTS.display};
    font-size: 26px;
    line-height: 1;
    letter-spacing: -0.05em;
    color: var(--brand-ink);
  }

  .problem-student-metric[data-emphasis="danger"] .problem-student-metric-value {
    color: var(--brand-red-deep);
  }

  .problem-student-metric-label {
    font-family: ${FONTS.text};
    font-size: 11px;
    line-height: 1.45;
    color: var(--brand-ink-soft);
  }

  .problem-student-readiness {
    display: grid;
    gap: 8px;
    margin-bottom: 14px;
  }

  .problem-student-readiness-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .problem-student-readiness-label {
    font-family: ${FONTS.text};
    font-size: 12px;
    font-weight: 600;
    color: var(--brand-ink);
    letter-spacing: -0.012em;
  }

  .problem-student-readiness-value {
    font-family: ${FONTS.text};
    font-size: 12px;
    font-weight: 600;
    color: var(--brand-red-deep);
    letter-spacing: -0.012em;
  }

  .problem-student-progress-track {
    overflow: hidden;
    height: 8px;
    border-radius: 999px;
    background: rgba(16,33,25,0.08);
  }

  .problem-student-progress-fill {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, rgba(216,106,106,0.9), rgba(227,163,110,0.82), rgba(103,185,125,0.72));
    width: 0;
    transition: width 1.2s cubic-bezier(.22,1,.36,1) .15s;
  }

  .problem-student-card[data-active="true"] .problem-student-progress-fill {
    width: var(--readiness-width, 0%);
  }

  .problem-student-warning {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 18px;
    border: 1px solid rgba(216,106,106,0.16);
    background: rgba(216,106,106,0.08);
  }

  .problem-student-warning-copy {
    font-family: ${FONTS.text};
    font-size: 12px;
    line-height: 1.55;
    letter-spacing: -0.012em;
    color: var(--brand-red-deep);
  }

  .problem-proof-caption {
    position: absolute;
    left: 30px;
    right: 30px;
    bottom: 24px;
    display: flex;
    justify-content: center;
    text-align: center;
    z-index: 1;
  }

  .problem-proof-caption span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 36px;
    padding: 0 16px;
    border-radius: 999px;
    background: rgba(255,255,255,0.40);
    border: 1px solid rgba(255,255,255,0.48);
    font-family: ${FONTS.text};
    font-size: 12.5px;
    line-height: 1.4;
    color: var(--brand-ink-soft);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }

  @keyframes problemArtifactFloat {
    0%, 100% { transform: translate3d(0, 0, 0); }
    50% { transform: translate3d(0, -8px, 0); }
  }

  @media (max-width: 1120px) {
    .problem-proof-surface {
      min-height: 600px;
      padding: 26px;
    }

    .problem-proof-stage {
      min-height: 540px;
    }

    .problem-proof-student-anchor {
      transform: translate3d(-48%, -45%, 0);
      width: min(100%, 300px);
    }

    .problem-artifact-shell {
      width: var(--artifact-width-tablet, var(--artifact-width, 180px));
    }
  }

  @media (max-width: 860px) {
    .problem-proof-surface {
      min-height: unset;
      padding: 22px 18px 18px;
      border-radius: 28px;
    }

    .problem-proof-stage {
      min-height: unset;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .problem-proof-student-anchor {
      position: relative;
      left: auto;
      top: auto;
      transform: none;
      width: 100%;
      max-width: 320px;
      margin: 0 auto 4px;
      grid-column: 1 / -1;
    }

    .problem-proof-connector {
      display: none;
    }

    .problem-artifact-shell {
      position: relative;
      inset: auto !important;
      width: 100% !important;
      animation: none;
    }

    .problem-artifact-card {
      min-height: 116px;
      transform: none !important;
    }

    .problem-artifact-card:hover {
      transform: translate3d(0, -4px, 0) !important;
    }

    .problem-proof-caption {
      position: relative;
      left: auto;
      right: auto;
      bottom: auto;
      margin-top: 14px;
    }
  }

  @media (max-width: 560px) {
    .problem-proof-stage {
      grid-template-columns: 1fr;
    }

    .problem-proof-surface {
      padding: 18px 14px 14px;
      border-radius: 24px;
    }

    .problem-student-card {
      padding: 14px;
      border-radius: 26px;
    }

    .problem-student-header {
      gap: 10px;
    }

    .problem-student-name {
      font-size: 22px;
    }

    .problem-student-summary-title {
      font-size: 18px;
    }

    .problem-student-metrics {
      gap: 8px;
    }

    .problem-student-metric {
      padding: 10px 8px;
      border-radius: 18px;
    }

    .problem-student-metric-value {
      font-size: 23px;
    }

    .problem-artifact-card {
      border-radius: 22px;
      padding: 13px;
    }

    .problem-artifact-title {
      font-size: 17px;
    }

    .problem-proof-item {
      padding: 18px 16px 18px 18px;
      border-radius: 22px;
    }

    .problem-proof-item-title {
      font-size: 20px;
    }
  }
`;

type BadgeTone = "neutral" | "warning" | "danger" | "success";
type ArtifactKind = "note" | "photo" | "email" | "calendar" | "certificate" | "chat";

interface ProblemStatusBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

interface ProblemProofItemProps extends HTMLAttributes<HTMLDivElement> {
  index: string;
  title: string;
  description: string;
  status: string;
}

export interface ProblemStudentCardProps extends HTMLAttributes<HTMLDivElement> {
  name?: string;
  track?: string;
  summaryTitle?: string;
  summary?: string;
  hours?: number;
  entries?: number;
  verified?: number;
  readiness?: number;
  statusLabel?: string;
  issueLabel?: string;
  avatarUrl?: string;
  active?: boolean;
}

interface ProblemArtifactCardProps extends HTMLAttributes<HTMLDivElement> {
  kind: ArtifactKind;
  label: string;
  title: string;
  description: string;
  meta: string;
  tone?: BadgeTone;
  visible?: boolean;
  imageSrc?: string;
  badgeLabel?: string;
  badgeTone?: BadgeTone;
  index?: number;
  desktopStyle?: CSSProperties;
}

const ARTIFACTS: Array<Omit<ProblemArtifactCardProps, "visible" | "index"> & { id: string }> = [
  {
    id: "notes",
    kind: "note",
    label: "Notes",
    title: "Reflection draft",
    description: "Need to turn the voice memo into a proper CAS reflection before Friday.",
    meta: "Exists, but not linked to any record",
    tone: "warning",
    badgeLabel: "Needs structure",
    badgeTone: "warning",
    desktopStyle: { top: "4%", left: "0%", width: "198px", ["--artifact-rotate" as string]: "-5deg", ["--artifact-float-delay" as string]: "-1.6s" },
  },
  {
    id: "email",
    kind: "email",
    label: "Email",
    title: "Volunteer confirmation",
    description: "Thanks again for helping at Saturday's beach cleanup. Great initiative.",
    meta: "Coordinator signature not attached",
    tone: "danger",
    badgeLabel: "Missing verification",
    badgeTone: "danger",
    desktopStyle: { top: "6%", right: "2%", width: "214px", ["--artifact-rotate" as string]: "4deg", ["--artifact-float-delay" as string]: "-2.1s" },
  },
  {
    id: "calendar",
    kind: "calendar",
    label: "Calendar",
    title: "Beach cleanup",
    description: "Sat 16 Mar • 3:00 PM to 6:00 PM • Jumeirah Coast",
    meta: "Event happened, but hours are still manual",
    tone: "neutral",
    badgeLabel: "Not submitted",
    badgeTone: "neutral",
    desktopStyle: { top: "38%", left: "-1%", width: "202px", ["--artifact-rotate" as string]: "-3deg", ["--artifact-float-delay" as string]: "-0.8s" },
  },
  {
    id: "photo",
    kind: "photo",
    label: "Photo evidence",
    title: "Service day image",
    description: "Real evidence exists, but without context it does not become trustworthy proof.",
    meta: "Saved in camera roll only",
    tone: "warning",
    imageSrc:
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=800&q=80",
    badgeLabel: "Context missing",
    badgeTone: "warning",
    desktopStyle: { top: "53%", right: "4%", width: "222px", ["--artifact-rotate" as string]: "3deg", ["--artifact-float-delay" as string]: "-1.1s" },
  },
  {
    id: "certificate",
    kind: "certificate",
    label: "PDF",
    title: "Innovation challenge.pdf",
    description: "Participation certificate uploaded to downloads months ago, never added to the portfolio.",
    meta: "Valuable proof, disconnected from the story",
    tone: "neutral",
    badgeLabel: "Not attached",
    badgeTone: "neutral",
    desktopStyle: { bottom: "8%", left: "18%", width: "206px", ["--artifact-rotate" as string]: "-2deg", ["--artifact-float-delay" as string]: "-2.8s" },
  },
  {
    id: "chat",
    kind: "chat",
    label: "Chat",
    title: "Mentor confirmation",
    description: "Can confirm Mia led the workshop team and coordinated student volunteers.",
    meta: "Buried in messages, hard to surface later",
    tone: "danger",
    badgeLabel: "Trust exists, system doesn't",
    badgeTone: "danger",
    desktopStyle: { bottom: "16%", right: "25%", width: "214px", ["--artifact-rotate" as string]: "2deg", ["--artifact-float-delay" as string]: "-1.9s" },
  },
];

const CONNECTORS = [
  { top: "18%", left: "26%", width: 138, rotate: 25 },
  { top: "18%", left: "58%", width: 112, rotate: -24 },
  { top: "46%", left: "24%", width: 130, rotate: 6 },
  { top: "54%", left: "58%", width: 142, rotate: -8 },
  { top: "72%", left: "35%", width: 114, rotate: -26 },
  { top: "68%", left: "55%", width: 110, rotate: 28 },
];

function ArtifactIcon({ kind }: { kind: ArtifactKind }) {
  const commonProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
  };

  switch (kind) {
    case "note":
      return (
        <svg {...commonProps}>
          <path d="M7 3h10a2 2 0 0 1 2 2v14l-4-3H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
          <path d="M9 8h6M9 12h4" />
        </svg>
      );
    case "email":
      return (
        <svg {...commonProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...commonProps}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" />
        </svg>
      );
    case "certificate":
      return (
        <svg {...commonProps}>
          <path d="M14 2H7a2 2 0 0 0-2 2v16l4-2 4 2 4-2 4 2V8Z" />
          <path d="M14 2v6h6" />
          <path d="M9 12h6M9 15h5" />
        </svg>
      );
    case "chat":
      return (
        <svg {...commonProps}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2Z" />
        </svg>
      );
    case "photo":
      return (
        <svg {...commonProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="m21 15-4.5-4.5L8 19" />
        </svg>
      );
    default:
      return null;
  }
}

export function ProblemStatusBadge({ children, tone = "neutral", className }: ProblemStatusBadgeProps) {
  return (
    <span className={cn("problem-status-badge", className)} data-tone={tone}>
      {children}
    </span>
  );
}

export function ProblemProofItem({
  index,
  title,
  description,
  status,
  className,
  ...props
}: ProblemProofItemProps) {
  return (
    <article className={cn("problem-proof-item", className)} {...props}>
      <div className="problem-proof-item-top">
        <span className="problem-proof-item-index">{index}</span>
        <ProblemStatusBadge tone={index === "03" ? "danger" : index === "02" ? "warning" : "neutral"}>
          {status}
        </ProblemStatusBadge>
      </div>
      <h3 className="problem-proof-item-title">{title}</h3>
      <p className="problem-proof-item-copy">{description}</p>
    </article>
  );
}

export function ProblemStudentCard({
  name = "Mia Chen",
  track = "IB Diploma • Grade 11",
  summaryTitle = "Latest impact trail",
  summary = "Beach cleanup, peer tutoring, and workshop leadership all happened. The record is still fragmented.",
  hours = 148,
  entries = 12,
  verified = 0,
  readiness = 34,
  statusLabel = "Incomplete record",
  issueLabel = "Coordinator confirmation missing. Evidence exists, but it is still disconnected.",
  avatarUrl = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
  active = false,
  className,
  style,
  ...props
}: ProblemStudentCardProps) {
  return (
    <article
      className={cn("problem-student-card", className)}
      data-active={active}
      style={{
        ...style,
        ["--readiness-width" as string]: `${Math.max(0, Math.min(readiness, 100))}%`,
      }}
      {...props}
    >
      <div className="problem-student-header">
        <div className="problem-student-persona">
          <div className="problem-student-avatar">
            <img
              src={avatarUrl}
              alt={`${name} profile`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <div className="problem-student-name">{name}</div>
            <div className="problem-student-track">{track}</div>
          </div>
        </div>
        <ProblemStatusBadge tone="danger">{statusLabel}</ProblemStatusBadge>
      </div>

      <div className="problem-student-summary">
        <div className="problem-student-summary-label">{summaryTitle}</div>
        <div className="problem-student-summary-title">Meaningful effort, weak record</div>
        <p className="problem-student-summary-copy">{summary}</p>
      </div>

      <div className="problem-student-metrics">
        <div className="problem-student-metric">
          <div className="problem-student-metric-value">{hours}</div>
          <div className="problem-student-metric-label">Hours logged</div>
        </div>
        <div className="problem-student-metric">
          <div className="problem-student-metric-value">{entries}</div>
          <div className="problem-student-metric-label">Entries</div>
        </div>
        <div className="problem-student-metric" data-emphasis="danger">
          <div className="problem-student-metric-value">{verified}</div>
          <div className="problem-student-metric-label">Verified</div>
        </div>
      </div>

      <div className="problem-student-readiness">
        <div className="problem-student-readiness-top">
          <span className="problem-student-readiness-label">Portfolio readiness</span>
          <span className="problem-student-readiness-value">{readiness}%</span>
        </div>
        <div className="problem-student-progress-track">
          <div className="problem-student-progress-fill" />
        </div>
      </div>

      <div className="problem-student-warning">
        <p className="problem-student-warning-copy">{issueLabel}</p>
        <ProblemStatusBadge tone="danger">Low trust</ProblemStatusBadge>
      </div>
    </article>
  );
}

export function ProblemArtifactCard({
  kind,
  label,
  title,
  description,
  meta,
  tone = "neutral",
  visible = false,
  imageSrc,
  badgeLabel,
  badgeTone = "neutral",
  index = 0,
  desktopStyle,
  className,
  style,
  ...props
}: ProblemArtifactCardProps) {
  return (
    <div
      className="problem-artifact-shell"
      style={{
        ...desktopStyle,
        ...style,
        ["--artifact-enter-delay" as string]: `${index * 90}ms`,
      }}
    >
      <article
        className={cn("problem-artifact-card", className)}
        data-tone={tone}
        data-visible={visible}
        {...props}
      >
        <div className="problem-artifact-top">
          <span className="problem-artifact-label">
            <ArtifactIcon kind={kind} />
            {label}
          </span>
          {badgeLabel ? <ProblemStatusBadge tone={badgeTone}>{badgeLabel}</ProblemStatusBadge> : null}
        </div>

        {imageSrc ? (
          <div className="problem-artifact-figure">
            <img
              src={imageSrc}
              alt={title}
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : null}

        <div className="problem-artifact-content">
          <div className="problem-artifact-title">{title}</div>
          <p className="problem-artifact-body">{description}</p>
          <div className="problem-artifact-meta">{meta}</div>
        </div>
      </article>
    </div>
  );
}

export function ProblemProofScene() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [ref, isVisible] = useInView(0.18);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    setIsActive(true);
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={cn("problem-proof-root", prefersReducedMotion && "problem-proof-reduced")}
    >
      <style>{PROBLEM_PROOF_SCENE_STYLES}</style>

      <div className="problem-proof-surface">
        <div className="problem-proof-orb problem-proof-orb-a" aria-hidden="true" />
        <div className="problem-proof-orb problem-proof-orb-b" aria-hidden="true" />

        <div className="problem-proof-stage">
          {CONNECTORS.map((connector, index) => (
            <span
              key={`connector-${index}`}
              className="problem-proof-connector"
              aria-hidden="true"
              style={{
                top: connector.top,
                left: connector.left,
                width: connector.width,
                transform: `rotate(${connector.rotate}deg)`,
              }}
            />
          ))}

          <div className="problem-proof-student-anchor">
            <ProblemStudentCard active={isActive} />
          </div>

          {ARTIFACTS.map((artifact, index) => (
            <ProblemArtifactCard
              key={artifact.id}
              {...artifact}
              visible={isVisible}
              index={index}
            />
          ))}
        </div>

        <div className="problem-proof-caption">
          <span>All of this belongs to one student story. None of it forms a credible record on its own.</span>
        </div>
      </div>
    </div>
  );
}
