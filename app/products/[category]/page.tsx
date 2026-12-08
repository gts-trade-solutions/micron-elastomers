import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import CategoryGallery from "@/components/products/CategoryGallery";
import ProductTile from "@/components/products/ProductTile";
import ProfileArt from "@/components/profiles/ProfileArt";
import CtaBand from "@/components/sections/CtaBand";
import Reveal from "@/components/ui/Reveal";
import { JsonLd } from "@/lib/jsonLd";
import { breadcrumbSchema, categorySchema } from "@/lib/schema";
import { getCategory, productCategories } from "@/content/products";
import { industries } from "@/content/industries";

/**
 * One template for every category.
 *
 * `generateStaticParams` returns all nine slugs, so each page is prerendered
 * at build time and served as static HTML. `dynamicParams = false` makes any
 * other slug a 404 rather than an on-demand render of a category that does
 * not exist.
 */
export function generateStaticParams() {
  return productCategories.map((category) => ({ category: category.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) return {};

  const title = `${category.name} — Manufacturer`;

  return {
    title,
    description: `${category.intro} ${category.items.length} standard ${
      category.items.length === 1 ? "line" : "lines"
    }, plus custom sections to drawing.`,
    alternates: { canonical: `/products/${category.slug}` },
    openGraph: {
      title,
      description: category.intro,
      url: `/products/${category.slug}`,
      images: [{ url: category.image }],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: category.name, path: `/products/${category.slug}` },
  ];

  // Industries whose listed categories include this one.
  const related = industries.filter((industry) =>
    industry.categories.includes(category.slug),
  );

  const others = productCategories.filter(
    (other) => other.slug !== category.slug,
  );

  return (
    <>
      <JsonLd data={categorySchema(category)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHeader
        eyebrow="Product family"
        title={category.name}
        lede={category.intro}
        crumbs={crumbs}
        profile={category.profile}
        meta={[
          {
            label: "Standard lines",
            value: String(category.items.length),
          },
          { label: "Section drawing", value: category.summary },
        ]}
      />

      {/* Standard lines */}
      {/* The catalogue half of the page: the product grid and every
          photograph for the family, on paper. One wrapper rather than two,
          so there is no seam where the grid hands over to the gallery. */}
      <div data-theme="paper" className="border-y border-line">
        <section aria-labelledby="lines-heading" className="py-section">
          <div className="shell">
            <div className="rule mb-8" />
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 id="lines-heading" className="text-display-3 text-ink">
                Standard lines
              </h2>
              <p className="label text-faint">
                Tap a line to enquire with the section pre-filled
              </p>
            </div>

            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item, index) => (
                <Reveal
                  key={item.name}
                  as="li"
                  index={index % 3}
                  className="h-full"
                >
                  <ProductTile
                    item={item}
                    categoryName={category.name}
                    index={index}
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Every photograph published for this family */}
        <CategoryGallery
          photos={category.gallery}
          categoryName={category.name}
        />
      </div>

      {/* Where it is used */}
      {related.length ? (
        <section
          aria-labelledby="used-heading"
          className="border-y border-line bg-surface py-section"
        >
          <div className="shell">
            <h2 id="used-heading" className="label mb-10 text-faint">
              Where this family is used
            </h2>
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
              {related.map((industry, index) => (
                <Reveal
                  key={industry.id}
                  as="li"
                  index={index}
                  className="bg-surface p-8"
                >
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {industry.name}
                    </h3>
                    <ProfileArt
                      id={industry.profile}
                      strokeWidth={1.5}
                      className="h-14 w-14 shrink-0 text-dim"
                    />
                  </div>
                  <p className="mt-4 text-sm text-muted">{industry.supplied}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Other families */}
      <section aria-labelledby="others-heading" className="py-section">
        <div className="shell">
          <div className="rule mb-8" />
          <h2 id="others-heading" className="mb-10 text-display-3 text-ink">
            Other families
          </h2>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other, index) => (
              <Reveal
                key={other.slug}
                as="li"
                index={index % 4}
                className="bg-surface"
              >
                <Link
                  href={`/products/${other.slug}`}
                  className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors duration-base hover:bg-raised"
                >
                  <ProfileArt
                    id={other.profile}
                    strokeWidth={1.5}
                    className="h-16 w-16 text-dim transition-colors duration-slow group-hover:text-accent"
                  />
                  <span className="font-display text-base leading-snug font-semibold text-ink transition-colors duration-base group-hover:text-accent">
                    {other.name}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
