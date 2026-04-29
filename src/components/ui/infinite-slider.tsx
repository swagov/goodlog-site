"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

type InfiniteSliderProps = {
  children: ReactNode;
  gap?: number;
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  duration = 30,
  reverse = false,
  className,
}: InfiniteSliderProps) {
  return (
    <div
      className={cn("infinite-slider", className)}
      style={{ "--slider-gap": `${gap}px`, "--slider-duration": `${duration}s` } as CSSProperties}
    >
      <div className={cn("infinite-slider-track", reverse && "infinite-slider-track-reverse")}>
        {children}
        {children}
      </div>
    </div>
  );
}
