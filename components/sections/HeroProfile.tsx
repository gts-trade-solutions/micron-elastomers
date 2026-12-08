"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import ProfileArt from "@/components/profiles/ProfileArt";

/**
 * The hero's profile cross-section: it draws itself stroke by stroke on load,
 * then extrudes along the scroll.
 *
 * The extrusion is a stack of copies of the same section, offset along an
 * isometric vector. As the page scrolls the offsets open out, so the flat
 * drawing reads as a length of extruded profile receding from the die.
 *
 * This is the only part of the hero that needs JavaScript, because it is
 * genuinely scroll-linked. The draw-on and the hero's text entrance are both
 * CSS, so none of the hero's content waits for this component to hydrate.
 *
 * Only transform and opacity are animated, all from a single scroll
 * MotionValue, so the effect stays on the compositor.
 */

/** Copies behind the face. A fixed list, so hook order never changes. */
const GHOSTS = [1, 2, 3, 4, 5, 6] as const;

/** Offset per ghost at full extrusion, in px. */
const STEP_X = 26;
const STEP_Y = -22;

function Ghost({
  depth,
  index,
}: {
  depth: MotionValue<number>;
  index: number;
}) {
  // Each copy travels proportionally further, so the stack fans out evenly.
  const x = useTransform(depth, [0, 1], [0, STEP_X * index]);
  const y = useTransform(depth, [0, 1], [0, STEP_Y * index]);
  // Nearest ghosts are strongest; everything fades as it recedes.
  const opacity = useTransform(
    depth,
    [0, 0.15, 1],
    [0, 0.5 / index, 0.34 / index],
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, opacity }}
      className="absolute inset-0 text-accent"
    >
      <ProfileArt
        id="bulb"
        immediate
        strokeWidth={1.25}
        className="h-full w-full"
      />
    </motion.div>
  );
}

export default function HeroProfile() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    // Progress stays at 0 until the drawing's top reaches the top of the
    // viewport, and hits 1 once its bottom has passed it. The drawing is
    // vertically centred in the hero, so an offset that opened earlier (for
    // instance "start center") would already be part-way through at page
    // load — the section would arrive pre-extruded instead of extruding as
    // you scroll.
    offset: ["start start", "end start"],
  });

  const depth = scrollYProgress;
  // The face itself drifts a little, for parallax against the text.
  const faceY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const faceScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <div ref={ref} className="pointer-events-none relative aspect-square w-full">
      {/* Ghosts first, so the crisp face sits on top of the stack. */}
      {[...GHOSTS].reverse().map((index) => (
        <Ghost key={index} depth={depth} index={index} />
      ))}

      {/* The die face: full-strength strokes, drawn on load. */}
      <motion.div
        style={{ y: faceY, scale: faceScale }}
        className="absolute inset-0 text-accent"
      >
        <ProfileArt
          id="bulb"
          immediate
          strokeWidth={1.75}
          stagger={260}
          className="h-full w-full"
          title="Cross-section of an EPDM bulb seal profile"
        />
      </motion.div>
    </div>
  );
}
