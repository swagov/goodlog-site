"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MenuItem {
  icon: LucideIcon | React.FC<{ className?: string }>;
  label: string;
  href: string;
  gradient: string;
  iconColor: string;
}

export interface MenuBarProps extends React.HTMLAttributes<HTMLDivElement> {
  items: MenuItem[];
  activeItem?: string;
  onItemClick?: (label: string) => void;
  orientation?: "horizontal" | "vertical";
}

const itemVariants = {
  initial: { rotateX: 0, opacity: 1 },
  hover: { rotateX: -90, opacity: 0 },
};

const backVariants = {
  initial: { rotateX: 90, opacity: 0 },
  hover: { rotateX: 0, opacity: 1 },
};

const sharedTransition = {
  type: "spring",
  stiffness: 110,
  damping: 20,
  duration: 0.42,
};

const glowVariants = {
  initial: { opacity: 0, scale: 0.84 },
  hover: {
    opacity: 1,
    scale: 1.08,
    transition: {
      opacity: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
      scale: { duration: 0.34, type: "spring", stiffness: 280, damping: 24 },
    },
  },
};

const navGlowVariants = {
  initial: { opacity: 0.55 },
  hover: {
    opacity: 1,
    transition: {
      duration: 0.32,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export const MenuBar = React.forwardRef<HTMLDivElement, MenuBarProps>(
  ({ className, items, activeItem, onItemClick, orientation = "horizontal", ...props }, ref) => (
    <motion.nav
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[18px] border border-white/36 bg-white/22 p-1.5 shadow-[0_10px_22px_rgba(55,73,67,0.06)] backdrop-blur-[18px] supports-[backdrop-filter]:bg-white/18",
        className,
      )}
      initial="initial"
      whileHover="hover"
      {...props}
    >
      <motion.div
        className="pointer-events-none absolute -inset-3 rounded-[24px] bg-[radial-gradient(circle_at_top,rgba(173,230,209,0.18),transparent_44%),radial-gradient(circle_at_bottom_right,rgba(255,214,196,0.14),transparent_42%)]"
        variants={navGlowVariants}
      />
      <ul
        className={cn(
          "relative z-10 flex items-center gap-2",
          orientation === "vertical" ? "flex-col items-stretch" : "flex-row flex-wrap",
        )}
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.label === activeItem;

          return (
            <motion.li
              key={item.label}
              className={cn("relative", orientation === "vertical" ? "w-full" : "")}
              whileHover="hover"
              initial="initial"
            >
              <a
                href={item.href}
                onClick={() => onItemClick?.(item.label)}
                className={cn("block", orientation === "vertical" ? "w-full" : "")}
              >
                <div className="relative overflow-visible rounded-[18px]" style={{ perspective: "700px" }}>
                  <motion.div
                    className="pointer-events-none absolute inset-0 z-0 rounded-[18px]"
                    variants={glowVariants}
                    animate={isActive ? "hover" : "initial"}
                    style={{
                      background: item.gradient,
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  <motion.div
                    className={cn(
                      "relative z-10 flex items-center gap-2.5 rounded-[18px] px-4 py-2.5 text-[13px] font-medium tracking-[-0.12px] text-[#51665c] transition-colors duration-300",
                      "relative z-10 flex items-center gap-2 rounded-[14px] px-3.5 py-2 text-[12.5px] font-medium tracking-[-0.1px] text-[#51665c] transition-colors duration-300",
                      orientation === "vertical" ? "w-full justify-start" : "justify-center",
                      isActive ? "text-[#102119]" : "hover:text-[#102119]",
                    )}
                    variants={itemVariants}
                    transition={sharedTransition}
                    style={{
                      transformStyle: "preserve-3d",
                      transformOrigin: "center bottom",
                    }}
                  >
                    <span
                      className="inline-flex items-center justify-center"
                      style={{ color: isActive ? item.iconColor : "#41564c" }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{item.label}</span>
                  </motion.div>

                  <motion.div
                    className={cn(
                      "absolute inset-0 z-10 flex items-center gap-2 rounded-[14px] px-3.5 py-2 text-[12.5px] font-medium tracking-[-0.1px] text-[#102119]",
                      orientation === "vertical" ? "w-full justify-start" : "justify-center",
                    )}
                    variants={backVariants}
                    transition={sharedTransition}
                    style={{
                      transformStyle: "preserve-3d",
                      transformOrigin: "center top",
                      rotateX: 90,
                    }}
                  >
                    <span className="inline-flex items-center justify-center" style={{ color: item.iconColor }}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{item.label}</span>
                  </motion.div>
                </div>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </motion.nav>
  ),
);

MenuBar.displayName = "MenuBar";
