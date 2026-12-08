import Image from "next/image";
import { company } from "@/content/company";

/**
 * The company's own mark, beside the name set in type.
 *
 * `public/images/logo.png` is the real logo from the live site. It is a
 * 120 × 120 PNG with a genuinely transparent background — two thirds of its
 * pixels are fully transparent — so it sits on charcoal without a plate
 * behind it. It is rendered at 24px, well inside its native resolution, and
 * `next/image` serves it as WebP.
 *
 * TODO(client): supply a vector logo (SVG or AI/EPS). The bitmap is sharp at
 * this size and nowhere near it on a large screen or in print, and a vector
 * would also let the mark take the site's own colours. Note that the brand
 * blue and the orange accent are not natural companions — see docs/TODO.md.
 */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src="/images/logo.png"
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        className="h-6 w-6 shrink-0"
        priority
      />

      <span className="flex flex-col leading-none">
        <span className="font-display text-base leading-none font-bold tracking-tight text-ink">
          MICRON
        </span>
        <span className="label mt-1 text-faint">Elastomers</span>
      </span>

      <span className="sr-only">{company.name} — home</span>
    </span>
  );
}
