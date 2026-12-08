import type { CSSProperties } from "react";

/**
 * Infinite marquee strip.
 *
 * Pure CSS: the track holds the list twice and translates by -50%, so the loop
 * is seamless with no JS and identical server and client markup. The duplicate
 * is aria-hidden so the names are announced once.
 *
 * Each item is a single element — the diamond separator is a `::before`, not a
 * nested span. With the full product list rendered twice that halves the node
 * count of what is otherwise the largest block of DOM on the page, and style
 * recalculation over the whole document is measurably cheaper for it.
 *
 * Under prefers-reduced-motion the animation stops, the duplicate is hidden
 * and the viewport becomes horizontally scrollable, so the content is still
 * reachable by hand. See globals.css.
 */
export default function Marquee({
  items,
  /** Seconds for one full pass. Longer reads calmer. */
  seconds = 48,
  className = "",
}: {
  items: string[];
  seconds?: number;
  className?: string;
}) {
  const strip = (duplicate: boolean) => (
    <ul
      className={`flex shrink-0 items-center ${duplicate ? "marquee-duplicate" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {items.map((item) => (
        <li key={item} className="marquee-item label text-faint">
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee-viewport relative overflow-hidden border-y border-line bg-surface ${className}`}
    >
      <div
        className="marquee-track gpu"
        style={{ "--marquee-duration": `${seconds}s` } as CSSProperties}
      >
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  );
}
