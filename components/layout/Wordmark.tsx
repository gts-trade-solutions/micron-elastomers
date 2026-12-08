import { company } from "@/content/company";

/**
 * Typographic wordmark with a miniature profile section as the glyph.
 *
 * Drawn rather than photographed: the existing logo bitmap was made for a
 * white page and carries its own background, which would sit badly on
 * charcoal.
 *
 * TODO(client): supply a vector logo (SVG or AI/EPS) if the mark should be
 * used instead of this wordmark.
 */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* Bulb-seal section, reduced to a glyph. */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d="M6 21v-7a6 6 0 0 1 12 0v7z" />
        <circle cx="12" cy="13" r="2.5" />
      </svg>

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
