"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/landing/hooks/usePrefersReducedMotion";

type FeatureTone = "mint" | "blue" | "violet" | "peach";

export interface FeatureCarouselItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  description: string;
  tone: FeatureTone;
}

interface FeatureCardsCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  items: FeatureCarouselItem[];
  autoPlayInterval?: number;
  variant?: "default" | "split";
}

const toneStyles: Record<FeatureTone, React.CSSProperties> = {
  mint: {
    "--feature-accent": "rgba(103, 185, 125, 0.82)",
    "--feature-wash": "rgba(103, 185, 125, 0.08)",
  } as React.CSSProperties,
  blue: {
    "--feature-accent": "rgba(90, 134, 182, 0.84)",
    "--feature-wash": "rgba(90, 134, 182, 0.08)",
  } as React.CSSProperties,
  violet: {
    "--feature-accent": "rgba(140, 122, 196, 0.84)",
    "--feature-wash": "rgba(140, 122, 196, 0.08)",
  } as React.CSSProperties,
  peach: {
    "--feature-accent": "rgba(211, 162, 123, 0.84)",
    "--feature-wash": "rgba(211, 162, 123, 0.08)",
  } as React.CSSProperties,
};

const FeatureCard = React.memo(function FeatureCard({
  item,
  isActive,
  className,
  variant = "default",
}: {
  item: FeatureCarouselItem;
  isActive: boolean;
  className?: string;
  variant?: "default" | "split";
}) {
  const isSplit = variant === "split";

  return (
    <motion.article
      style={toneStyles[item.tone]}
      className={cn(
        isSplit
          ? "relative flex h-[272px] w-[min(88vw,24.5rem)] flex-col overflow-hidden rounded-[1.9rem] border border-white/72 bg-[linear-gradient(180deg,rgba(255,255,255,0.5),rgba(255,255,255,0.24))] p-5 shadow-[0_18px_44px_rgba(16,33,25,0.06)] backdrop-blur-[20px] saturate-[1.28]"
          : "relative flex h-[340px] w-[min(88vw,30rem)] flex-col overflow-hidden rounded-[2.15rem] border border-white/74 bg-[linear-gradient(180deg,rgba(255,255,255,0.56),rgba(255,255,255,0.26))] p-7 shadow-[0_26px_72px_rgba(16,33,25,0.07)] backdrop-blur-[22px] saturate-[1.28]",
        className,
      )}
      initial={false}
      animate={{
        y: isActive ? (isSplit ? -3 : -5) : 0,
        scale: isActive ? 1 : isSplit ? 0.97 : 0.955,
        boxShadow: isActive
          ? isSplit
            ? "0 24px 52px rgba(16,33,25,0.1)"
            : "0 32px 82px rgba(16,33,25,0.11)"
          : isSplit
            ? "0 14px 28px rgba(16,33,25,0.045)"
            : "0 18px 38px rgba(16,33,25,0.05)",
      }}
      transition={{ type: "spring", stiffness: 126, damping: 24, mass: 0.96 }}
    >
      <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(180deg,rgba(255,255,255,0.36),rgba(255,255,255,0.08))]" />
      <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_1px_rgba(255,255,255,0.96),inset_0_-1px_1px_rgba(130,144,137,0.06)]" />
      <div
        className="absolute inset-0 rounded-[inherit]"
        style={{
          background:
            "radial-gradient(circle at 14% 18%, var(--feature-wash) 0%, transparent 24%), radial-gradient(circle at 84% 88%, rgba(255,255,255,0.22), transparent 24%), linear-gradient(180deg, rgba(255,255,255,0.05), transparent 34%)",
        }}
      />
      <div
        className="absolute left-0 right-0 top-0 h-16"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.34), rgba(255,255,255,0))",
        }}
      />
      <div
        className="absolute -left-[18%] top-[10%] h-24 w-40 rotate-[12deg] rounded-full"
        style={{
          background: "linear-gradient(90deg, rgba(255,255,255,0.42), rgba(255,255,255,0))",
          filter: "blur(10px)",
          opacity: 0.7,
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="rounded-full border border-white/70 bg-white/72 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#627670] shadow-[0_6px_14px_rgba(16,33,25,0.04)]">
          {item.tag}
        </div>
        <div className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#102119]/44">{item.index}</div>
      </div>

      <div className={cn("relative z-10", isSplit ? "my-6" : "my-8")}>
        <div className={cn("rounded-full bg-[color:var(--feature-accent)]/90", isSplit ? "mb-5 h-px w-12" : "mb-6 h-px w-14")} />
        <h3 className={cn(
          "font-semibold leading-[0.98] tracking-[-0.068em] text-[#102119]",
          isSplit ? "max-w-[16ch] text-[1.65rem] md:text-[1.82rem]" : "max-w-[14ch] text-[2.08rem] md:text-[2.5rem]",
        )}>
          {item.title}
        </h3>
      </div>

      <p className={cn(
        "relative z-10 mt-auto max-w-[34ch] text-[#5f736b]",
        isSplit ? "text-[14px] leading-6" : "text-[15px] leading-[1.9]",
      )}>
        {item.description}
      </p>
    </motion.article>
  );
});

