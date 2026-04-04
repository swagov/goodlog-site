"use client";

import React, { type HTMLAttributes, useEffect, useRef } from "react";
import { BadgeCheck, Check, Flame, Handshake } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { FONTS } from "@/landing/constants/fonts";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }

  .cinematic-hero-root {
      --hero-ink: #102119;
      --hero-accent: #166534;
      --hero-accent-soft: rgba(22, 101, 52, 0.16);
      --hero-highlight: rgba(173, 230, 209, 0.32);
      --hero-peach: rgba(255, 214, 196, 0.28);
      --hero-border: rgba(255, 255, 255, 0.48);
      --hero-panel: rgba(255, 255, 255, 0.3);
      --hero-panel-strong: rgba(255, 255, 255, 0.42);
      --hero-copy: rgba(16, 33, 25, 0.72);
      font-family: ${FONTS.text};
  }

  .hero-display {
      font-family: ${FONTS.display};
  }

  .hero-copy-tone {
      color: var(--hero-copy);
      font-family: ${FONTS.text};
  }

  .hero-button-minimal {
      min-width: 190px;
      padding: 16px 26px;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.46);
      background: linear-gradient(180deg, rgba(255,255,255,0.48), rgba(255,255,255,0.26));
      box-shadow: 0 18px 38px rgba(78,94,86,0.12), inset 0 1px 1px rgba(255,255,255,0.85);
      color: #102119;
      font-family: ${FONTS.text};
      font-size: 15px;
      font-weight: 600;
      letter-spacing: -0.16px;
      text-decoration: none;
      backdrop-filter: blur(20px) saturate(155%);
      -webkit-backdrop-filter: blur(20px) saturate(155%);
      transition: transform .28s cubic-bezier(.16,1,.3,1), box-shadow .28s ease, background .28s ease;
  }

  .hero-button-minimal:hover {
      transform: translateY(-2px);
      box-shadow: 0 24px 42px rgba(78,94,86,0.16), inset 0 1px 1px rgba(255,255,255,0.9);
  }

  .hero-button-primary {
      background: linear-gradient(135deg, rgba(23,101,82,.92), rgba(46,126,105,.82));
      border-color: rgba(255,255,255,.22);
      color: #fff;
      box-shadow: 0 20px 42px rgba(22,101,52,.2);
  }

  .hero-button-secondary {
      background: rgba(255,255,255,.36);
      color: #1c3128;
  }

  .hero-card-layout {
      grid-template-columns: minmax(0, 1.02fr) minmax(320px, 0.98fr) minmax(0, 0.72fr);
  }

  .hero-brand-lockup {
      align-self: flex-start;
      padding-top: 36px;
  }

  .hero-brand-wordmark {
      font-family: ${FONTS.text};
      font-size: clamp(3.2rem, 5.2vw, 5rem);
      font-weight: 650;
      line-height: 0.92;
      letter-spacing: -0.055em;
      color: rgba(16, 33, 25, 0.94);
  }

  .hero-brand-kicker {
      font-family: ${FONTS.text};
      font-size: 12px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: rgba(28, 49, 40, 0.55);
      margin-bottom: 10px;
      text-align: right;
  }

  .hero-copy-cluster {
      max-width: 27rem;
  }

  @media (max-width: 1024px) {
      .hero-card-layout {
          grid-template-columns: 1fr;
      }

      .hero-brand-lockup {
          align-self: center;
          padding-top: 0;
          text-align: center;
      }

      .hero-brand-kicker {
          text-align: center;
      }
  }

  .hero-atmosphere {
      position: absolute;
      inset: 0;
      background:
          radial-gradient(circle at 14% 18%, rgba(173, 230, 209, 0.46), transparent 24%),
          radial-gradient(circle at 84% 12%, rgba(255, 214, 196, 0.34), transparent 24%),
          radial-gradient(circle at 50% 42%, rgba(255,255,255,0.58), transparent 34%);
      pointer-events: none;
  }

  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.05; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .bg-grid-theme {
      background-size: 60px 60px;
      background-image:
          linear-gradient(to right, color-mix(in srgb, var(--color-foreground) 5%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in srgb, var(--color-foreground) 5%, transparent) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  .text-3d-matte {
      color: var(--hero-ink);
      text-shadow:
          0 12px 32px rgba(78, 94, 86, 0.12),
          0 2px 4px rgba(16, 33, 25, 0.08);
  }

  .text-silver-matte {
      background: linear-gradient(180deg, #102119 0%, #166534 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: drop-shadow(0px 2px 6px rgba(78, 94, 86, 0.04));
  }

  .text-card-silver-matte {
      background: linear-gradient(180deg, #102119 0%, rgba(16, 33, 25, 0.58) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter:
          drop-shadow(0px 12px 28px rgba(78, 94, 86, 0.1))
          drop-shadow(0px 3px 8px rgba(16, 33, 25, 0.08));
  }

  .premium-depth-card {
      background:
          linear-gradient(145deg, rgba(255, 255, 255, 0.46) 0%, rgba(244, 248, 244, 0.3) 42%, rgba(229, 239, 233, 0.2) 100%);
      backdrop-filter: blur(28px) saturate(155%);
      -webkit-backdrop-filter: blur(28px) saturate(155%);
      box-shadow:
          0 40px 100px -28px rgba(78, 94, 86, 0.16),
          0 18px 36px -18px rgba(78, 94, 86, 0.12),
          inset 0 1px 1px rgba(255, 255, 255, 0.7),
          inset 0 -1px 2px rgba(120, 134, 126, 0.1);
      border: 1px solid var(--hero-border);
      position: relative;
      isolation: isolate;
  }

  .premium-depth-card::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background:
          radial-gradient(circle at 18% 16%, var(--hero-highlight) 0%, transparent 28%),
          radial-gradient(circle at 84% 20%, var(--hero-peach) 0%, transparent 28%),
          linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04));
      pointer-events: none;
      z-index: 1;
  }

  .premium-depth-card::after {
      content: "";
      position: absolute;
      inset: 1px;
      border-radius: inherit;
      border: 1px solid rgba(255, 255, 255, 0.24);
      opacity: 0.8;
      pointer-events: none;
      z-index: 2;
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.28) 0%, transparent 42%);
      mix-blend-mode: screen; transition: opacity 0.3s ease;
  }

  .iphone-bezel {
      background: linear-gradient(180deg, #1a231f 0%, #0e1311 100%);
      box-shadow:
          inset 0 0 0 2px rgba(144, 160, 152, 0.72),
          inset 0 0 0 7px #000,
          0 40px 80px -15px rgba(26, 34, 29, 0.5),
          0 15px 25px -5px rgba(26, 34, 29, 0.32);
      transform-style: preserve-3d;
  }

  .hardware-btn {
      background: linear-gradient(90deg, #44504a 0%, #171d1a 100%);
      box-shadow:
          -2px 0 5px rgba(0,0,0,0.36),
          inset -1px 0 1px rgba(255,255,255,0.1),
          inset 1px 0 2px rgba(0,0,0,0.4);
      border-left: 1px solid rgba(255,255,255,0.04);
  }

  .screen-glare {
      background: linear-gradient(110deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 45%);
  }

  .widget-depth {
      background: linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%);
      box-shadow:
          0 10px 20px rgba(0,0,0,0.22),
          inset 0 1px 1px rgba(255,255,255,0.08),
          inset 0 -1px 1px rgba(0,0,0,0.4);
      border: 1px solid rgba(255,255,255,0.05);
  }

  .phone-surface {
      background: linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%);
      border: 1px solid rgba(255,255,255,0.06);
      box-shadow: 0 12px 24px rgba(0,0,0,0.24), inset 0 1px 1px rgba(255,255,255,0.04);
  }

  .phone-pill {
      border: 1px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.05);
      box-shadow: inset 0 1px 1px rgba(255,255,255,0.03);
  }

  .phone-tabbar {
      background: linear-gradient(180deg, rgba(6,10,9,0.2) 0%, rgba(6,10,9,0.44) 100%);
      border-top: 1px solid rgba(255,255,255,0.06);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
  }

  .progress-visual {
      --progress: 0;
      position: relative;
      width: 176px;
      height: 176px;
      border-radius: 999px;
      background:
        radial-gradient(circle at center, rgba(5,9,20,1) 58%, transparent 59%),
        conic-gradient(from -90deg, #3B82F6 calc(var(--progress) * 1%), rgba(255,255,255,0.04) 0);
      box-shadow:
        0 15px 25px rgba(0,0,0,0.28),
        inset 0 1px 1px rgba(255,255,255,0.05);
  }

  .progress-visual::before {
      content: "";
      position: absolute;
      inset: 12px;
      border-radius: 999px;
      background: linear-gradient(180deg, rgba(9,18,16,0.98), rgba(10,19,17,0.9));
      box-shadow: inset 0 1px 1px rgba(255,255,255,0.03);
  }

  .floating-badge-left {
      left: -46px;
      top: 28px;
  }

  .floating-badge-right {
      right: -46px;
      bottom: 54px;
  }

  .phone-label {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: rgba(209, 250, 229, 0.42);
  }

  .phone-value {
      font-size: 20px;
      line-height: 1;
      font-weight: 650;
      letter-spacing: -0.04em;
      color: #ffffff;
  }

  .phone-meta {
      font-size: 10px;
      font-weight: 500;
      line-height: 1.35;
      color: rgba(209, 250, 229, 0.55);
  }

  .phone-row-title {
      font-size: 11px;
      line-height: 1.2;
      font-weight: 600;
      color: #ffffff;
      letter-spacing: -0.01em;
  }

  .phone-row-copy {
      font-size: 10px;
      line-height: 1.35;
      color: rgba(209, 250, 229, 0.45);
  }

  @media (max-width: 768px) {
      .floating-badge {
          gap: 12px;
          padding: 11px 13px;
      }

      .floating-badge-left {
          left: -48px !important;
          top: 14px !important;
          transform: scale(0.84);
          transform-origin: left top;
      }

      .floating-badge-right {
          right: -48px !important;
          bottom: 18px !important;
          transform: scale(0.84);
          transform-origin: right bottom;
      }
  }

  @media (max-width: 480px) {
      .floating-badge-left {
          left: -56px !important;
          top: 10px !important;
          transform: scale(0.8);
      }

      .floating-badge-right {
          right: -56px !important;
          bottom: 12px !important;
          transform: scale(0.8);
      }
  }

  .floating-ui-badge {
      background: linear-gradient(135deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.18) 100%);
      backdrop-filter: blur(22px) saturate(150%);
      -webkit-backdrop-filter: blur(22px) saturate(150%);
      box-shadow:
          0 0 0 1px rgba(255, 255, 255, 0.5),
          0 25px 50px -18px rgba(78, 94, 86, 0.16),
          inset 0 1px 1px rgba(255,255,255,0.8),
          inset 0 -1px 1px rgba(152,166,157,0.12);
  }

  .btn-modern-light, .btn-modern-dark {
      transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }

  .btn-modern-light {
      background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%);
      color: #0F172A;
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.1), 0 12px 24px -4px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }

  .btn-modern-light:hover {
      transform: translateY(-3px);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 6px 12px -2px rgba(0,0,0,0.15), 0 20px 32px -6px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }

  .btn-modern-light:active {
      transform: translateY(1px);
      background: linear-gradient(180deg, #F1F5F9 0%, #E2E8F0 100%);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.1), inset 0 3px 6px rgba(0,0,0,0.1), inset 0 0 0 1px rgba(0,0,0,0.02);
  }

  .btn-modern-dark {
      background: linear-gradient(180deg, #27272A 0%, #18181B 100%);
      color: #FFFFFF;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 2px 4px rgba(0,0,0,0.6), 0 12px 24px -4px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.15), inset 0 -3px 6px rgba(0,0,0,0.8);
  }

  .btn-modern-dark:hover {
      transform: translateY(-3px);
      background: linear-gradient(180deg, #3F3F46 0%, #27272A 100%);
      box-shadow: 0 0 0 1px rgba(255,255,255,0.15), 0 6px 12px -2px rgba(0,0,0,0.7), 0 20px 32px -6px rgba(0,0,0,1), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -3px 6px rgba(0,0,0,0.8);
  }

  .btn-modern-dark:active {
      transform: translateY(1px);
      background: #18181B;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.05), inset 0 3px 8px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(0,0,0,0.5);
  }

`;

export interface CinematicHeroProps extends HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  tagline1?: string;
  tagline2?: string;
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  metricValue?: number;
  metricLabel?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function CinematicHero({
  brandName = "GoodLog",
  tagline1 = "Student journeys,",
  tagline2 = "beautifully captured.",
  cardHeading = "Everything outside the classroom, finally in one place.",
  cardDescription = (
    <>
      <span className="font-semibold text-[#102119]">GoodLog</span> helps students collect activities,
      evidence, and milestones in a portfolio schools and families can actually trust.
    </>
  ),
  metricValue = 128,
  metricLabel = "Verified Logs",
  ctaHeading = "Build a portfolio that feels ahead.",
  ctaDescription = "Discover opportunities, verify achievements, and turn everyday effort into a polished student story.",
  primaryCtaLabel = "Join waitlist",
  primaryCtaHref = "#waitlist",
  secondaryCtaLabel = "See product",
  secondaryCtaHref = "#product",
  className,
  ...props
}: CinematicHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    if (!mediaQuery.matches) {
      return undefined;
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (window.scrollY > window.innerHeight * 2) {
        return;
      }

      cancelAnimationFrame(requestRef.current);

      requestRef.current = requestAnimationFrame(() => {
        if (!mainCardRef.current || !mockupRef.current) {
          return;
        }

        const rect = mainCardRef.current.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        mainCardRef.current.style.setProperty("--mouse-x", `${mouseX}px`);
        mainCardRef.current.style.setProperty("--mouse-y", `${mouseY}px`);

        const xVal = (event.clientX / window.innerWidth - 0.5) * 2;
        const yVal = (event.clientY / window.innerHeight - 0.5) * 2;

        gsap.to(mockupRef.current, {
          rotationY: xVal * 12,
          rotationX: -yVal * 12,
          ease: "power3.out",
          duration: 1.2,
          overwrite: true,
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const heroScrollDistance = isMobile ? 2200 : 3600;
    const heroSnapPoints = isMobile ? [0, 0.34, 0.68, 1] : [0, 0.3, 0.64, 1];

    if (prefersReducedMotion) {
      gsap.set(".gsap-reveal", { autoAlpha: 1, clearProps: "all" });
      gsap.set(".main-card", { y: 0 });
      gsap.set(".cta-wrapper", { autoAlpha: 1, scale: 1, filter: "blur(0px)" });
      gsap.set(".mockup-scroll-wrapper,.floating-badge,.card-left-text,.card-right-text", { autoAlpha: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(".text-track", { autoAlpha: 0, y: 60, scale: 0.85, filter: "blur(20px)", rotationX: -20 });
      gsap.set(".text-days", { autoAlpha: 1, clipPath: "inset(0 100% 0 0)" });
      gsap.set(".main-card", { y: window.innerHeight + 200, autoAlpha: 1 });
      gsap.set([".card-left-text", ".card-right-text", ".mockup-scroll-wrapper", ".floating-badge", ".phone-widget"], { autoAlpha: 0 });
      gsap.set(".cta-wrapper", { autoAlpha: 0, scale: 0.8, filter: "blur(30px)" });

      gsap.timeline({ delay: 0.2 })
        .to(".text-track", {
          duration: 1.6,
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          rotationX: 0,
          ease: "expo.out",
        })
        .to(".text-days", { duration: 1.2, clipPath: "inset(0 0% 0 0)", ease: "power4.inOut" }, "-=0.9");

      gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${heroScrollDistance}`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          fastScrollEnd: true,
          snap: {
            snapTo: heroSnapPoints,
            duration: { min: 0.12, max: 0.28 },
            delay: 0.04,
            ease: "power2.out",
          },
        },
      })
        .to([".hero-text-wrapper", ".bg-grid-theme"], { scale: 1.12, filter: "blur(20px)", opacity: 0.2, ease: "power2.inOut", duration: 1.6 }, 0)
        .to(".main-card", { y: 0, ease: "power3.inOut", duration: 1.65 }, 0)
        .to(".main-card", { width: "100%", height: "100%", borderRadius: "0px", ease: "power3.inOut", duration: 1.15 })
        .fromTo(
          ".mockup-scroll-wrapper",
          { y: 300, z: -500, rotationX: 50, rotationY: -30, autoAlpha: 0, scale: isMobile ? 0.72 : 0.6 },
          { y: 0, z: 0, rotationX: 0, rotationY: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.95 },
          "-=0.55",
        )
        .fromTo(".phone-widget", { y: 40, autoAlpha: 0, scale: 0.95 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.12, ease: "back.out(1.2)", duration: 1.1 }, "-=1.15")
        .to(".progress-visual", { "--progress": 82, duration: 1.35, ease: "power3.inOut" }, "-=0.95")
        .to(".counter-val", { innerHTML: metricValue, snap: { innerHTML: 1 }, duration: 1.35, ease: "expo.out" }, "-=1.35")
        .fromTo(".floating-badge", { y: 100, autoAlpha: 0, scale: 0.7, rotationZ: -10 }, { y: 0, autoAlpha: 1, scale: 1, rotationZ: 0, ease: "back.out(1.5)", duration: 1.05, stagger: 0.14 }, "-=1.2")
        .fromTo(".card-left-text", { x: -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power4.out", duration: 1.05 }, "-=1.0")
        .fromTo(".card-right-text", { x: 50, autoAlpha: 0, scale: 0.8 }, { x: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.05 }, "<")
        .to({}, { duration: isMobile ? 0.32 : 0.75 })
        .set(".hero-text-wrapper", { autoAlpha: 0 })
        .set(".cta-wrapper", { autoAlpha: 1 })
        .to({}, { duration: 0.42 })
        .to([".mockup-scroll-wrapper", ".floating-badge", ".card-left-text", ".card-right-text"], {
          scale: 0.9,
          y: -40,
          z: -200,
          autoAlpha: 0,
          ease: "power3.in",
          duration: 0.92,
          stagger: 0.05,
        })
        .to(".main-card", {
          width: isMobile ? "92vw" : "85vw",
          height: isMobile ? "92vh" : "85vh",
          borderRadius: isMobile ? "32px" : "40px",
          ease: "expo.inOut",
          duration: 1.15,
        }, "pullback")
        .to(".cta-wrapper", { scale: 1, filter: "blur(0px)", ease: "expo.inOut", duration: 1.15 }, "pullback")
        .to(".main-card", { y: -window.innerHeight - 300, ease: "power3.in", duration: 1.05 });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [metricValue]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "cinematic-hero-root relative flex h-screen w-screen items-center justify-center overflow-hidden bg-transparent text-[#102119] antialiased",
        className,
      )}
      style={{ perspective: "1500px" }}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <div className="bg-grid-theme pointer-events-none absolute inset-0 z-0 opacity-50" aria-hidden="true" />

      <div className="hero-text-wrapper absolute z-10 flex w-screen transform-gpu flex-col items-center justify-center px-4 text-center will-change-transform">
        <h1 className="hero-display text-track gsap-reveal text-3d-matte mb-2 text-5xl font-bold tracking-tight md:text-7xl lg:text-[6rem]">
          {tagline1}
        </h1>
        <h1 className="hero-display text-days gsap-reveal text-silver-matte text-5xl font-extrabold tracking-tighter md:text-7xl lg:text-[6rem]">
          {tagline2}
        </h1>
      </div>

      <div className="cta-wrapper pointer-events-auto absolute z-10 flex w-screen flex-col items-center justify-center px-4 text-center will-change-transform">
        <h2 className="hero-display text-silver-matte mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          {ctaHeading}
        </h2>
        <p className="hero-copy-tone mx-auto mb-12 max-w-xl text-lg font-normal leading-relaxed md:text-xl">
          {ctaDescription}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={primaryCtaHref}
            aria-label={primaryCtaLabel}
            className="hero-button-minimal hero-button-primary flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2"
          >
            {primaryCtaLabel}
          </a>
          <a
            href={secondaryCtaHref}
            aria-label={secondaryCtaLabel}
            className="hero-button-minimal hero-button-secondary flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2 focus:ring-offset-[#f7f7f2]"
          >
            {secondaryCtaLabel}
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center" style={{ perspective: "1500px" }}>
        <div
          ref={mainCardRef}
          className="main-card premium-depth-card gsap-reveal pointer-events-auto relative flex h-[92vh] w-[92vw] items-center justify-center overflow-hidden rounded-[32px] md:h-[85vh] md:w-[85vw] md:rounded-[40px]"
        >
          <div className="card-sheen" aria-hidden="true" />

          <div className="hero-card-layout relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-evenly px-4 py-6 lg:grid lg:gap-10 lg:px-12 lg:py-0">
            <div className="card-right-text hero-brand-lockup gsap-reveal order-1 z-20 flex w-full justify-center lg:order-3 lg:justify-end">
              <div className="max-w-[220px] lg:max-w-[240px] xl:max-w-[280px]">
                <div className="hero-brand-kicker">Student portfolio OS</div>
                <h2 className="hero-brand-wordmark">
                  {brandName}
                </h2>
              </div>
            </div>

            <div className="mockup-scroll-wrapper order-2 relative z-10 flex h-[380px] w-full items-center justify-center lg:order-2 lg:h-[600px]" style={{ perspective: "1000px" }}>
              <div className="relative flex h-full w-full scale-[0.65] items-center justify-center md:scale-[0.82] lg:scale-[0.94] xl:scale-100">
                <div
                  ref={mockupRef}
                  className="iphone-bezel relative flex h-[580px] w-[280px] flex-col rounded-[3rem] will-change-transform"
                >
                  <div className="hardware-btn absolute -left-[3px] top-[120px] z-0 h-[25px] w-[3px] rounded-l-md" aria-hidden="true" />
                  <div className="hardware-btn absolute -left-[3px] top-[160px] z-0 h-[45px] w-[3px] rounded-l-md" aria-hidden="true" />
                  <div className="hardware-btn absolute -left-[3px] top-[220px] z-0 h-[45px] w-[3px] rounded-l-md" aria-hidden="true" />
                  <div className="hardware-btn absolute -right-[3px] top-[170px] z-0 h-[70px] w-[3px] scale-x-[-1] rounded-r-md" aria-hidden="true" />

                  <div className="absolute inset-[7px] z-10 overflow-hidden rounded-[2.5rem] bg-[linear-gradient(180deg,#0b1511_0%,#102119_52%,#132a21_100%)] text-white shadow-[inset_0_0_15px_rgba(0,0,0,1)]">
                    <div className="screen-glare pointer-events-none absolute inset-0 z-40" aria-hidden="true" />

                    <div className="absolute left-1/2 top-[5px] z-50 flex h-[28px] w-[100px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-3 shadow-[inset_0_-1px_2px_rgba(255,255,255,0.1)]">
                      <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                    </div>

                    <div className="relative flex h-full w-full flex-col px-5 pb-8 pt-12">
                      <div className="phone-widget mb-6 flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="mb-1 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Today</span>
                          <span className="text-xl font-bold tracking-tight text-white drop-shadow-md">Portfolio</span>
                        </div>
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-bold text-neutral-200 shadow-lg shadow-black/50">
                          GL
                        </div>
                      </div>

                      <div className="phone-widget relative mx-auto mb-6 flex h-44 w-44 items-center justify-center drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]">
                        <div className="progress-visual" aria-hidden="true" />
                        <div className="absolute z-10 flex flex-col items-center text-center">
                          <span className="counter-val text-[2.45rem] font-extrabold tracking-[-0.06em] text-white">0</span>
                          <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em] text-emerald-100/55">{metricLabel}</span>
                        </div>
                      </div>

                      <div className="phone-widget mb-3 grid grid-cols-2 gap-3">
                        <div className="phone-surface rounded-2xl p-3">
                          <div className="phone-label mb-1">Hours</div>
                          <div className="phone-value">142</div>
                          <div className="phone-meta mt-1">CAS compliant</div>
                        </div>
                        <div className="phone-surface rounded-2xl p-3">
                          <div className="phone-label mb-1">Verified</div>
                          <div className="phone-value">18</div>
                          <div className="phone-meta mt-1">This term</div>
                        </div>
                      </div>

                      <div className="phone-widget phone-surface mb-3 rounded-[1.35rem] p-3">
                        <div className="mb-2 flex items-center justify-between">
                          <div>
                            <div className="phone-label">Recent activity</div>
                            <div className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-white">Beach Cleanup</div>
                          </div>
                          <div className="phone-pill rounded-full px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
                            Verified
                          </div>
                        </div>
                        <div className="mb-3 flex items-center justify-between text-[11px] text-neutral-300/88">
                          <span>Service</span>
                          <span>3.5 hours</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/8">
                          <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-emerald-300 via-emerald-400 to-[#ffd6c4]" />
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="phone-widget widget-depth flex items-center rounded-2xl p-3">
                          <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/20 bg-gradient-to-br from-emerald-300/16 to-emerald-500/5 shadow-inner">
                            <BadgeCheck className="h-4 w-4 text-emerald-300 drop-shadow-md" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <div className="phone-row-title">Reflection approved</div>
                            <div className="phone-row-copy mt-1">Coordinator reviewed your entry</div>
                          </div>
                        </div>
                        <div className="phone-widget widget-depth flex items-center rounded-2xl p-3">
                          <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#ffd6c4]/22 bg-gradient-to-br from-[#ffd6c4]/18 to-[#f6b59a]/6 shadow-inner">
                            <Check className="h-4 w-4 text-[#ffd6c4] drop-shadow-md" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <div className="phone-row-title">Evidence synced</div>
                            <div className="phone-row-copy mt-1">Photos and signature attached</div>
                          </div>
                        </div>
                      </div>

                      <div className="phone-widget phone-tabbar absolute bottom-0 left-0 right-0 flex items-center justify-around px-5 pb-6 pt-3">
                        <div className="flex flex-col items-center gap-1 text-[9px] font-semibold text-white">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                          Home
                        </div>
                        <div className="flex flex-col items-center gap-1 text-[9px] font-medium text-white/48">
                          <div className="h-1.5 w-1.5 rounded-full bg-white/24" />
                          Logs
                        </div>
                        <div className="flex flex-col items-center gap-1 text-[9px] font-medium text-white/48">
                          <div className="h-1.5 w-1.5 rounded-full bg-white/24" />
                          Profile
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="floating-badge floating-badge-left floating-ui-badge absolute z-30 flex items-center gap-3 rounded-xl p-3 lg:left-[-80px] lg:top-12 lg:gap-4 lg:rounded-2xl lg:p-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4edea3]/30 bg-gradient-to-b from-[#4edea3]/20 to-[#166534]/8 shadow-inner lg:h-10 lg:w-10">
                    <Flame className="h-4 w-4 text-[#166534] drop-shadow-lg lg:h-5 lg:w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-tight text-[#102119] lg:text-sm">Applications tracked</p>
                    <p className="text-[10px] font-medium text-[#1c3128]/55 lg:text-xs">Momentum stays visible</p>
                  </div>
                </div>

                <div className="floating-badge floating-badge-right floating-ui-badge absolute z-30 flex items-center gap-3 rounded-xl p-3 lg:bottom-20 lg:right-[-80px] lg:gap-4 lg:rounded-2xl lg:p-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ffd6c4]/36 bg-gradient-to-b from-[#ffd6c4]/26 to-[#f6b59a]/10 shadow-inner lg:h-10 lg:w-10">
                    <Handshake className="h-4 w-4 text-[#a34f2a] drop-shadow-lg lg:h-5 lg:w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-tight text-[#102119] lg:text-sm">School-ready proof</p>
                    <p className="text-[10px] font-medium text-[#1c3128]/55 lg:text-xs">Shared in seconds</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-left-text hero-copy-cluster gsap-reveal order-3 z-20 flex w-full flex-col justify-center px-4 text-center lg:order-1 lg:px-0 lg:text-left">
              <h3 className="hero-display mb-2 text-2xl font-bold tracking-tight text-[#102119] md:text-3xl lg:mb-5 lg:text-4xl">
                {cardHeading}
              </h3>
              <p className="mx-auto max-w-sm text-sm font-normal leading-relaxed text-[#1c3128]/68 md:text-base lg:mx-0 lg:max-w-none lg:text-lg">
                {cardDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
