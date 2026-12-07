"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/Button";
import Reveal from "@/components/Reveal";
import { galleryImages } from "@/lib/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Tiles shown before the viewer asks for the rest. */
const INITIAL_COUNT = 24;

function Tile({
  src,
  name,
  index,
}: {
  src: string;
  name: string;
  index: number;
}) {
  return (
    <motion.li
      data-reveal=""
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{
        duration: 0.5,
        ease: EASE,
        // Stagger across each row rather than the whole grid, so tiles
        // revealed later never wait behind a long queue.
        delay: (index % 6) * 0.04,
      }}
      className="group relative aspect-square overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      <Image
        src={src}
        alt={name}
        fill
        sizes="(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 200px"
        loading="lazy"
        className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.07]"
      />
      {/* Caption rises in on hover; the alt text carries the name regardless. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 px-3 py-2 text-[11px] leading-snug font-medium text-white transition-transform duration-300 group-hover:translate-y-0"
      >
        {name}
      </span>
    </motion.li>
  );
}

export default function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? galleryImages : galleryImages.slice(0, INITIAL_COUNT);
  const remaining = galleryImages.length - INITIAL_COUNT;

  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-t border-line bg-page py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow text-accent">Gallery</p>
              <h2 className="mt-4 text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.5rem]">
                Every product, photographed.
              </h2>
            </div>
            <p className="text-sm text-muted tabular-nums">
              {galleryImages.length} photographs
            </p>
          </div>
        </Reveal>

        {/* Each tile animates itself. A parent-orchestrated stagger would
            leave tiles revealed after the first pass stuck at opacity 0,
            because whileInView with once:true never fires again. */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {visible.map((image, index) => (
            <Tile
              key={image.src}
              src={image.src}
              name={image.name}
              index={index}
            />
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {!expanded && remaining > 0 ? (
            <motion.div
              key="more"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-10 flex justify-center"
            >
              <Button
                type="button"
                variant="outline"
                arrow={false}
                onClick={() => setExpanded(true)}
              >
                Show all {galleryImages.length} photographs
              </Button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