const desktopOffsets = [-252, 0, 252];
const desktopScales = [0.935, 1, 0.935];
const desktopOpacities = [0.24, 1, 0.24];
const desktopRotations = [-2.6, 0, 2.6];

const mobileOffsets = [-28, 0, 28];
const mobileScales = [0.985, 1, 0.985];
const mobileOpacities = [0, 1, 0];
const mobileRotations = [0, 0, 0];

export function FeatureCardsCarousel({
  items,
  autoPlayInterval = 2200,
  variant = "default",
  className,
  ...props
}: FeatureCardsCarouselProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = React.useState(
    typeof document === "undefined" ? true : document.visibilityState === "visible",
  );
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = React.useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mediaQuery.matches);

    sync();
    mediaQuery.addEventListener("change", sync);

    return () => mediaQuery.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    const element = rootRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused || !isInView || !isDocumentVisible || items.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, autoPlayInterval);

    return () => window.clearInterval(timer);
  }, [autoPlayInterval, isDocumentVisible, isInView, isPaused, items.length, prefersReducedMotion]);

  const splitDesktopOffsets = [-124, 0, 124];
  const splitDesktopScales = [0.95, 1, 0.95];
  const splitDesktopOpacities = [0.16, 1, 0.16];

  const offsets = isMobile
    ? mobileOffsets
    : variant === "split"
      ? splitDesktopOffsets
      : desktopOffsets;
  const opacities = isMobile
    ? mobileOpacities
    : variant === "split"
      ? splitDesktopOpacities
      : desktopOpacities;
  const rotations = isMobile ? mobileRotations : desktopRotations;
  const cardClassName =
    variant === "split"
      ? "h-[280px] w-[min(100%,24rem)] md:h-[288px]"
      : "h-[340px] w-[min(88vw,30rem)]";
  const stageHeightClassName = variant === "split" ? "h-[310px] md:h-[314px]" : "h-[380px] md:h-[376px]";
  const desktopScaleSet = variant === "split" ? splitDesktopScales : desktopScales;
  const scaleValues = isMobile ? mobileScales : desktopScaleSet;

  const getCircularOffset = React.useCallback(
    (index: number) => {
      const total = items.length;
      if (total <= 1) return 0;

      const rawOffset = index - activeIndex;
      if (rawOffset > total / 2) return rawOffset - total;
      if (rawOffset < -total / 2) return rawOffset + total;
      return rawOffset;
    },
    [activeIndex, items.length],
  );

  const getSlotMetrics = React.useCallback(
    (offset: number) => {
      if (offset === 0) {
        return { x: offsets[1], scale: scaleValues[1], opacity: opacities[1], rotate: rotations[1], zIndex: 3 };
      }

      if (offset === -1) {
        return { x: offsets[0], scale: scaleValues[0], opacity: opacities[0], rotate: rotations[0], zIndex: 2 };
      }

      if (offset === 1) {
        return { x: offsets[2], scale: scaleValues[2], opacity: opacities[2], rotate: rotations[2], zIndex: 2 };
      }

      const direction = offset < 0 ? -1 : 1;
      return {
        x: direction * (variant === "split" ? 230 : 360),
        scale: isMobile ? 0.98 : 0.9,
        opacity: 0,
        rotate: 0,
        zIndex: 1,
      };
    },
    [isMobile, offsets, opacities, rotations, scaleValues, variant],
  );

  return (
    <div
      ref={rootRef}
      className={cn("relative", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      {...props}
    >
      <div className="pointer-events-none absolute inset-x-0 top-8 h-[20rem] rounded-[50%] bg-[radial-gradient(circle,rgba(255,255,255,0.28)_0%,transparent_72%)] blur-3xl" />

      <div className={cn("relative isolate", stageHeightClassName)} style={{ contain: "layout paint" }}>
        {items.map((item, index) => {
          const offset = getCircularOffset(index);
          const metrics = getSlotMetrics(offset);

          return (
            <motion.div
              key={item.id}
              className="absolute inset-x-0 top-4 mx-auto flex justify-center"
              initial={false}
              animate={metrics}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 118, damping: 24, mass: 0.96 }
              }
              style={{
                pointerEvents: offset === 0 ? "auto" : "none",
                willChange: "transform, opacity",
              }}
            >
              <FeatureCard item={item} isActive={offset === 0} className={cardClassName} variant={variant} />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to ${item.title}`}
            className={cn(
              "h-2.5 rounded-full transition-all duration-300",
              index === activeIndex ? "w-8 bg-[#102119]" : "w-2.5 bg-[#102119]/16 hover:bg-[#102119]/30",
            )}
          />
        ))}
      </div>
    </div>
  );
}
