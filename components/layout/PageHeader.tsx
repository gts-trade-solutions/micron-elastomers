import Link from "next/link";
import ProfileArt from "@/components/profiles/ProfileArt";
import GridLines from "@/components/ui/GridLines";
import type { ProfileId } from "@/components/profiles/profiles";

export type Crumb = { name: string; path: string };

/**
 * Header for the inner routes: breadcrumb, large title, lede, and the
 * relevant cross-section as artwork.
 */
export default function PageHeader({
  eyebrow,
  title,
  lede,
  crumbs,
  profile,
  meta,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  crumbs: Crumb[];
  profile?: ProfileId;
  /** Monospace key/value pairs shown under the lede. */
  meta?: { label: string; value: string }[];
}) {
  return (
    <header className="relative overflow-hidden border-b border-line pt-32 pb-16 lg:pt-40 lg:pb-24">
      <GridLines className="opacity-50" />

      {profile ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-0 w-[min(60vw,30rem)] opacity-[0.12] lg:top-20 lg:opacity-100"
        >
          <ProfileArt
            id={profile}
            immediate
            strokeWidth={1.25}
            stagger={200}
            className="h-auto w-full text-accent lg:text-dim"
          />
        </div>
      ) : null}

      <div className="shell relative">
        {/* Breadcrumb. The trail is also emitted as BreadcrumbList JSON-LD. */}
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="label flex flex-wrap items-center gap-x-3 gap-y-2 text-faint">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-dim">
                      /
                    </span>
                  ) : null}
                  {last ? (
                    <span aria-current="page" className="text-muted">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="transition-colors duration-fast hover:text-accent"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="grid-12">
          <div className="col-span-12 lg:col-span-8">
            <p className="label mb-6 text-accent">{eyebrow}</p>
            <h1 className="text-display-2 text-ink">{title}</h1>
            {lede ? (
              <p className="mt-8 max-w-2xl text-lead text-muted">{lede}</p>
            ) : null}

            {meta?.length ? (
              <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8">
                {meta.map((entry) => (
                  <div key={entry.label}>
                    <dt className="label mb-2 text-faint">{entry.label}</dt>
                    <dd className="text-sm text-ink">{entry.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
