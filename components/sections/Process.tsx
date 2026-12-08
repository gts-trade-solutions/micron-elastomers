"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import SectionHead from "@/components/ui/SectionHead";
import { processSteps } from "@/content/process";
import { sections } from "@/content/home";

/**
 * Process rail: a vertical line that fills with scroll progress, with each
 * step lighting up as the fill reaches it.
 *
 * One scroll subscription drives the whole section. An earlier version gave
 * each step its own viewport observer; deriving every step's state from the
 * same progress value the rail already uses costs one hook instead of seven,
 * and it keeps the steps exactly in step with the fill rather than merely
 * near it.
 *
 * The fill is a `scaleY` on a full-height element with a top origin, not an
 * animated `height` — scaling is a compositor operation, where height would
 * force layout on every frame. React state changes only when the integer
 * count of reached steps changes, not on every frame.
 */
export default function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    // Start filling as the list enters the lower half of the screen, finish
    // as its end clears the upper third.
    offset: ["start 75%", "end 35%"],
  });

  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const count = Math.min(
      processSteps.length,
      Math.floor(progress * processSteps.length) + 1,
    );
    // Steps stay lit once reached, and state only changes on a crossing.
    setReached((current) => (count > current ? count : current));
  });

  return (
    <section id="process" aria-labelledby="process-heading" className="py-section">
      <SectionHead
        id="process-heading"
        number={sections.process.number}
        kicker={sections.process.kicker}
        title={sections.process.title}
        lede="Six steps from the drawing you send to the coil that arrives. No step is skipped, and nothing ships before it matches the approved section."
      />

      <div className="shell mt-16">
        <div className="relative lg:pl-[8%]">
          {/* The rail. Decorative: the ordered list already carries sequence. */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-line sm:left-[15px]"
          >
            <motion.div
              style={{ scaleY: fill }}
              className="h-full w-px origin-top bg-accent"
            />
          </div>

          <ol ref={listRef} className="relative space-y-px">
            {processSteps.map((step, index) => (
              <Step
                key={step.id}
                index={index}
                name={step.name}
                description={step.description}
                active={index < reached}
                last={index === processSteps.length - 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Step({
  index,
  name,
  description,
  active,
  last,
}: {
  index: number;
  name: string;
  description: string;
  active: boolean;
  last: boolean;
}) {
  return (
    <li className="relative flex gap-6 sm:gap-10">
      {/* Node */}
      <span
        aria-hidden="true"
        className={`relative z-10 mt-1 flex size-6 shrink-0 items-center justify-center border transition-colors duration-slow ease-out-expo sm:size-8 ${
          active
            ? "border-accent bg-accent text-accent-ink"
            : "border-line bg-base text-faint"
        }`}
      >
        <span className="label tabular-nums">{index + 1}</span>
      </span>

      <div className={last ? "flex-1" : "flex-1 pb-12"}>
        <h3
          className={`font-display text-xl leading-tight font-semibold transition-colors duration-slow sm:text-2xl ${
            active ? "text-ink" : "text-faint"
          }`}
        >
          {name}
        </h3>
        <p
          className={`mt-3 max-w-prose transition-colors duration-slow ${
            active ? "text-muted" : "text-faint"
          }`}
        >
          {description}
        </p>
      </div>
    </li>
  );
}
