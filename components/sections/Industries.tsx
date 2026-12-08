"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import ProfileArt from "@/components/profiles/ProfileArt";
import type { ProfileId } from "@/components/profiles/profiles";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { useIsDesktop } from "@/lib/useMediaQuery";
import { industries } from "@/content/industries";
import { sections } from "@/content/home";

/**
 * Industries served: pinned horizontal scroll on desktop, vertical stack
 * everywhere else.
 *
 * The pin is a tall spacer section with a sticky viewport inside it; vertical
 * scroll through the spacer is mapped onto a horizontal translate of the
 * track. The travel distance is measured rather than assumed, so it stays
 * correct when the panel widths change with the viewport or the font loads.
 *
 * Accessibility: nothing inside the track is focusable. A pinned, translated
 * track cannot be scrolled by keyboard, and the browser cannot bring a
 * transformed off-screen element into view, so a link in there would be a
 * focus trap. The categories each industry covers are linked from the product
 * range below and from the footer instead.
 *
 * The pin is also switched off for anyone who prefers reduced motion — they
 * get the same vertical stack as a phone.
 */
export default function Industries() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const pinned = isDesktop && !reduced;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Measure how far the track overflows the viewport.
  useEffect(() => {
    if (!pinned) {
      setDistance(0);
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="industries" aria-labelledby="industries-heading">
      <SectionHead
        id="industries-heading"
        number={sections.industries.number}
        kicker={sections.industries.kicker}
        title={sections.industries.title}
        lede="Five sectors, each with its own sealing problem. These are the ones our sections are drawn for."
      />

      {/* Spacer: its height is what the pin consumes. */}
      <div
        ref={sectionRef}
        className={`mt-16 ${pinned ? "lg:h-[340vh]" : ""}`}
      >
        <div
          className={
            pinned
              ? "lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-hidden"
              : ""
          }
        >
          <motion.div
            ref={trackRef}
            style={pinned ? { x } : undefined}
            className={
              pinned
                ? "flex gap-6 px-gutter will-change-transform"
                : "grid gap-6 px-gutter sm:grid-cols-2"
            }
          >
            {industries.map((industry, index) => (
              <IndustryPanel
                key={industry.id}
                index={index}
                name={industry.name}
                supplied={industry.supplied}
                profile={industry.profile}
                pinned={pinned}
              />
            ))}
          </motion.div>
        </div>

        {/* Progress rail, desktop only — it describes the pin. */}
        {pinned ? (
          <div
            aria-hidden="true"
            className="sticky bottom-10 hidden lg:block"
          >
            <div className="shell">
              <div className="h-px w-full bg-line">
                <motion.div
                  style={{ width: progress }}
                  className="h-px bg-accent"
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function IndustryPanel({
  index,
  name,
  supplied,
  profile,
  pinned,
}: {
  index: number;
  name: string;
  supplied: string;
  profile: ProfileId;
  pinned: boolean;
}) {
  const body = (
    <article
      className={`group flex flex-col justify-between border border-line bg-surface p-8 transition-colors duration-base hover:border-line-strong lg:p-10 ${
        pinned
          ? // No h-full here. As a flex child it already stretches to the
            // tallest panel in the track, and giving it an explicit height
            // cancels that stretch — which left every panel sized to its own
            // text and the row ragged along the bottom.
            "w-[min(78vw,30rem)] shrink-0 lg:min-h-[32rem]"
          : // In the stacked grid the panel sits inside a Reveal wrapper, so
            // it does need to fill it.
            "h-full"
      }`}
    >
      <div className="flex items-start justify-between gap-6">
        <span className="label text-accent tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ProfileArt
          id={profile}
          strokeWidth={1.5}
          className="h-20 w-20 shrink-0 text-dim transition-colors duration-slow group-hover:text-accent"
        />
      </div>

      <div className="mt-16">
        <h3 className="text-display-3 text-ink">{name}</h3>
        <p className="mt-5 text-muted">{supplied}</p>
      </div>
    </article>
  );

  // Inside the pin, the reveal would fire while the panel is translated
  // off-screen, so the panels animate on entry only in the stacked layout.
  return pinned ? body : <Reveal index={index}>{body}</Reveal>;
}
