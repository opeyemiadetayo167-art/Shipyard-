"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

import { HeroPreview } from "@/components/landing/hero-preview";
import { LandingCta } from "@/components/landing/landing-cta";
import { LandingEyebrow } from "@/components/landing/landing-eyebrow";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const preview: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function LandingHero() {
  const reduce = useReducedMotion();
  const animate = !reduce;

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:px-8 lg:pt-24">
        <motion.div
          variants={animate ? container : undefined}
          initial={animate ? "hidden" : false}
          animate={animate ? "visible" : undefined}
        >
          <motion.div variants={animate ? item : undefined}>
            <LandingEyebrow>A workspace for people who build</LandingEyebrow>
          </motion.div>

          <motion.h1
            variants={animate ? item : undefined}
            className="mt-6 max-w-4xl text-[2.6rem] font-bold leading-[1.04] tracking-[-0.025em] text-ink sm:text-6xl lg:text-7xl"
          >
            <span className="block">Build the work.</span>
            <span className="block text-muted">
              Don&apos;t lose the thread.
            </span>
          </motion.h1>

          <motion.p
            variants={animate ? item : undefined}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Shipyard keeps your projects, next steps, notes, and development
            history together—so you can focus on building instead of keeping
            everything in your head.
          </motion.p>

          <motion.div
            variants={animate ? item : undefined}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <LandingCta href="/signup" size="lg">
              Get started
              <span aria-hidden="true">&rarr;</span>
            </LandingCta>
            <LandingCta href="/#how-it-works" variant="secondary" size="lg">
              See how it works
              <span aria-hidden="true">&darr;</span>
            </LandingCta>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 sm:mt-20"
          variants={animate ? preview : undefined}
          initial={animate ? "hidden" : false}
          animate={animate ? "visible" : undefined}
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
