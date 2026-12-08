import Link from "next/link";
import ProfileArt from "@/components/profiles/ProfileArt";
import type { ProductCategory } from "@/content/products";

/**
 * A product category, illustrated by its cross-section rather than a photo.
 *
 * A server component with no client JavaScript. Hover decoration — the drawing
 * scaling up, the accent rule sweeping across — is plain CSS behind Tailwind's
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
        {/* Accent rule, sweeping in from the left on hover. */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-x-100"
        />

        <div className="flex h-full items-center justify-center p-10">
          <ProfileArt
            id={category.profile}
            strokeWidth={1.5}
            className="h-full w-auto text-muted transition-[transform,color] duration-slow ease-out-expo group-hover:text-accent motion-safe:group-hover:scale-110"
          />
        </div>

        <span className="label absolute bottom-4 left-5 text-faint tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="label absolute right-5 bottom-4 text-faint">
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
