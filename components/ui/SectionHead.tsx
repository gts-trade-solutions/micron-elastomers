import type { ReactNode } from "react";
import Reveal from "./Reveal";

/**
 * Section header: large technical number, mono kicker, display heading.
 * The number is decorative sizing of real text, so it stays in the document
 * order and in the accessibility tree.
 */
export default function SectionHead({
  number,
  kicker,
  title,
  lede,
  id,
  children,
}: {
  number: string;
  kicker: string;
  title: string;
  lede?: string;
  id?: string;
  /** Right-hand slot, e.g. a link to the full listing. */
  children?: ReactNode;
}) {
  return (
    <header className="shell">
      <div className="rule mb-8" />
      {/* items-start, not items-end: the number is a margin index and belongs
          level with the kicker. Aligning the row to its end dropped it to the
          bottom of the tallest column, which parks it beside the lede. */}
      <div className="grid-12 items-start gap-y-6">
        <Reveal className="col-span-12 flex items-baseline gap-4 md:col-span-2">
          <span className="font-display text-5xl leading-none font-bold text-dim tabular-nums">
            {number}
          </span>
          <span className="label text-faint md:hidden">{kicker}</span>
        </Reveal>

        <div className="col-span-12 md:col-span-7">
          <Reveal index={1}>
            <p className="label mb-4 hidden text-faint md:block">{kicker}</p>
            <h2 id={id} className="text-display-2 text-ink">
              {title}
            </h2>
          </Reveal>
          {lede ? (
            <Reveal index={2}>
              <p className="mt-6 max-w-prose text-lead text-muted">{lede}</p>
            </Reveal>
          ) : null}
        </div>

        {children ? (
          <Reveal
            index={2}
            className="col-span-12 self-end md:col-span-3 md:text-right"
          >
            {children}
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
