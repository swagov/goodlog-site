"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  image: string;
  title: string;
}

interface AnimatedFolderProps {
  title: string;
  description: string;
  projects: Project[];
  className?: string;
  palette?: {
    glow: string;
    border: string;
    folderBack: string;
    folderFront: string;
    folderTab: string;
  };
}

interface ProjectCardProps {
  image: string;
  delay: number;
  progress: number;
  index: number;
  shouldLoad: boolean;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;
const DEFAULT_PALETTE = {
  glow: "radial-gradient(circle at 50% 72%, rgba(216, 172, 98, 0.22) 0%, rgba(216, 172, 98, 0.06) 34%, transparent 72%)",
  border: "rgba(255,255,255,.16)",
  folderBack: "#c89552",
  folderFront: "#e1b76e",
  folderTab: "#ba8543",
};

export function AnimatedFolder({ title, description, projects, className, palette = DEFAULT_PALETTE }: AnimatedFolderProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shouldLoadProjects, setShouldLoadProjects] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(hover: hover)");
    const syncCanHover = () => setCanHover(mediaQuery.matches);
    syncCanHover();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", syncCanHover);
      return () => mediaQuery.removeEventListener("change", syncCanHover);
    }

    mediaQuery.addListener(syncCanHover);
    return () => mediaQuery.removeListener(syncCanHover);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || canHover || !rootRef.current) {
      return;
    }

    const thresholds = Array.from({ length: 21 }, (_, index) => index / 20);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const nextProgress = clamp((entry.intersectionRatio - 0.08) / 0.5);
        setScrollProgress(nextProgress);
      },
      {
        threshold: thresholds,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [canHover]);

  const openProgress = canHover ? (isHovered ? 1 : 0) : scrollProgress;
  const isInteractive = canHover ? isHovered : openProgress > 0.18;

  useEffect(() => {
    if (openProgress > 0.06 && !shouldLoadProjects) {
      setShouldLoadProjects(true);
    }
  }, [openProgress, shouldLoadProjects]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden rounded-[1.85rem] border border-white/10 bg-card p-8 text-card-foreground shadow-[0_22px_56px_rgba(0,0,0,0.18)] backdrop-blur-xl",
        "transition-all duration-500 ease-out hover:border-white/16 hover:shadow-2xl",
        "group",
        className,
      )}
      style={
        {
          minWidth: "min(280px, 100%)",
          minHeight: "320px",
          perspective: "1000px",
          transform: "translateZ(0)",
          willChange: "transform",
          "--folder-back": palette.folderBack,
          "--folder-front": palette.folderFront,
          "--folder-tab": palette.folderTab,
        } as CSSProperties
      }
      onMouseEnter={() => {
        setIsHovered(true);
        setShouldLoadProjects(true);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => {
        setIsHovered(true);
        setShouldLoadProjects(true);
      }}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
      aria-label={title}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[1.85rem] transition-opacity duration-500"
        style={{
          background: palette.glow,
          opacity: mix(0.56, 1, openProgress),
        }}
      />

      <div
        className="relative mb-3 flex items-center justify-center"
        style={{ height: "180px", width: "204px", marginTop: "18px" }}
      >
        <div
          aria-hidden="true"
          className="absolute h-24 w-32 rounded-lg shadow-md"
          style={{
            background: "var(--folder-back)",
            transformOrigin: "bottom center",
            transform: `rotateX(${mix(0, -15, openProgress)}deg) translateZ(0)`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            zIndex: 10,
            boxShadow: `0 16px 30px rgba(0,0,0,0.12), 0 0 0 1px ${palette.border}, inset 0 1px 0 rgba(255,255,255,0.2)`,
          }}
        />

        <div
          aria-hidden="true"
          className="absolute h-4 w-12 rounded-t-md"
          style={{
            background: "var(--folder-tab)",
            top: "calc(50% - 48px - 12px)",
            left: "calc(50% - 64px + 16px)",
            transformOrigin: "bottom center",
            transform: `rotateX(${mix(0, -25, openProgress)}deg) translateY(${mix(0, -2, openProgress)}px) translateZ(0)`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            zIndex: 10,
            boxShadow: `0 8px 18px rgba(0,0,0,0.08), 0 0 0 1px ${palette.border}, inset 0 1px 0 rgba(255,255,255,0.18)`,
          }}
        />

        <div
          className="absolute pointer-events-none"
          style={{
            top: "58%",
            left: "50%",
            transform: "translate(-50%, -50%) translateZ(0)",
            zIndex: 20,
            willChange: "transform",
          }}
          >
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard
                key={project.id}
                image={project.image}
                delay={index * 80}
                progress={openProgress}
                index={index}
                shouldLoad={shouldLoadProjects}
              />
            ))}
          </div>

        <div
          aria-hidden="true"
          className="absolute h-24 w-32 rounded-lg shadow-lg overflow-hidden"
          style={{
            background: "var(--folder-front)",
            top: "calc(50% - 48px + 4px)",
            transformOrigin: "bottom center",
            transform: `rotateX(${mix(0, 25, openProgress)}deg) translateY(${mix(0, 8, openProgress)}px) translateZ(0)`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            zIndex: 30,
            boxShadow: `0 24px 32px rgba(0,0,0,0.14), 0 0 0 1px ${palette.border}, inset 0 1px 0 rgba(255,255,255,0.26)`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 38%, transparent 62%)",
            }}
          />

          <FolderBrandSticker progress={openProgress} />
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-2 text-center">
        <h3
          className="text-lg font-semibold text-white transition-all duration-300"
          style={{
            transform: isInteractive ? "translateY(4px)" : "translateY(0)",
          }}
        >
          {title}
        </h3>

        <p
          className="max-w-[28ch] text-sm leading-6 text-white/72 transition-all duration-300"
          style={{
            opacity: isInteractive ? 0.78 : 1,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

function FolderBrandSticker({ progress }: { progress: number }) {
  const scale = mix(1, 1.04, progress);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2"
      style={{
        width: "68px",
        height: "68px",
        transform: `translate(-50%, -50%) scale(${scale})`,
        transformOrigin: "center",
      }}
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: "58px",
          height: "58px",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.05) 42%, transparent 72%)",
          opacity: 0.42,
          filter: "blur(10px)",
        }}
      />

      <GoodLogFolderGlyph
        className="absolute left-1/2 top-1/2"
        style={{
          width: "34px",
          height: "34px",
          transform: "translate(calc(-50% + 1px), calc(-50% + 1.2px))",
          opacity: 0.18,
          filter: "blur(0.2px)",
        }}
        colors={{
          top: "rgba(30, 24, 18, 0.46)",
          left: "rgba(30, 24, 18, 0.46)",
          right: "rgba(30, 24, 18, 0.46)",
          ribbon: "rgba(30, 24, 18, 0.46)",
        }}
      />

      <GoodLogFolderGlyph
        className="absolute left-1/2 top-1/2"
        style={{
          width: "34px",
          height: "34px",
          transform: "translate(calc(-50% - 0.9px), calc(-50% - 1px))",
          opacity: 0.16,
          mixBlendMode: "screen",
        }}
        colors={{
          top: "rgba(255,255,255,0.68)",
          left: "rgba(255,255,255,0.68)",
          right: "rgba(255,255,255,0.68)",
          ribbon: "rgba(255,255,255,0.68)",
        }}
      />

      <GoodLogFolderGlyph
        className="absolute left-1/2 top-1/2"
        style={{
          width: "34px",
          height: "34px",
          transform: "translate(-50%, -50%)",
          opacity: 0.56,
          filter: "saturate(0.82) brightness(1.02)",
        }}
        colors={{
          top: "rgba(255,255,255,0.40)",
          left: "rgba(255,255,255,0.30)",
          right: "rgba(255,255,255,0.30)",
          ribbon: "rgba(255,255,255,0.34)",
        }}
      />
    </div>
  );
}

