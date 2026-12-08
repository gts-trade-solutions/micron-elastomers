import type { Metadata } from "next";
import CategoryCard from "@/components/products/CategoryCard";
import CtaBand from "@/components/sections/CtaBand";
import PageHeader from "@/components/layout/PageHeader";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import { JsonLd } from "@/lib/jsonLd";
import { breadcrumbSchema, catalogueSchema } from "@/lib/schema";
import {
  allProductNames,
  productCategories,
  totalProductCount,
} from "@/content/products";

export const metadata: Metadata = {
  title: "Products — EPDM & Rubber Extrusion Profiles",
  description:
    "The full range: rubber and EPDM extrusion profiles, automotive and railway sections, architectural gaskets, beadings, strips and door rubber. Standard lines and custom sections to drawing.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products — EPDM & Rubber Extrusion Profiles",
    description:
      "Rubber and EPDM extrusion profiles for automotive, railway, facade, solar and container applications.",
    url: "/products",
  },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={catalogueSchema(productCategories)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHeader
        eyebrow="Product range"
        title="Every section we extrude."
        lede="Nine families of profile, drawn here as cross-sections. Open a family for the standard lines it covers — or send a drawing and we will quote the section you actually need."
        crumbs={crumbs}
        profile="e-profile"
        meta={[
          { label: "Families", value: String(productCategories.length) },
          { label: "Standard lines", value: String(totalProductCount) },
          { label: "Custom sections", value: "To drawing or sample" },
        ]}
      />

      <section
        aria-labelledby="families-heading"
        data-theme="paper"
        className="border-y border-line py-section"
      >
        <div className="shell">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 id="families-heading" className="text-display-3 text-ink">
              Profile families
            </h2>
            <p className="label text-faint">
              Stamped with the section each family is built around
            </p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((category, index) => (
              <Reveal
                key={category.slug}
                as="li"
                index={index % 3}
                className="h-full"
              >
                <CategoryCard category={category} index={index} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Marquee items={allProductNames} seconds={64} />

      <CtaBand />
    </>
  );
}
