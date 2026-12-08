import type { CSSProperties, ReactNode } from "react";

/**
 * Scroll-triggered entrance: fade plus a 24px rise, fired once.
 *
 * Deliberately *not* a client component. It renders a plain element carrying
 * `data-reveal` and a delay; the CSS in globals.css does the animation and the
 * single observer in ScrollReveal decides when. So a page with forty reveals
 * ships no extra JavaScript for any of them.
 *
 * Stagger comes from the `index` prop, not from a parent orchestrating its
 * children. A parent-driven stagger that fires once silently stops animating
 * anything mounted after it has already fired — so a list that grows after
 * first paint leaves its new rows invisible. Per-element delays have no such
 * failure mode.
 */

/** Seconds between staggered siblings, in ms here. */
const STAGGER_MS = 70;

type RevealProps = {
  children: ReactNode;
  /** Position in a staggered group. Each step adds STAGGER_MS. */
  index?: number;
  /** Extra delay in ms, on top of the index stagger. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "span" | "p";
};

export default function Reveal({
  children,
  index = 0,
  delay = 0,
  className,
  as: Component = "div",
}: RevealProps) {
  const total = delay + index * STAGGER_MS;

  return (
    <Component
      data-reveal=""
      className={className}
      style={
        total > 0 ? ({ "--reveal-delay": `${total}ms` } as CSSProperties) : undefined
      }
    >
      {children}
    </Component>
  );
}
