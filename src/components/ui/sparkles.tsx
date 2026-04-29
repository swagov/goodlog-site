"use client";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/landing/hooks/usePrefersReducedMotion";
import type { CSSProperties } from "react";

type SparklesProps = {
  className?: string;
  density?: number;
  color?: string;
  opacity?: number;
  size?: number;
};

const SPARKLE_POSITIONS = [
  [8, 22], [14, 68], [21, 38], [26, 84], [32, 14], [38, 56],
  [44, 76], [49, 28], [55, 62], [61, 18], [67, 45], [73, 82],
  [79, 31], [85, 70], [91, 50], [18, 12], [35, 88], [52, 8],
  [69, 64], [87, 18], [11, 48], [29, 72], [46, 36], [63, 92],
];

export function Sparkles({
  className,
  density = 24,
  color = "#67B97D",
  opacity = 0.5,
  size = 2,
}: SparklesProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const count = Math.max(8, Math.min(SPARKLE_POSITIONS.length, Math.round(density)));

  return (
    <div
      className={cn("sparkles-field", prefersReducedMotion && "sparkles-field-reduced", className)}
      aria-hidden="true"
      style={{ "--sparkles-color": color, "--sparkles-opacity": opacity, "--sparkles-size": `${size}px` } as CSSProperties}
    >
      {SPARKLE_POSITIONS.slice(0, count).map(([top, left], index) => (
        <span
          key={`${top}-${left}`}
          className="sparkles-dot"
          style={{
            "--sparkle-top": `${top}%`,
            "--sparkle-left": `${left}%`,
            "--sparkle-delay": `${(index % 8) * 0.38}s`,
            "--sparkle-scale": `${0.72 + (index % 5) * 0.16}`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
