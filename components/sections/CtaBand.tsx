import ProfileArt from "@/components/profiles/ProfileArt";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ctaBand } from "@/content/home";

export default function CtaBand() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden border-y border-line bg-surface py-section"
    >
      {/* Faint row of sections, as a backdrop. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 flex items-center gap-10 pr-10 opacity-[0.07]"
      >
        {(["bulb", "wedge", "u-channel", "cord"] as const).map((id) => (
          <ProfileArt
            key={id}
            id={id}
            immediate
            strokeWidth={1}
            className="h-40 w-40 shrink-0 text-ink"
          />
        ))}
      </div>

      <div className="shell relative">
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-8">
            <Reveal>
              <h2 id="cta-heading" className="text-display-2 text-ink">
                {ctaBand.heading}
              </h2>
            </Reveal>
            <Reveal index={1}>
              <p className="mt-6 max-w-2xl text-lead text-muted">
                {ctaBand.body}
              </p>
            </Reveal>
            <Reveal index={2}>
              <div className="mt-10">
                <ButtonLink href={ctaBand.cta.href}>
                  {ctaBand.cta.label}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
