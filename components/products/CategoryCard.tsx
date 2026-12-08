import Image from "next/image";
import Link from "next/link";
import ProfileArt from "@/components/profiles/ProfileArt";
import type { ProductCategory } from "@/content/products";

/**
 * A product category: the real extrusion, stamped with its cross-section.
 *
 * The photograph carries the card, because a buyer wants to see the goods —
 * the drawing alone reads as a concept rather than a product line. The
 * cross-section stays as a corner stamp, in its own solid box so it keeps
 * contrast over a light photograph as well as a dark one.
 *
 * A server component with no client JavaScript. Hover decoration — the photo
 * scaling, the accent rule sweeping across — is plain CSS behind Tailwind's
 * `motion-safe:` variant, so it is skipped for reduced motion without a
 * JavaScript branch. `data-cursor-label` opts the card into the page's single
 * cursor-following label.
 */
export default function CategoryCard({
  category,
  index,
}: {
  category: ProductCategory;
  index: number;
}) {
  return (
    <Link
      href={`/products/${category.slug}`}
      data-cursor-label="View"
      className="group flex h-full flex-col border border-line bg-surface transition-colors duration-base ease-out-quart hover:border-line-strong"
    >
      {/* Artwork. Fixed aspect so the grid never reflows as the page settles. */}
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-base">
        <Image
          src={category.image}
          alt={`${category.name} — extruded sections`}
          fill
          // Three up on desktop, two on tablet, one on a phone.
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-105"
        />

        {/* Scrim. The corner labels sit over photographs with white sweeps
            and shop-floor greys alike, so they need their own ground.

            The first 40% of the band is held fully opaque rather than fading
            from the very bottom edge. The labels live inside that solid part,
            so their contrast is against `--color-base` alone and does not
            depend on what the photograph happens to show behind them — which
            matters most on the paper theme, where a dark profile shot behind a
            partly-transparent light scrim would otherwise drag the small label
            text to about 4.3:1, under the 4.5:1 floor. */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-base from-40% to-transparent"
        />

        {/* Accent rule, sweeping in from the left on hover. */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-accent transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-x-100"
        />

        {/* Drawing stamp: the section this family is built around. */}
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 flex size-14 items-center justify-center border border-line-strong bg-base/90 p-2.5 backdrop-blur-sm"
        >
          <ProfileArt
            id={category.profile}
            immediate
            strokeWidth={2}
            className="h-full w-auto text-muted transition-colors duration-slow ease-out-expo group-hover:text-accent"
          />
        </span>

        <span className="label absolute bottom-4 left-5 z-10 text-faint tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="label absolute right-5 bottom-4 z-10 text-faint">
          {category.items.length}{" "}
          {category.items.length === 1 ? "line" : "lines"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-xl leading-tight font-semibold text-ink transition-colors duration-base group-hover:text-accent">
          {category.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {category.summary}
        </p>
      </div>
    </Link>
  );
}
