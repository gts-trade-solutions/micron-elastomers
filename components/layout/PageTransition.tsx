"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { pageTransition } from "@/lib/motion";

/**
 * Cross-fade between routes, keyed on the pathname.
 *
 * `mode="wait"` would hold the old page while the new one loads and make
 * navigation feel slower, so the two overlap instead. `initial={false}`
 * suppresses the animation on first load, where it would only delay the hero.
 *
 * Under prefers-reduced-motion the MotionConfig in the root layout reduces
 * this to an opacity change with no movement.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={pageTransition.initial}
        animate={pageTransition.animate}
        transition={pageTransition.transition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
