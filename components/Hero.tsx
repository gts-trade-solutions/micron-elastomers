"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { ButtonLink } from "@/components/Button";
import { company, hero, heroSlides } from "@/lib/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** How long each hero slide is held, in milliseconds. */
const SLIDE_MS = 4200;

const headlineContainer: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.15, staggerChildren: 0.05 } },
};

/**
 * Each word sits in an overflow-hidden sleeve and slides up from behind it.
 * Only `y` animates, so Motion makes it instant under reduced motion and the
 * words simply appear in place.
 */
const headlineWord: Variants = {
  hidden: { y: "115%" },
  visible: { y: "0%", transition: { duration: 0.75, ease: EASE } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  /** 0 to 1 through the current slide; also drives the progress bar. */
  const progress = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (paused || reduceMotion) return;

    const next = progress.get() + delta / SLIDE_MS;
    if (next >= 1) {
      progress.set(0);
      setIndex((current) => (current + 1) % heroSlides.length);
    } else {
      progress.set(next);
    }
  });

  function goTo(nextIndex: number) {
    progress.set(0);
    setIndex(nextIndex);
  }

  const words = hero.headline.split(" ");
  const activeSlide = heroSlides[index];

  return (
    <section id="home" className="relative scroll-mt-24 bg-page">
      <div className="mx-auto max-w-[1280px] px-5 pt-28 pb-16 sm:px-8 md:pt-36 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* ── Copy column ── */}
          <div>
            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              data-reveal=""
              transition={{ duration: 0.6, ease: EASE }}
              className="eyebrow inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-2 text-accent"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Est. {company.established} &middot; {company.location}
            </motion.p>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={headlineContainer}
              className="mt-6 font-display text-[2.25rem] leading-[1.03] font-extrabold tracking-[-0.03em] text-balance sm:text-[3rem] lg:text-[3.5rem]"
            >
              {words.map((word, wordIndex) => (
                <span
                  key={`${word}-${wordIndex}`}
                  className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom"
                >
                  <motion.span
                    variants={headlineWord}
                    data-reveal=""
                    className="inline-block will-change-transform"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              data-reveal=""
              transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-muted"
            >
              {hero.subtext}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              data-reveal=""
              transition={{ duration: 0.6, delay: 0.85, ease: EASE }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <ButtonLink href={hero.primaryCta.href} variant="solid">
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </ButtonLink>
            </motion.div>
          </div>

          {/* ── Slider column ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            data-reveal=""
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            <div
              role="group"
              aria-label="Featured products"
              onPointerEnter={() => setPaused(true)}
              onPointerLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              {/* Image stage — every slide stays mounted so none pops in late */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card border border-line bg-surface shadow-card">
                {heroSlides.map((slide, slideIndex) => (
                  <motion.div
                    key={slide.image}
                    initial={false}
                    animate={{
                      opacity: slideIndex === index ? 1 : 0,
                      scale: slideIndex === index ? 1 : 1.05,
                    }}
                    transition={{ duration: 0.7, ease: EASE }}
                    aria-hidden={slideIndex !== index}
                    className="absolute inset-0 p-6 sm:p-10"
                  >
                    <div className="relative h-full w-full">
                      <Image
                        src={slide.image}
                        alt={slide.name}
                        fill
                        sizes="(max-width: 1023px) 92vw, 560px"
                        className="object-contain"
                        priority={slideIndex === 0}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Caption */}
              <div className="mt-5 flex min-h-[2.5rem] items-start justify-between gap-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeSlide.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="font-display text-base font-bold tracking-[-0.01em] text-balance"
                  >
                    {activeSlide.name}
                  </motion.p>
                </AnimatePresence>
                <span className="shrink-0 pt-0.5 text-sm text-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(heroSlides.length).padStart(2, "0")}
                </span>
              </div>

              {/* Progress indicator — one bar per slide, active bar fills */}
              <div className="mt-3 flex gap-2">
                {heroSlides.map((slide, slideIndex) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => goTo(slideIndex)}
                    aria-label={`Show ${slide.name}`}
                    aria-current={slideIndex === index}
                    className="group relative h-2 flex-1 overflow-hidden rounded-full bg-line"
                  >
                    {slideIndex === index ? (
                      <motion.span
                        style={{ scaleX: progress }}
                        className="absolute inset-0 origin-left rounded-full bg-accent"
                      />
                    ) : (
                      <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
