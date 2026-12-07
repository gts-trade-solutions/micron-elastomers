"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import Reveal from "@/components/Reveal";
import { whyUs } from "@/lib/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const listContainer: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.1, staggerChildren: 0.09 } },
};

const listItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/**
 * Tick that draws itself with pathLength.
 *
 * pathLength is not a transform, so MotionConfig's reduced-motion handling
 * does not cover it — the duration is zeroed by hand instead. `initial` is the
 * same either way, so the server and client render identical markup.
 */
function CheckIcon({ instant }: { instant: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="11" cy="11" r="11" className="fill-accent-soft" />
      <motion.path
        d="M6 11.3l3.4 3.2L16 7.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-accent"
        data-reveal=""
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={
          instant ? { duration: 0 } : { duration: 0.55, delay: 0.15, ease: EASE }
        }
      />
    </svg>
  );
}

export default function WhyUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-t border-line bg-page py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-accent">{whyUs.eyebrow}</p>
              <h2 className="mt-4 text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.5rem]">
                {whyUs.heading}
              </h2>
              <p className="mt-6 leading-relaxed text-muted">{whyUs.body}</p>
            </div>
          </Reveal>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            variants={listContainer}
            className="grid gap-4 sm:grid-cols-2"
          >
            {whyUs.points.map((point) => (
              <motion.li
                key={point}
                variants={listItem}
                data-reveal=""
                className="flex items-start gap-3.5 rounded-card border border-line bg-surface px-5 py-5 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                <CheckIcon instant={reduceMotion === true} />
                <span className="text-sm leading-snug font-medium sm:text-base">
                  {point}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
