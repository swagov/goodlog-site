"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FONTS } from "@/landing/constants/fonts";

export interface SquishyPricingItem {
  label: string;
  monthlyPrice: string;
  description: string;
  cta: string;
  href: string;
  background: string;
  buttonClass: string;
  BGComponent: React.ComponentType;
}

interface PricingSquishyDeckProps {
  items: SquishyPricingItem[];
}

export function PricingSquishyDeck({ items }: PricingSquishyDeckProps) {
  return (
    <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
      {items.map((item) => (
        <PricingCard key={item.label} {...item} />
      ))}
    </div>
  );
}

interface PricingCardProps extends SquishyPricingItem {}

function PricingCard({
  label,
  monthlyPrice,
  description,
  cta,
  href,
  background,
  buttonClass,
  BGComponent,
}: PricingCardProps) {
  return (
    <motion.article
      whileHover="hover"
      transition={{ duration: 0.9, ease: "backInOut" }}
      variants={{ hover: { scale: 1.022, y: -4 } }}
      className={cn(
        "relative min-h-[460px] w-full min-w-0 overflow-hidden rounded-[28px] bg-gradient-to-br p-8 text-white shadow-[0_28px_64px_rgba(70,84,78,0.12)] transition-shadow hover:shadow-[0_34px_80px_rgba(70,84,78,0.16)] md:min-h-[500px] md:p-9",
        background,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_38%)]"
      />
      <div className="relative z-10 text-white">
        <span
          className="mb-4 block w-fit rounded-full border border-white/20 bg-white/16 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/92 backdrop-blur-sm"
          style={{ fontFamily: FONTS.text }}
        >
          {label}
        </span>
        <motion.span
          initial={{ scale: 0.85 }}
          variants={{ hover: { scale: 1 } }}
          transition={{ duration: 0.9, ease: "backInOut" }}
          className="my-2 block origin-top-left text-[60px] font-semibold leading-[0.96] tracking-[-0.08em] md:text-[70px]"
          style={{ fontFamily: FONTS.display }}
        >
          {monthlyPrice}
          <br />
          <span
            className="text-[0.3em] font-medium tracking-[-0.02em] text-white/80"
            style={{ fontFamily: FONTS.text }}
          >
            {label === "Students" ? "Launch Access" : "Pilot Pricing"}
          </span>
        </motion.span>
        <p
          className="max-w-[28rem] text-[15px] leading-7 text-white/88 md:text-[16px]"
          style={{ fontFamily: FONTS.text }}
        >
          {description}
        </p>
      </div>
      <a
        href={href}
        className={cn(
          buttonClass,
          "absolute bottom-5 left-5 right-5 z-20 justify-center rounded-full px-6 py-3.5 text-center text-[14px] font-semibold tracking-[-0.02em]",
        )}
        style={{ fontFamily: FONTS.text }}
      >
        {cta}
      </a>
      <BGComponent />
    </motion.article>
  );
}

