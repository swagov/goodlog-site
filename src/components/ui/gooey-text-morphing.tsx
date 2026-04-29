"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GooeyTextProps {
  texts: string[];
  morphTime?: number;
  cooldownTime?: number;
  delayTime?: number;
  loop?: boolean;
  initialText?: string;
  fps?: number;
  className?: string;
  textClassName?: string;
}

export function GooeyText({
  texts,
  morphTime = 1,
  cooldownTime = 0.25,
  delayTime = 0,
  loop = true,
  initialText = "",
  fps = 45,
  className,
  textClassName,
}: GooeyTextProps) {
  const text1Ref = React.useRef<HTMLSpanElement>(null);
  const text2Ref = React.useRef<HTMLSpanElement>(null);
  const animationFrameRef = React.useRef<number | null>(null);
  const hasStartedRef = React.useRef(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const filterId = React.useId().replace(/:/g, "");

  React.useEffect(() => {
    if (!texts.length || !text1Ref.current || !text2Ref.current || !containerRef.current) {
      return undefined;
    }

    let shouldRun = true;
    let currentIndex = -1;
    let morph = 0;
    let cooldown = cooldownTime + delayTime;
    let time = performance.now();
    let lastFrameTime = 0;
    const frameInterval = 1000 / Math.max(fps, 1);
    const text1 = text1Ref.current;
    const text2 = text2Ref.current;
    const container = containerRef.current;

    text1.textContent = initialText;
    text2.textContent = texts[0];

    const setMorph = (fraction: number) => {
      const safeFraction = Math.max(fraction, 0.0001);
      text2.style.filter = `blur(${Math.min(8 / safeFraction - 8, 100)}px)`;
      text2.style.opacity = `${Math.pow(safeFraction, 0.4) * 100}%`;

      const inverseFraction = Math.max(1 - fraction, 0.0001);
      text1.style.filter = `blur(${Math.min(8 / inverseFraction - 8, 100)}px)`;
      text1.style.opacity = `${Math.pow(inverseFraction, 0.4) * 100}%`;
    };

    const doCooldown = () => {
      morph = 0;

      text2.style.filter = "";
      text2.style.opacity = "100%";
      text1.style.filter = "";
      text1.style.opacity = "0%";
    };

    const updateTextTargets = (index: number) => {
      text1.textContent = index < 0 ? initialText : texts[index];
      text2.textContent = texts[(index + 1) % texts.length];
    };

    const animate = (now: number) => {
      if (!shouldRun) return;

      if (document.visibilityState !== "visible") {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      if (now - lastFrameTime < frameInterval) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      lastFrameTime = now;

      const dt = (now - time) / 1000;
      time = now;
      cooldown -= dt;

      if (cooldown <= 0) {
        morph -= cooldown;
        cooldown = 0;
        let fraction = morph / morphTime;

        if (fraction > 1) {
          fraction = 1;
        }

        setMorph(fraction);

        if (fraction === 1) {
          currentIndex += 1;

          if (!loop && currentIndex >= texts.length - 1) {
            text1.textContent = texts[currentIndex];
            text2.textContent = texts[currentIndex];
            text1.style.opacity = "0%";
            text2.style.opacity = "100%";
            text1.style.filter = "";
            text2.style.filter = "";
            shouldRun = false;
            return;
          }

          updateTextTargets(currentIndex);
          morph = 0;
          cooldown = cooldownTime;
        }
      } else {
        doCooldown();
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !hasStartedRef.current) {
          hasStartedRef.current = true;
          animationFrameRef.current = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(container);

    return () => {
      shouldRun = false;
      observer.disconnect();
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [texts, morphTime, cooldownTime, delayTime, loop, initialText, fps]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId}>
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>

      <div className="relative h-full w-full" style={{ filter: `url(#${filterId})` }}>
        <span
          ref={text1Ref}
          className={cn(
            "pointer-events-none absolute inset-0 select-none text-center",
            textClassName,
          )}
        />
        <span
          ref={text2Ref}
          className={cn(
            "pointer-events-none absolute inset-0 select-none text-center",
            textClassName,
          )}
        />
      </div>
    </div>
  );
}
