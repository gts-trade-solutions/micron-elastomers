/**
 * Company facts.
 *
 * Every value here is either supplied by the client or explicitly flagged as a
 * placeholder. Nothing is inferred, and nothing is invented: no certifications,
 * client names, export markets, turnover figures, headcount or founding year
 * appear anywhere on this site until the client supplies them.
 *
 * Placeholders carry `todo: true` so the UI can render a visible TODO chip
 * beside them. Search the repo for `todo: true` to find every one.
 */

export type Placeholder<T> = T & {
  /** True while this value is a placeholder awaiting the client. */
  todo?: boolean;
};

export const company = {
  /** Registered name. */
  name: "Micron Elastomers Pvt. Ltd.",
  shortName: "Micron Elastomers",
  /** Used as the <h1> suffix and in metadata. */
  descriptor: "Manufacturer and supplier of rubber products and profiles",

  address: {
    line1: "SP 108, SIDCO Industrial Estate",
    line2: "Ambattur",
    city: "Chennai",
    postalCode: "600058",
    region: "Tamil Nadu",
    country: "India",
    countryCode: "IN",
  },

  contactPerson: {
    name: "S. Senthil Dilip",
    role: "Director",
  },

  /** TODO(client): supply the public switchboard number. */
  phone: {
    display: "+91 00000 00000",
    href: "tel:+910000000000",
    todo: true,
  } satisfies Placeholder<{ display: string; href: string }>,

  /** TODO(client): supply the enquiries mailbox. */
  email: {
    display: "enquiries@example.com",
    href: "mailto:enquiries@example.com",
    todo: true,
  } satisfies Placeholder<{ display: string; href: string }>,

  /** TODO(client): supply the WhatsApp business number (digits only, with country code). */
  whatsapp: {
    display: "+91 00000 00000",
    /** wa.me requires digits only — no +, spaces or dashes. */
    number: "910000000000",
    todo: true,
  } satisfies Placeholder<{ display: string; number: string }>,

  /** Footer only, per the brief. */
  legal: {
    gst: "33AABCM4779L1Z3",
    cin: "U25199TN1982PTC009326",
  },
} as const;

/** One-line postal address. */
export const addressLine = [
  company.address.line1,
  company.address.line2,
  `${company.address.city} ${company.address.postalCode}`,
  company.address.region,
  company.address.country,
].join(", ");

/** Multi-line postal address, for <address> blocks. */
export const addressLines = [
  company.address.line1,
  company.address.line2,
  `${company.address.city} ${company.address.postalCode}`,
  `${company.address.region}, ${company.address.country}`,
];

/**
 * Canonical origin. Used for metadataBase, sitemap, robots and JSON-LD.
 * TODO(client): set NEXT_PUBLIC_SITE_URL to the production domain on Vercel.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://micronelastomers.com";
