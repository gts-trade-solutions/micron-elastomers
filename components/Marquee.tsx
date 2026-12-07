"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useRef, useState } from "react";
import { featuredProducts } from "@/lib/content";

/** Scroll speed in pixels per second. */
const SPEED = 55;

function Track({
  hidden = false,
  className = "",
}: {
  hidden?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex shrink-0 items-center ${className}`}
      aria-hidden={hidden ? "true" : undefined}
    >
      {featuredProducts.map((product) => (
        <div key={product} className="flex shrink-0 items-center">
          <span className="text-sm font-medium whitespace-nowrap text-muted sm:text-base">
            {product}
          </span>
          <span
            aria-hidden="true"
            className="mx-6 h-1.5 w-1.5 shrink-0 rounded-full bg-accent sm:mx-8"
          />
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  /** Eased 0–1 multiplier so pausing and resuming are not abrupt. */
  const speedFactor = useRef(1);
  const [paused, setPaused] = useState(false);

  useAnimationFrame((_, delta) => {
    // Reduced motion: never move. The CSS in globals.css turns the strip into
    // a manually scrollable list instead. Markup is identical either way, so
    // there is nothing for hydration to disagree about.
    if (reduceMotion) return;

    const target = paused ? 0 : 1;
    speedFactor.current +=
      (target - speedFactor.current) * Math.min(1, delta / 140);

    const trackWidth = trackRef.current?.offsetWidth ?? 0;
    if (trackWidth === 0) return;

    let next = x.get() - (delta / 1000) * SPEED * speedFactor.current;
    // Wrap by exactly one track width so the loop is seamless.
    if (next <= -trackWidth) next += trackWidth;
    x.set(next);
  });

  return (
    <section
      aria-label="Featured products"
      className="marquee-viewport overflow-hidden border-y border-line bg-surface py-5"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <motion.div style={{ x }} className="gpu flex w-max">
        {/* First copy is measured; the second fills the gap behind it. */}
        <div ref={trackRef} className="flex shrink-0 items-center">
          <Track />
        </div>
        <Track hidden className="marquee-duplicate" />
      </motion.div>
    </section>
  );
}
