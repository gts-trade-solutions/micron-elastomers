"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Shared easing for every entrance on the page. */
export const EASE_SPEC: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait once the element is in view. */
  delay?: number;
  /** Distance in px to rise from. */
  y?: number;
  duration?: number;
  className?: string;
};

/**
 * Fades and rises its children when they first enter the viewport.
 * Fires once — scrolling back up does not replay it.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.7,
  className,
}: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration, delay, ease: EASE_SPEC }}
    >
      {children}
    </motion.div>
  );
}
