import Image from "next/image";
import Link from "next/link";
import type { ProductItem } from "@/content/products";

/**
 * One standard line within a category.
 *
 * There is no product detail route in this build, so the tile links to the
 * enquiry form with the category pre-selected. Its cursor label says
 * "Enquire", because that is what the tile does — labelling it "View" would
 * promise a page that does not exist.
 *
 * Product photographs come from the manufacturer's own catalogue and have
 * mixed backgrounds, so each sits `object-contain` on a padded panel to keep
 * the grid visually even. See docs/IMAGES.md.
 */
export default function ProductTile({
  item,
  categoryName,
  index,
}: {
  item: ProductItem;
  categoryName: string;
  index: number;
}) {
  const href = `/contact?category=${encodeURIComponent(categoryName)}&product=${encodeURIComponent(item.name)}`;

  return (
    <Link
      href={href}
      data-cursor-label="Enquire"
      className="group flex h-full flex-col border border-line bg-surface transition-colors duration-base ease-out-quart hover:border-line-strong"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-raised">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-accent transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-x-100"
        />

        <Image
          src={item.image}
          alt={`${item.name} — ${categoryName}`}
          fill
          // Three up on desktop, two on tablet, one on a phone.
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-contain p-6 transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-105"
          loading={index < 3 ? "eager" : "lazy"}
        />
      </div>

      <div className="flex flex-1 items-start justify-between gap-4 p-6">
        <h3 className="font-display text-base leading-snug font-semibold text-ink transition-colors duration-base group-hover:text-accent">
          {item.name}
        </h3>
        <span className="label shrink-0 text-faint tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </Link>
  );
}
