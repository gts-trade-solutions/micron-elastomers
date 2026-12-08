"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ease } from "@/lib/motion";

/**
 * A number that counts up when it scrolls into view.
 *
 * The final figure is what renders on the server, so crawlers and visitors
 * without JavaScript read the real number rather than a zero.
 *
 * The count only runs for an element that was off-screen at mount and then
 * scrolled in. Anything already visible on first paint shows its final value
 * immediately — resetting it to zero after hydration would flash the real
 * number and then wind it back, which looks like a glitch.
 */
export default function CountUp({
  value,
  suffix = "",
  duration = 1.6,
  className,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion();

  const [display, setDisplay] = useState(value);
  const hasRun = useRef(false);
  const wasOffscreen = useRef(false);

  useEffect(() => {
    if (reduced || hasRun.current || value === 0) return;

    if (!inView) {
      // Arm the animation and wind the figure back while it is out of sight.
      wasOffscreen.current = true;
      setDisplay(0);
      return;
    }

    // Visible at mount, never off-screen: leave the final value alone.
    if (!wasOffscreen.current) return;

    hasRun.current = true;
    const controls = animate(0, value, {
      duration,
      ease: ease.outExpo,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, reduced, value, duration]);

  return (
    <span ref={ref} className={className}>
      <span className="tabular-nums">{display.toLocaleString("en-IN")}</span>
      {suffix}
    </span>
  );
}