function BGComponent1() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute right-[-10%] top-[-6%] h-52 w-52 rounded-full bg-black/15 blur-[1px]"
        animate={{ y: [0, -12, 0], x: [0, 10, 0], scale: [1, 1.05, 1] }}
        variants={{ hover: { y: -20, x: 12, scale: 1.12 } }}
        transition={{ duration: 11, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[8%] left-[-8%] h-40 w-72 rounded-full bg-black/15"
        animate={{ y: [0, 12, 0], rotate: [0, -4, 0], scaleX: [1, 1.08, 1] }}
        variants={{ hover: { y: 18, rotate: -8, scaleX: 1.16 } }}
        transition={{ duration: 12.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        className="absolute left-[18%] top-[21%] h-44 w-44 rounded-full border border-white/18"
        animate={{ y: [0, 8, 0], rotate: [0, 10, 0], scale: [1, 1.03, 1] }}
        variants={{ hover: { y: -10, rotate: 18, scale: 1.08 } }}
        transition={{ duration: 13, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.8 }}
      />
    </div>
  );
}

function BGComponent2() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute left-[8%] top-[12%] h-40 w-40 rounded-[28px] bg-black/15"
        animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }}
        variants={{ hover: { y: 20, rotate: 10, scale: 1.04 } }}
        transition={{ duration: 10.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[10%] top-[20%] h-32 w-32 rounded-[24px] border border-white/16 bg-black/12"
        animate={{ y: [0, -12, 0], rotate: [0, -8, 0], x: [0, 6, 0] }}
        variants={{ hover: { y: -18, rotate: -14, x: 10, scale: 1.05 } }}
        transition={{ duration: 11.8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.25 }}
      />
      <motion.div
        className="absolute bottom-[12%] left-[18%] h-28 w-56 rounded-[22px] bg-black/14"
        animate={{ y: [0, -8, 0], rotate: [0, 3, 0], scaleX: [1, 1.04, 1] }}
        variants={{ hover: { y: -16, rotate: -5, scaleX: 1.1 } }}
        transition={{ duration: 12.8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.45 }}
      />
      <motion.div
        className="absolute bottom-[20%] right-[12%] h-44 w-44 rounded-[34px] border border-white/14"
        animate={{ y: [0, 10, 0], rotate: [0, -6, 0], scale: [1, 1.02, 1] }}
        variants={{ hover: { y: 18, rotate: -10, scale: 1.05 } }}
        transition={{ duration: 13.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.9 }}
      />
    </div>
  );
}

function BGComponent3() {
  return (
    <motion.svg
      width="320"
      height="384"
      viewBox="0 0 320 384"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 z-0"
      variants={{ hover: { scale: 1.25 } }}
      transition={{ duration: 1, ease: "backInOut" }}
      aria-hidden="true"
    >
      <motion.path
        variants={{ hover: { y: -50 } }}
        transition={{ delay: 0.3, duration: 1, ease: "backInOut" }}
        d="M148.893 157.531C154.751 151.673 164.249 151.673 170.107 157.531L267.393 254.818C273.251 260.676 273.251 270.173 267.393 276.031L218.75 324.674C186.027 357.397 132.973 357.397 100.25 324.674L51.6068 276.031C45.7489 270.173 45.7489 260.676 51.6068 254.818L148.893 157.531Z"
        fill="rgba(0, 0, 0, 0.2)"
      />
      <motion.path
        variants={{ hover: { y: -50 } }}
        transition={{ delay: 0.2, duration: 1, ease: "backInOut" }}
        d="M148.893 99.069C154.751 93.2111 164.249 93.2111 170.107 99.069L267.393 196.356C273.251 202.213 273.251 211.711 267.393 217.569L218.75 266.212C186.027 298.935 132.973 298.935 100.25 266.212L51.6068 217.569C45.7489 211.711 45.7489 202.213 51.6068 196.356L148.893 99.069Z"
        fill="rgba(0, 0, 0, 0.2)"
      />
      <motion.path
        variants={{ hover: { y: -50 } }}
        transition={{ delay: 0.1, duration: 1, ease: "backInOut" }}
        d="M148.893 40.6066C154.751 34.7487 164.249 34.7487 170.107 40.6066L267.393 137.893C273.251 143.751 273.251 153.249 267.393 159.106L218.75 207.75C186.027 240.473 132.973 240.473 100.25 207.75L51.6068 159.106C45.7489 153.249 45.7489 143.751 51.6068 137.893L148.893 40.6066Z"
        fill="rgba(0, 0, 0, 0.2)"
      />
    </motion.svg>
  );
}

export default function DemoOne() {
  return (
    <section className="bg-background px-4 py-12">
      <div className="mx-auto w-fit">
        <PricingCard
          label="Students"
          monthlyPrice="Free"
          description="A personal portfolio for extracurriculars, CAS tracking, reflections, and evidence collection."
          cta="Join Waitlist"
          href="#waitlist"
          background="from-[#4A8F61] to-[#2E4F72]"
          buttonClass="bp"
          BGComponent={BGComponent1}
        />
      </div>
    </section>
  );
}

export { BGComponent1, BGComponent2, BGComponent3 };
