import ProfileArt from "@/components/profiles/ProfileArt";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Todo from "@/components/ui/Todo";
import { capabilities } from "@/content/capabilities";
import { sections } from "@/content/home";

/**
 * Capabilities, each with a spec table. Figures the client has not supplied
 * render as TODO chips rather than being guessed at.
 */
export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="py-section"
    >
      <SectionHead
        id="capabilities-heading"
        number={sections.capabilities.number}
        kicker={sections.capabilities.kicker}
        title={sections.capabilities.title}
        lede="Four things we do, and the one that matters most to an engineer with a drawing in hand."
      />

      <div className="shell mt-16">
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {capabilities.map((capability, index) => (
            <Reveal
              key={capability.id}
              as="li"
              index={index % 2}
              className="bg-surface"
            >
              <article className="group flex h-full flex-col p-8 lg:p-10">
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-display text-2xl leading-tight font-semibold text-ink">
                    {capability.name}
                  </h3>
                  <ProfileArt
                    id={capability.profile}
                    strokeWidth={1.5}
                    className="h-16 w-16 shrink-0 text-dim transition-colors duration-slow group-hover:text-accent"
                  />
                </div>

                <p className="mt-5 flex-1 text-muted">
                  {capability.description}
                </p>

                <dl className="mt-8 divide-y divide-line border-t border-line">
                  {capability.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <dt className="label text-faint">{spec.label}</dt>
                      <dd className="text-right text-sm text-ink">
                        {spec.todo ? <Todo /> : spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
