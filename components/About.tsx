"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";
import { about, company, factsheet } from "@/lib/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const tableContainer: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.1, staggerChildren: 0.06 } },
};

/** Rows arrive one after another, like a factsheet being filled in. */
const tableRow: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

/**
 * Counts up to the founding year when scrolled into view.
 *
 * The motion value starts at the real year, so the server and a JS-less
 * browser both render "1982". The count-down-then-up only happens on the
 * client, inside an effect.
 */
function FoundedCounter() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue<number>(company.established);
  const rounded = useTransform(count, (value) => Math.round(value).toString());

  useEffect(() => {
    if (!inView || reduceMotion) return;

    count.set(company.established - 90);
    const controls = animate(count, company.established, {
      duration: 1.5,
      ease: EASE,
    });
    return () => controls.stop();
  }, [inView, reduceMotion, count]);

  return (
    <span ref={ref}>
      {/* Screen readers get the plain year; the animated digits are decorative. */}
      <motion.span aria-hidden="true" className="tabular-nums">
        {rounded}
      </motion.span>
      <span className="sr-only">{company.established}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-page py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Narrative */}
          <div>
            <Reveal>
              <p className="eyebrow text-accent">{about.eyebrow}</p>
              <h2 className="mt-4 text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.5rem]">
                {about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-7 flex items-baseline gap-4 rounded-card border border-line bg-surface px-6 py-5 shadow-card">
                <span className="font-display text-4xl font-extrabold tracking-[-0.03em] text-accent sm:text-5xl">
                  <FoundedCounter />
                </span>
                <span className="text-sm leading-snug text-muted">
                  Year established
                  <br />
                  in Chennai, India
                </span>
              </div>
            </Reveal>

            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.12 + index * 0.06}>
                <p className="mt-6 leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          {/* Factsheet */}
          <div>
            <Reveal delay={0.06}>
              <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
                <div className="flex items-baseline justify-between border-b border-line px-6 py-5">
                  <h3 className="font-display text-base font-bold">Factsheet</h3>
                  <span className="text-sm text-muted">
                    {factsheet.length} entries
                  </span>
                </div>

                <motion.dl
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                  variants={tableContainer}
                  className="px-6"
                >
                  {factsheet.map((fact) => (
                    <motion.div
                      key={fact.label}
                      variants={tableRow}
                      data-reveal=""
                      className="grid gap-1 border-b border-line py-4 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-6"
                    >
                      <dt className="text-sm text-muted">{fact.label}</dt>
                      <dd className="text-sm font-medium break-words sm:text-right">
                        {fact.value}
                      </dd>
                    </motion.div>
                  ))}
                </motion.dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
