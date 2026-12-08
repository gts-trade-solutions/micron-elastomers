"use client";

import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { magneticSpring } from "@/lib/motion";

/**
 * Magnetic hover: the element leans toward the cursor, then springs back.
 *
 * Pointer-driven only — it never runs on touch, and `useReducedMotion` short
 * circuits it to a plain wrapper so a reduced-motion visitor gets a button
 * that does not move under their cursor.
 *
 * The children keep their own DOM semantics: this renders a span and moves it,
 * so a <button> or <a> inside stays focusable and keyboard-operable.
 */
export default function Magnetic({
  children,
  /** How far the element may travel from centre, in px. */
  strength = 10,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={className}>{children}</span>;
  }

  function handleMove(event: React.PointerEvent<HTMLSpanElement>) {
    // Coarse pointers have no hover state to lean into.
    if (event.pointerType !== "mouse") return;

    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    // Normalise to the element's own half-extent, then scale, so a wide
    // button and a small one lean by the same amount.
    x.set((offsetX / (rect.width / 2)) * strength);
    y.set((offsetY / (rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ x, y, display: "inline-block" }}
      transition={magneticSpring}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      // A keyboard user never fires pointer events; make sure a focus that
      // follows a stray hover does not leave the element displaced.
      onBlurCapture={reset}
    >
      {children}
    </motion.span>
  );
}
