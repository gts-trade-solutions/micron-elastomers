import CountUp from "@/components/ui/CountUp";
import ProfileArt from "@/components/profiles/ProfileArt";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Todo from "@/components/ui/Todo";
import { about, sections } from "@/content/home";
import { addressLines, company } from "@/content/company";

/**
 * About, plus the stats row.
 *
 * Every figure in the stats row is a placeholder. No turnover, headcount,
 * capacity or founding year is stated anywhere on this site, because none was
 * supplied — and a manufacturing claim invented for a layout is the one kind
 * of filler a procurement manager will check. The CountUp component is wired
 * and ready; drop real numbers into content/home.ts and clear `todo`.
 */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-section">
      <SectionHead
        id="about-heading"
        number={sections.about.number}
        kicker={sections.about.kicker}
        title={sections.about.title}
      />

      <div className="shell mt-16">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} index={index}>
                <p className="mb-6 text-lead text-muted last:mb-0">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal index={2}>
              <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <dt className="label mb-3 text-faint">Works</dt>
                  <dd className="text-sm leading-relaxed text-ink">
                    {addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="label mb-3 text-faint">Contact</dt>
                  <dd className="text-sm text-ink">
                    {company.contactPerson.name}
                    <span className="mt-1 block text-muted">
                      {company.contactPerson.role}
                    </span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Drawing, as the visual counterweight to the copy. */}
          <Reveal
            index={1}
            className="col-span-12 flex items-center justify-center lg:col-span-5 lg:col-start-8"
          >
            <ProfileArt
              id="u-channel"
              strokeWidth={1.25}
              className="h-auto w-full max-w-sm text-dim"
              title="Cross-section of a glass run channel profile"
            />
          </Reveal>
        </div>

        {/* Stats */}
        <ul className="mt-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {about.stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              as="li"
              index={index}
              className="bg-surface p-7"
            >
              <p className="font-display text-4xl leading-none font-bold text-ink lg:text-5xl">
                {stat.todo ? (
                  <Todo title={`Awaiting: ${stat.label}`} />
                ) : (
                  <CountUp value={stat.value} suffix={stat.suffix} />
                )}
              </p>
              <p className="label mt-5 text-faint">{stat.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
