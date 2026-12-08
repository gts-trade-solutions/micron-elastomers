import type { Transition } from "motion/react";

/**
 * Motion tokens. These mirror the easing and duration custom properties in
 * app/globals.css, so a CSS transition and a Motion animation on the same
 * element agree.
 *
 * Everything here animates `transform` and `opacity` only — never layout
 * properties — so the compositor can run it off the main thread.
 */

export const ease = {
  /** Entrances and reveals. */
  outExpo: [0.16, 1, 0.3, 1],
  /** Page and pin transitions. */
  inOutQuint: [0.83, 0, 0.17, 1],
  /** Hovers and small state changes. */
  outQuart: [0.25, 1, 0.5, 1],
} as const;

export const duration = {
  fast: 0.18,
  base: 0.4,
  slow: 0.7,
  draw: 1.4,
} as const;

/* Section reveals, the hero entrance and the self-drawing line art used to
   live here as Motion variants. They are CSS now — see the "one-shot
   animation, without JavaScript" block in app/globals.css. What remains is
   what genuinely needs a JS animation: springs, scroll-linked values, the
   header and page transitions. */

/** Magnetic button spring. Low mass so it tracks the cursor without lag. */
export const magneticSpring: Transition = {
  type: "spring",
  stiffness: 170,
  damping: 17,
  mass: 0.12,
};

/**
 * Page transition, used by the route-change wrapper.
 *
 * Enter only, deliberately. An exit animation would keep the outgoing page
 * mounted alongside the incoming one, and because both sit in normal flow
 * that stacks two full pages and jumps the layout. Fading the new page in
 * reads as a transition without that cost.
 */
export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: ease.inOutQuint },
} as const;
