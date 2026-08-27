"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type DemoProgressProps = {
  /** Percent complete, 0–100. */
  value: number;
  className?: string;
  barClassName?: string;
};

export function DemoProgress({
  value,
  className,
  barClassName,
}: DemoProgressProps) {
  const reduce = useReducedMotion();
  const width = `${Math.min(100, Math.max(0, value))}%`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-[5px] overflow-hidden rounded bg-track",
        className,
      )}
    >
      {reduce ? (
        <div
          className={cn("h-full rounded bg-accent", barClassName)}
          style={{ width }}
        />
      ) : (
        <motion.div
          className={cn("h-full rounded bg-accent", barClassName)}
          initial={{ width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </div>
  );
}
