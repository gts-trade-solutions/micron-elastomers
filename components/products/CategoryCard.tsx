import Image from "next/image";
import Link from "next/link";
import ProfileArt from "@/components/profiles/ProfileArt";
import type { ProductCategory } from "@/content/products";

/**
 * A product category: the real extrusion, stamped with its cross-section.
 *
 * The photograph carries the card, because a buyer wants to see the goods —
 * the drawing alone reads as a concept rather than a product line. So the
 * photograph is shown whole: no scrim, no overlay text, nothing across it but
 * the cross-section stamp in the top corner, where every shot in the library
 * has clear sweep. The index and line count sit on their own band below it.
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
      {/* Artwork. Fixed aspect so the grid never reflows as the page settles.
          Nothing is drawn over the photograph itself: these are product shots
          whose subject runs to the bottom edge of the frame, and anything laid
          on top takes a bite out of the goods. */}
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-base">
        <Image
          src={category.image}
          alt={`${category.name} — extruded sections`}
          fill
          // Three up on desktop, two on tablet, one on a phone.
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-105"
        />

        {/* Accent rule, sweeping in from the left on hover. */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-accent transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-x-100"
        />

        {/* Drawing stamp: the section this family is built around. Kept in the
            top corner, where every photograph in the library has clear sweep
            rather than product. */}
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 flex size-14 items-center justify-center border border-line-strong bg-base/90 p-2.5"
        >
          <ProfileArt
            id={category.profile}
            immediate
            strokeWidth={2}
            className="h-full w-auto text-muted transition-colors duration-slow ease-out-expo group-hover:text-accent"
          />
        </span>
      </div>

      {/* Data strip. These two labels used to float over the photograph on a
          scrim, which meant a soft wash across the bottom of every product.
          On their own band they read against a flat `--color-base` in both
          themes — 5.07:1 on paper, 5.79:1 on charcoal — and the photograph
          above is left completely alone. */}
      <div className="flex items-center justify-between border-b border-line bg-base px-5 py-3">
        <span className="label text-faint tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="label text-faint">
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
