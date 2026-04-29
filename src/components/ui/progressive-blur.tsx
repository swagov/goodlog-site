"use client";

import { cn } from "@/lib/utils";

type ProgressiveBlurProps = {
  direction?: "left" | "right" | "top" | "bottom";
  className?: string;
};

export function ProgressiveBlur({ direction = "right", className }: ProgressiveBlurProps) {
  return <div className={cn("progressive-blur", `progressive-blur-${direction}`, className)} aria-hidden="true" />;
}
