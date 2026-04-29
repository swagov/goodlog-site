"use client";

import React, { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { FONTS } from "@/landing/constants/fonts";

const INJECTED_STYLES = `
  .cinematic-hero-root {
      --hero-ink: #102119;
      --hero-copy: rgba(16, 33, 25, 0.72);
      font-family: ${FONTS.text};
      position: relative;
      overflow: hidden;
  }

  .cinematic-hero-root::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: clamp(140px, 16vw, 240px);
      pointer-events: none;
      background:
          linear-gradient(180deg, rgba(244,242,236,0) 0%, rgba(244,242,236,0.46) 54%, rgba(244,242,236,0.84) 100%);
      z-index: 4;
  }

  .hero-display {
      font-family: ${FONTS.display};
  }

  .hero-copy-tone {
      color: var(--hero-copy);
      font-family: ${FONTS.text};
  }

  .hero-video-wrap {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      contain: paint;
      transform: translateZ(0);
  }

  .hero-video {
      position: absolute;
      left: 0;
      right: 0;
      top: -2%;
      bottom: -18%;
      width: 100%;
      height: 112%;
      object-fit: cover;
      opacity: .66;
      filter: saturate(.95) contrast(1.01) brightness(1.05);
      transform: translateZ(0) scale(1.02);
      will-change: transform, opacity;
      backface-visibility: hidden;
  }

  .hero-video-wrap::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 1;
      background:
          radial-gradient(circle at 14% 18%, rgba(173, 230, 209, 0.24), transparent 24%),
          radial-gradient(circle at 84% 12%, rgba(255, 214, 196, 0.16), transparent 24%),
          radial-gradient(circle at 50% 42%, rgba(255,255,255,0.38), transparent 34%),
          linear-gradient(180deg, rgba(247,247,242,.62) 0%, rgba(244,242,236,.46) 46%, rgba(240,238,232,.74) 100%);
  }

  .hero-video-wrap::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 2;
      background:
          linear-gradient(rgba(255,255,255,.14), rgba(255,255,255,.05)),
          repeating-linear-gradient(90deg, transparent 0 88px, rgba(255,255,255,.14) 88px 89px),
          repeating-linear-gradient(180deg, transparent 0 88px, rgba(255,255,255,.14) 88px 89px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 72%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 72%);
      opacity: .26;
  }

  .hero-atmosphere {
      position: absolute;
      inset: 0;
      background:
          radial-gradient(circle at 20% 22%, rgba(103,185,125,.14), transparent 24%),
          radial-gradient(circle at 78% 18%, rgba(159,109,255,.12), transparent 22%),
          radial-gradient(circle at 52% 78%, rgba(0,118,250,.08), transparent 24%);
      pointer-events: none;
      z-index: 3;
      contain: paint;
      transform: translateZ(0);
  }

  .film-grain {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 4;
      opacity: 0.055;
      mix-blend-mode: overlay;
      background:
          repeating-linear-gradient(0deg, rgba(16,33,25,0.05) 0 1px, transparent 1px 4px),
          repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 5px),
          linear-gradient(rgba(255,255,255,0.08), rgba(255,255,255,0.02));
      contain: paint;
      transform: translateZ(0);
  }

  .hero-stage {
      position: relative;
      z-index: 5;
      min-height: 100svh;
      min-height: 100vh;
      padding: 112px 24px 48px;
      display: flex;
      align-items: center;
      justify-content: center;
  }

  .hero-card {
      width: min(940px, 100%);
      padding: 20px 8px;
      text-align: center;
      position: relative;
      z-index: 6;
  }

  .hero-reveal{
      will-change: transform, opacity, filter;
  }

  .hero-title-line{
      display:block;
      overflow:visible;
      white-space:nowrap;
      background: linear-gradient(135deg, #0b1712 0%, #102119 24%, #2E4F72 54%, #4A8F61 78%, #9F6DFF 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      color: transparent;
      filter: drop-shadow(0 2px 10px rgba(46,79,114,.07));
  }

  .hero-title-line-accent{
      background: linear-gradient(135deg, #0f1d17 0%, #2E4F72 42%, #4A8F61 72%, #9F6DFF 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      color: transparent;
      filter: drop-shadow(0 2px 10px rgba(46,79,114,.09));
  }

  .hero-word-row{
      display:flex;
      width:100%;
      flex-wrap:nowrap;
      justify-content:center;
      align-items:flex-start;
      gap:0 .12em;
      line-height:inherit;
      white-space:nowrap;
  }

  .hero-title-word,
  .hero-copy-word{
      display:inline-block;
      will-change: transform, opacity, filter;
      padding-block: .06em .1em;
      padding-inline: .03em .04em;
      margin-inline: -.02em;
  }

  .hero-title-word{
      color: inherit;
      filter: inherit;
  }

  .hero-title-word-accent{
      color: inherit;
      filter: inherit;
  }

  .hero-title {
      max-width: none;
      margin-inline: auto;
      font-family: ${FONTS.display};
      font-weight: 600;
      letter-spacing: -0.065em;
      line-height: .94;
      text-shadow: 0 14px 34px rgba(255,255,255,0.2);
  }

  .hero-copy {
      max-width: none;
      margin-inline: auto;
      font-family: ${FONTS.text};
      font-size: 19px;
      font-weight: 500;
      line-height: 1.64;
      letter-spacing: -0.024em;
      color: rgba(16,33,25,.9);
      text-shadow: 0 1px 0 rgba(255,255,255,0.42), 0 10px 22px rgba(255,255,255,0.16);
  }

  .hero-copy-line {
      position: relative;
      display: block;
      min-height: 1.72em;
  }

  .hero-button-minimal {
      min-width: 190px;
      padding: 16px 28px;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.46);
      background: linear-gradient(180deg, rgba(255,255,255,0.5), rgba(255,255,255,0.28));
      box-shadow: 0 18px 38px rgba(78,94,86,0.1), inset 0 1px 1px rgba(255,255,255,0.85);
      color: #102119;
      font-family: ${FONTS.text};
      font-size: 15px;
      font-weight: 600;
      letter-spacing: -0.02em;
      text-decoration: none;
      backdrop-filter: blur(20px) saturate(155%);
      -webkit-backdrop-filter: blur(20px) saturate(155%);
      transition: transform .28s cubic-bezier(.16,1,.3,1), box-shadow .28s ease, background .28s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
  }

  .hero-button-minimal:hover {
      transform: translateY(-2px);
      box-shadow: 0 24px 42px rgba(78,94,86,0.16), inset 0 1px 1px rgba(255,255,255,0.9);
  }

  .hero-button-primary {
      background: linear-gradient(135deg, var(--brand-green-deep), var(--brand-blue));
      border-color: rgba(255,255,255,.22);
      color: #fff;
      box-shadow: 0 20px 42px rgba(0,118,250,.16), 0 10px 24px rgba(74,143,97,.18);
  }

  .hero-button-secondary {
      background: rgba(255,255,255,.42);
      color: #1c3128;
  }

  @media (max-width: 768px) {
      .hero-stage {
          padding: 96px 18px 34px;
          min-height: auto;
      }

      .hero-card {
          padding: 12px 0;
      }

      .hero-word-row {
          flex-wrap: wrap;
          white-space: normal;
      }

      .hero-title-line {
          white-space: normal;
      }

      .hero-title {
          max-width: 10ch;
      }

      .hero-button-minimal {
          width: 100%;
      }

      .hero-copy {
          font-size: 16px;
          line-height: 1.58;
          max-width: 32rem;
      }

  }
`;

interface CinematicHeroProps extends HTMLAttributes<HTMLDivElement> {
  ctaHeading?: string;
  ctaDescription?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

function renderAnimatedWords(text: string, wordClassName: string) {
  return text.split(" ").map((word, index) => (
    <span key={`${word}-${index}`} className={wordClassName}>
      {word}
    </span>
  ));
}

export function CinematicHero({
  ctaHeading = "Build a portfolio that feels ahead.",
  ctaDescription = "Discover opportunities, verify achievements, and turn everyday effort into a polished student story.",
  primaryCtaLabel = "Join waitlist",
  primaryCtaHref = "#waitlist",
  secondaryCtaLabel = "See product",
  secondaryCtaHref = "#product",
  className,
  ...props
}: CinematicHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    let isCancelled = false;
    let cleanup = () => {};
    let forceVisibleTimeout = 0;

    void import("gsap").then(({ gsap }) => {
      if (isCancelled) return;

      const ctx = gsap.context(() => {
        gsap.set(".hero-copy-word", { autoAlpha: 0, y: 18 });
        gsap.set(".hero-reveal-actions", { autoAlpha: 0, y: 18 });

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(".hero-copy-word", { autoAlpha: 1, y: 0, duration: 0.54, stagger: 0.018 })
          .to(".hero-reveal-actions", { autoAlpha: 1, y: 0, duration: 0.56 }, "-=0.16");
      }, root);

      forceVisibleTimeout = window.setTimeout(() => {
        root
          .querySelectorAll<HTMLElement>(".hero-title-line, .hero-copy-word, .hero-reveal-actions")
          .forEach((element) => {
            element.style.opacity = "1";
            element.style.visibility = "inherit";
            element.style.filter = "none";
            element.style.transform = "none";
          });
      }, 1800);

      cleanup = () => ctx.revert();
    });

    return () => {
      isCancelled = true;
      if (forceVisibleTimeout) {
        window.clearTimeout(forceVisibleTimeout);
      }
      cleanup();
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root) {
      return undefined;
    }

    let idleTimeout = 0;

    const scheduleVideoLoad = () => {
      if (shouldLoadVideo) return;

      if (typeof window.requestIdleCallback === "function") {
        const idleId = window.requestIdleCallback(() => setShouldLoadVideo(true), { timeout: 1800 });
        return () => window.cancelIdleCallback?.(idleId);
      }

      idleTimeout = window.setTimeout(() => setShouldLoadVideo(true), 1200);
      return () => window.clearTimeout(idleTimeout);
    };

    let cancelScheduledLoad = () => {};

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting) {
          cancelScheduledLoad();
          cancelScheduledLoad = scheduleVideoLoad() || (() => {});
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(root);
    return () => {
      cancelScheduledLoad();
      if (idleTimeout) window.clearTimeout(idleTimeout);
      observer.disconnect();
    };
  }, [shouldLoadVideo]);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video || !shouldLoadVideo) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting) {
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [shouldLoadVideo]);

  return (
    <div ref={rootRef} className={cn("cinematic-hero-root", className)} {...props}>
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />

      <div className="hero-video-wrap" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video"
          src={shouldLoadVideo ? "/media/hero-scene.mp4" : undefined}
          loop
          muted
          playsInline
          preload="none"
        />
      </div>

      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      <section className="hero-stage">
        <div className="hero-card">
          <h2 className="hero-title hero-display mb-6 text-4xl md:text-6xl lg:text-7xl" aria-label={ctaHeading}>
            <span className="hero-title-line">Build a portfolio</span>
            <span className="hero-title-line hero-title-line-accent">that feels ahead.</span>
          </h2>

          <p className="hero-copy hero-copy-tone mb-12">
            <span className="hero-word-row">{renderAnimatedWords(ctaDescription, "hero-copy-word")}</span>
          </p>

          <div className="hero-reveal hero-reveal-actions flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={primaryCtaHref}
              aria-label={primaryCtaLabel}
              className="hero-button-minimal hero-button-primary focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2"
            >
              {primaryCtaLabel}
            </a>
            <a
              href={secondaryCtaHref}
              aria-label={secondaryCtaLabel}
              className="hero-button-minimal hero-button-secondary focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2 focus:ring-offset-[#f7f7f2]"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
