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
}

interface ProjectCardProps {
  image: string;
  delay: number;
  progress: number;
  index: number;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

export function AnimatedFolder({ title, description, projects, className }: AnimatedFolderProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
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
          minWidth: "280px",
          minHeight: "320px",
          perspective: "1000px",
          transform: "translateZ(0)",
          willChange: "transform",
        } as CSSProperties
      }
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
      aria-label={title}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[1.85rem] transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle at 50% 72%, rgba(212, 169, 95, 0.22) 0%, rgba(212, 169, 95, 0.06) 34%, transparent 72%)",
          opacity: mix(0.56, 1, openProgress),
        }}
      />

      <div className="relative mb-4 flex items-center justify-center" style={{ height: "164px", width: "204px" }}>
        <div
          aria-hidden="true"
          className="absolute h-24 w-32 rounded-lg bg-folder-back shadow-md"
          style={{
            transformOrigin: "bottom center",
            transform: `rotateX(${mix(0, -15, openProgress)}deg) translateZ(0)`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            zIndex: 10,
            boxShadow: "0 16px 30px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute h-4 w-12 rounded-t-md bg-folder-tab"
          style={{
            top: "calc(50% - 48px - 12px)",
            left: "calc(50% - 64px + 16px)",
            transformOrigin: "bottom center",
            transform: `rotateX(${mix(0, -25, openProgress)}deg) translateY(${mix(0, -2, openProgress)}px) translateZ(0)`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            zIndex: 10,
            boxShadow: "0 8px 18px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.18)",
          }}
        />

        <div
          className="absolute pointer-events-none"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%) translateZ(0)",
            zIndex: 20,
            willChange: "transform",
          }}
          >
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.id} image={project.image} delay={index * 80} progress={openProgress} index={index} />
            ))}
          </div>

        <div
          aria-hidden="true"
          className="absolute h-24 w-32 rounded-lg bg-folder-front shadow-lg"
          style={{
            top: "calc(50% - 48px + 4px)",
            transformOrigin: "bottom center",
            transform: `rotateX(${mix(0, 25, openProgress)}deg) translateY(${mix(0, 8, openProgress)}px) translateZ(0)`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            zIndex: 30,
            boxShadow: "0 24px 32px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.26)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-32 overflow-hidden rounded-lg"
          style={{
            top: "calc(50% - 48px + 4px)",
            background: "linear-gradient(135deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 38%, transparent 62%)",
            transformOrigin: "bottom center",
            transform: `rotateX(${mix(0, 25, openProgress)}deg) translateY(${mix(0, 8, openProgress)}px) translateZ(0)`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            zIndex: 31,
          }}
        />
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

function ProjectCard({ image, delay, progress, index }: ProjectCardProps) {
  const rotations = [-12, 0, 12];
  const translations = [-55, 0, 55];
  const visibleProgress = clamp(progress);

  return (
    <div
      className="absolute h-28 w-20 overflow-hidden rounded-lg border border-border bg-card shadow-xl"
      style={{
        transform: `translateY(${mix(0, -90, visibleProgress)}px) translateX(${mix(0, translations[index], visibleProgress)}px) rotate(${mix(0, rotations[index], visibleProgress)}deg) scale(${mix(0.5, 1, visibleProgress)})`,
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
      <img src={image} alt="" aria-hidden="true" className="h-full w-full object-cover" />
    </div>
  );
}
