"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * One cursor-following label for the whole page.
 *
 * Any element carrying `data-cursor-label="View"` gets the behaviour; this
 * component is mounted once and finds them by event delegation. The previous
 * design wrapped every card in its own follower component, which meant nine
 * client components and eighteen springs on the product grid — all of it
 * hydrated on phones, where there is no cursor to follow at all.
 *
 * Mouse and fine pointers only, from the `lg` breakpoint up, and never under
 * prefers-reduced-motion. On anything else this mounts, finds the environment
 * unsuitable, attaches no listeners and renders nothing.
 *
 * The label is decoration: it repeats what each card's own link already says,
 * so it is aria-hidden and never focusable.
 */

const QUERY = "(min-width: 1024px) and (pointer: fine)";
const SPRING = { stiffness: 450, damping: 38, mass: 0.35 };

export default function CursorLabel() {
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, SPRING);
  const smoothY = useSpring(y, SPRING);

  useEffect(() => {
    const suitable =
      window.matchMedia(QUERY).matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!suitable) return;

    let current: Element | null = null;

    function target(event: PointerEvent): Element | null {
      if (event.pointerType !== "mouse") return null;
      const node = event.target;
      if (!(node instanceof Element)) return null;
      return node.closest("[data-cursor-label]");
    }

    function onMove(event: PointerEvent) {
      const hit = target(event);

      if (!hit) {
        if (current) {
          current = null;
          setLabel(null);
        }
        return;
      }

      if (hit !== current) {
        current = hit;
        // Jump rather than spring in from the last card's position.
        smoothX.jump(event.clientX);
        smoothY.jump(event.clientY);
        setLabel(hit.getAttribute("data-cursor-label") || "View");
      }

      x.set(event.clientX);
      y.set(event.clientY);
    }

    function onLeave() {
      current = null;
      setLabel(null);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    // A scroll under a stationary cursor can slide the card out from under it.
    window.addEventListener("scroll", onLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
    };
  }, [x, y, smoothX, smoothY]);

  if (label === null) return null;

  return (
    <motion.span
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-50"
    >
      <span className="label -translate-x-1/2 -translate-y-1/2 block bg-accent px-3 py-2 text-accent-ink">
        {label}
      </span>
    </motion.span>
  );
}
