import type { CSSProperties } from "react";
import GridLines from "@/components/ui/GridLines";
import { ButtonLink } from "@/components/ui/Button";
import { hero } from "@/content/home";
import { company } from "@/content/company";
import HeroProfile from "./HeroProfile";

/**
 * Hero.
 *
 * A server component. The entrance animation is CSS, which matters here more
 * than anywhere else on the site: the hero holds the largest text block on the
 * page, so if its first paint waited for an animation library to hydrate,
 * Largest Contentful Paint would wait with it — seconds, on a throttled mobile
 * connection. As CSS it starts as soon as styles resolve.
 *
 * The headline reveals a line at a time from behind its own mask: each line
 * lives in an overflow-hidden block and slides up into it. The text is real
 * text in document order — the mask is a wrapper, not a replacement — so it
 * stays selectable, searchable and correctly read by a screen reader.
 *
 * Delays are kept tight, and the masked lines animate transform only without
 * touching opacity, so the browser can count them as contentful from the
 * first frame.
 */

/** ms. Short on purpose; see the note above about LCP. */
const DELAY = {
  eyebrow: 0,
  line: 60,
  lineStep: 80,
  subhead: 150,
  actions: 280,
  caption: 420,
};

function delay(ms: number): CSSProperties | undefined {
  return ms > 0 ? ({ "--anim-delay": `${ms}ms` } as CSSProperties) : undefined;
}

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16 lg:pt-32"
    >
      <GridLines className="opacity-60" />

      {/* Cross-section. Sits behind the headline at low strength on small
          screens, and beside it from lg up. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-center opacity-[0.18] sm:w-[85%] lg:w-[48%] lg:opacity-100">
        <div className="w-[min(92vw,640px)] lg:w-[min(44vw,620px)]">
          <HeroProfile />
        </div>
      </div>

      <div className="shell relative">
        <div className="grid-12 items-center gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <p
              className="label anim-fade mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-faint"
              style={delay(DELAY.eyebrow)}
            >
              <span className="text-accent">EPDM &amp; Rubber Extrusion</span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span>
                {company.address.city}, {company.address.region}
              </span>
            </p>

            <h1 id="hero-heading" className="text-display-1 text-ink">
              {hero.headlineLines.map((line, index) => (
                <span key={line} className="line-mask">
                  <span
                    className="anim-unmask block"
                    style={delay(DELAY.line + index * DELAY.lineStep)}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="anim-rise mt-8 max-w-xl text-lead text-muted"
              style={delay(DELAY.subhead)}
            >
              {hero.subhead}
            </p>

            <div
              className="anim-rise mt-10 flex flex-wrap items-center gap-4"
              style={delay(DELAY.actions)}
            >
              <ButtonLink href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      {/* Drawing caption and scroll cue, at the foot of the hero. */}
      <div
        className="shell anim-fade relative mt-16 lg:mt-24"
        style={delay(DELAY.caption)}
      >
        <div className="flex items-end justify-between gap-6 border-t border-line pt-5">
          <p className="label text-faint">
            <span aria-hidden="true" className="mr-3 text-accent">
              §
            </span>
            {hero.drawingCaption}
          </p>
          <p
            aria-hidden="true"
            className="label hidden items-center gap-3 text-faint sm:flex"
          >
            Scroll
            <span className="scroll-cue block h-4 w-px bg-accent" />
          </p>
        </div>
      </div>
    </section>
  );
}
