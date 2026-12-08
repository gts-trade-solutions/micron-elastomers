import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

/**
 * Every photograph the manufacturer publishes for one family.
 *
 * A server component with no client JavaScript and no lightbox — a buyer
 * scanning sections wants density, not a modal. Tiles are square and
 * `object-contain` on a panel, because the source photography has mixed
 * backgrounds (white sweep, shop floor, steel bench) and cropping them to
 * fill would cut the section geometry out of half of them.
 *
 * Everything here is lazy: the grid sits well below the fold on every
 * breakpoint, and a long family runs to twenty-odd images.
 */
export default function CategoryGallery({
  photos,
  categoryName,
}: {
  photos: string[];
  categoryName: string;
}) {
  if (photos.length === 0) return null;

  return (
    <section aria-labelledby="gallery-heading" className="py-section">
      <div className="shell">
        <div className="rule mb-8" />
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="gallery-heading" className="text-display-3 text-ink">
            The family in full
          </h2>
          <p className="label text-faint">
            {photos.length} {photos.length === 1 ? "photograph" : "photographs"}{" "}
            — {categoryName}
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {photos.map((src, index) => (
            <Reveal key={src} as="li" index={index % 5}>
              <div className="group relative aspect-square overflow-hidden border border-line bg-raised">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-accent transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-x-100"
                />
                <Image
                  src={src}
                  alt={`${categoryName} — extruded section ${index + 1}`}
                  fill
                  sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
                  className="object-contain p-4 transition-transform duration-slow ease-out-expo motion-safe:group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
