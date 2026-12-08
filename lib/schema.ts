import { addressLine, company, siteUrl } from "@/content/company";
import { seo } from "@/content/site";
import type { ProductCategory } from "@/content/products";

/**
 * JSON-LD builders.
 *
 * Placeholder contact details are omitted rather than published: emitting a
 * TODO phone number into structured data would feed a fake number to search
 * engines and AI answers. Each builder drops any field whose source value is
 * still flagged `todo`.
 */

const ORGANISATION_ID = `${siteUrl}/#organization`;

type Json = Record<string, unknown>;

/** Strip undefined so the serialised output stays clean. */
function compact(object: Json): Json {
  return Object.fromEntries(
    Object.entries(object).filter(([, value]) => value !== undefined),
  );
}

export function organizationSchema(): Json {
  return compact({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANISATION_ID,
    name: company.name,
    alternateName: company.shortName,
    url: siteUrl,
    description: seo.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: company.address.city,
      postalCode: company.address.postalCode,
      addressRegion: company.address.region,
      addressCountry: company.address.countryCode,
    },
    // Omitted while they are placeholders — see the note at the top.
    telephone: company.phone.todo ? undefined : company.phone.display,
    email: company.email.todo ? undefined : company.email.display,
    employee: {
      "@type": "Person",
      name: company.contactPerson.name,
      jobTitle: company.contactPerson.role,
    },
    taxID: company.legal.gst,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CIN",
      value: company.legal.cin,
    },
  });
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: seo.siteName,
    publisher: { "@id": ORGANISATION_ID },
    inLanguage: "en",
  };
}

/** One Product per catalogue item in a category. */
export function categorySchema(category: ProductCategory): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: category.name,
    description: category.intro,
    url: `${siteUrl}/products/${category.slug}`,
    numberOfItems: category.items.length,
    itemListElement: category.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: item.name,
        description: category.summary,
        image: `${siteUrl}${item.image}`,
        category: category.name,
        brand: { "@id": ORGANISATION_ID },
        manufacturer: { "@id": ORGANISATION_ID },
      },
    })),
  };
}

/** Catalogue index: the categories themselves. */
export function catalogueSchema(categories: ProductCategory[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Product range",
    url: `${siteUrl}/products`,
    numberOfItems: categories.length,
    itemListElement: categories.map((category, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: category.name,
      url: `${siteUrl}/products/${category.slug}`,
    })),
  };
}

export function breadcrumbSchema(
  trail: { name: string; path: string }[],
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path}`,
    })),
  };
}

/** Contact page, with the postal address as the one verified channel. */
export function contactSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${siteUrl}/contact`,
    name: `Contact ${company.name}`,
    mainEntity: { "@id": ORGANISATION_ID },
    description: `Enquiries to ${company.name}, ${addressLine}.`,
  };
}