function GoodLogFolderGlyph({
  className,
  style,
  colors,
}: {
  className?: string;
  style?: CSSProperties;
  colors: {
    top: string;
    left: string;
    right: string;
    ribbon: string;
  };
}) {
  return (
    <svg
      viewBox="0 0 1024 1024"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      style={style}
    >
      <circle cx="512" cy="197.49" r="89.2" fill={colors.top} />
      <path
        d="M247.73,560.22c44.48,43.41,108.28,64.84,158.51,35.64c-50.41,28.9-63.75,94.87-48.39,155.09
        c13.57,52.55,16.87,108.42,8.25,164.75c51.02-29.46,68.99-39.83,120.01-69.29c7.93-51.83,5.77-103.27-5.2-152.09
        c-30.77-140.81-92.15-184.52-122.61-212.36c-36.8-33.91-80.27-61.5-129.12-80.55c-51.02,29.46-68.99,39.83-120.01,69.29
        C162.26,491.4,209,522.19,247.73,560.22z"
        fill={colors.left}
      />
      <circle cx="219.89" cy="703.45" r="89.2" fill={colors.left} />
      <path
        d="M666.16,750.95c15.35-60.22,2.01-126.19-48.39-155.09c50.23,29.21,114.03,7.77,158.51-35.64
        c38.73-38.03,85.46-68.82,138.56-89.52c-51.02-29.46-68.99-39.83-120.01-69.29c-48.85,19.05-92.32,46.64-129.12,80.55
        c-106.56,97.05-113.72,172.07-122.61,212.36c-10.97,48.83-13.13,100.26-5.19,152.09c51.02,29.46,68.99,39.83,120.01,69.29
        C649.29,859.38,652.58,803.51,666.16,750.95z"
        fill={colors.right}
      />
      <circle cx="804.11" cy="703.45" r="89.2" fill={colors.right} />
      <path
        d="M623.05,295.42C582.59,313.57,512,354.38,512,412.3c0-57.93-44.52-94.04-110.14-119.08
        c-50.69-19.34-102.33-39.61-146.77-75.22v138.57c0,0,80.3,24.62,151.12,76.63c54.56,40,94.45,101.4,105.79,169.92
        c11.23-68.09,50.7-129.09,104.72-169.09c0.34-0.29,0.73-0.59,1.08-0.83c70.82-52.02,151.12-76.63,151.12-76.63V218.01
        C724.46,253.61,672.55,273.23,623.05,295.42z"
        fill={colors.ribbon}
      />
    </svg>
  );
}

function ProjectCard({ image, delay, progress, index, shouldLoad }: ProjectCardProps) {
  const rotations = [-12, 0, 12];
  const translations = [-55, 0, 55];
  const visibleProgress = clamp(progress);
  const verticalLift = [-78, -70, -78];

  return (
    <div
      className="absolute h-28 w-20 overflow-hidden rounded-lg border border-border bg-card shadow-xl"
      style={{
        transform: `translateY(${mix(0, verticalLift[index], visibleProgress)}px) translateX(${mix(0, translations[index], visibleProgress)}px) rotate(${mix(0, rotations[index], visibleProgress)}deg) scale(${mix(0.5, 1, visibleProgress)})`,
        opacity: visibleProgress,
        transition: `all 600ms cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}ms`,
        zIndex: 10 - index,
        left: "-40px",
        top: "-56px",
        transformOrigin: "center center",
        willChange: "transform, opacity",
      }}
      aria-hidden="true"
    >
      <img
        src={shouldLoad ? image : undefined}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
