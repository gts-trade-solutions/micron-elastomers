import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/company";
import { productCategories } from "@/content/products";

/**
 * Static sitemap: every route in the build. `lastModified` uses the build
 * time, which for a site whose content ships in the bundle is exactly when
 * the content last changed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/products`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    ...productCategories.map((category) => ({
      url: `${siteUrl}/products/${category.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
