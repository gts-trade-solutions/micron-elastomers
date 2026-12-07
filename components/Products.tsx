"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import Reveal from "@/components/Reveal";
import { productCategories, productsIntro, type ProductCategory } from "@/lib/content";
import { requestQuote } from "@/lib/quote";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * The card animates itself rather than inheriting variants from the grid.
 * Variant labels propagate through MotionContext, but ProductCard sits in its
 * own component, and relying on that indirection left the cards (and their
 * hover-only children) with no resolved state at all. Hover decoration is
 * plain CSS under motion-safe:, so it is skipped for reduced motion.
 */

function ProductCard({
  product,
  index,
}: {
  product: ProductCategory;
  index: number;
}) {
  return (
    <motion.article
      data-reveal=""
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.6, ease: EASE, delay: (index % 4) * 0.07 }}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow duration-300 hover:shadow-card-hover focus-within:shadow-card-hover"
    >
      {/* Photo sits on white with padding so mixed backgrounds look consistent */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-surface">
        <div className="absolute inset-0 p-5 motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.06]">
          <div className="relative h-full w-full">
            <Image
              src={product.image}
              alt={product.category}
              fill
              sizes="(max-width: 639px) 90vw, (max-width: 1279px) 45vw, 300px"
              className="object-contain"
              loading={index < 4 ? "eager" : "lazy"}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg leading-tight font-extrabold tracking-[-0.02em] text-balance">
            {product.category}
          </h3>
          <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent tabular-nums">
            {product.count}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="mt-3 h-[2px] w-12 origin-left scale-x-0 rounded-full bg-accent motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-x-100"
        />

        <ul className="mt-5 flex-1 space-y-2.5">
          {product.items.map((item) => (
            <li key={item.name} className="flex items-center gap-3">
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[7px] border border-line bg-surface">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-contain p-1"
                />
              </span>
              <span className="text-sm leading-snug text-muted">{item.name}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <ButtonLink
            href="#contact"
            variant="quiet"
            onClick={() => requestQuote(product.category)}
            aria-label={`Get a quote for ${product.category}`}
          >
            Get Quote
          </ButtonLink>
        </div>
      </div>
    </motion.article>
  );
}

export default function Products() {
  return (
    <section
      id="products"
      className="scroll-mt-24 border-t border-line bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow text-accent">Our Product Range</p>
            <h2 className="mt-4 text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.5rem]">
              Rubber products, profiles and gaskets.
            </h2>
            <p className="mt-6 leading-relaxed text-muted">{productsIntro}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {productCategories.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
