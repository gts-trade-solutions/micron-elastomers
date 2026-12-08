"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * `reducedMotion="user"` makes every Motion animation that moves an element
 * resolve instantly for anyone who has asked for reduced motion, while still
 * animating opacity. Combined with the `prefers-reduced-motion` block in
 * globals.css and Lenis's own `respectReducedMotion`, that covers all three
 * animation systems on the site from one setting each.
 */
export default function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
