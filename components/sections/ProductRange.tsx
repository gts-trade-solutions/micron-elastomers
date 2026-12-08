import CategoryCard from "@/components/products/CategoryCard";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { productCategories, totalProductCount } from "@/content/products";
import { sections } from "@/content/home";

export default function ProductRange() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      // Paper: this block carries nine photographs on an otherwise dark page.
      // The border is what makes the change of ground read as deliberate
      // zoning rather than a rendering fault.
      data-theme="paper"
      className="border-y border-line py-section"
    >
      <SectionHead
        id="products-heading"
        number={sections.products.number}
        kicker={sections.products.kicker}
        title={sections.products.title}
        lede={`${productCategories.length} families, ${totalProductCount} standard lines — plus anything you send us a drawing for.`}
      >
        <ButtonLink href="/products" variant="secondary">
          All products
        </ButtonLink>
      </SectionHead>

      <div className="shell mt-16">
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
  );
}
