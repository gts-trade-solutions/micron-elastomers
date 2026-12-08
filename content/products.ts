import type { ProfileId } from "@/components/profiles/profiles";

/**
 * Product catalogue.
 *
 * Categories and item names are exactly the ones the client supplied. Each
 * category carries:
 *  - `profile`: which cross-section drawing illustrates it
 *  - `image`:   a real photograph of the product family
 *  - `summary`: a descriptive line about what the section is for
 *
 * The summaries describe the function of the profile family. They make no
 * claim about volumes, approvals, customers or markets.
 *
 * Photographs are the company's own product photography, already in
 * public/images. See docs/IMAGES.md for which shots are still needed.
 */

export type ProductItem = {
  name: string;
  /** Real photograph. */
  image: string;
};

export type ProductCategory = {
  /** URL segment for /products/[category]. */
  slug: string;
  name: string;
  /** Cross-section drawing used as the card and page artwork. */
  profile: ProfileId;
  /** Category lead photograph. */
  image: string;
  /** One descriptive line — what this family of sections does. */
  summary: string;
  /** Longer intro for the category page. */
  intro: string;
  items: ProductItem[];
};

export const productCategories: ProductCategory[] = [
  {
    slug: "rubber-products",
    name: "Rubber Products",
    profile: "e-profile",
    image: "/images/cat-rubber-products.jpg",
    summary:
      "General-purpose extruded sections, beadings, cords and mouldings.",
    intro:
      "Extruded rubber sections for glazing, sealing and vibration duties, supplied in continuous lengths or cut to size.",
    items: [
      {
        name: "Extrusion Profiles",
        image: "/images/products/rubber-extrusions.jpg",
      },
      {
        name: "Glazing Rubber Beading",
        image: "/images/products/glazing-rubber.jpeg",
      },
      {
        name: "Decoupling Rubber for Railways",
        image: "/images/products/decoupling-rubber.jpg",
      },
      { name: "EPDM Rubber Cord", image: "/images/products/rubber-cords.jpg" },
      {
        name: "Rubber Corner Moulding",
        image: "/images/products/rubber-corner-moulding.jpg",
      },
    ],
  },
  {
    slug: "epdm-rubber-products",
    name: "EPDM Rubber Products",
    profile: "bulb",
    image: "/images/cat-epdm-rubber-products.jpg",
    summary:
      "EPDM sections for fenestration and solar, including microwave-cured profiles.",
    intro:
      "EPDM compounds for weather-exposed sealing: aluminium and uPVC fenestration, solar module framing, tubes and splines.",
    items: [
      {
        name: "EPDM Rubber for Aluminium Windows",
        image: "/images/products/epdm-rubber-for-aluminium-windows.jpg",
      },
      {
        name: "EPDM Rubber for Solar Panels",
        image: "/images/products/epdm-rubber-for-solar-panel.jpg",
      },
      { name: "EPDM Tube", image: "/images/products/epdm-rubber-tube.jpg" },
      {
        name: "Microwave-Cured EPDM for uPVC Windows",
        image:
          "/images/products/microwave-cured-epdm-rubbers-for-upvc-windows.jpg",
      },
      {
        name: "EPDM Spline Rubber",
        image: "/images/products/epdm-spline-rubber.jpg",
      },
    ],
  },
  {
    slug: "automotive-rubber-profiles",
    name: "Automotive Rubber Profiles",
    profile: "u-channel",
    image: "/images/cat-automotive-profiles.jpg",
    summary:
      "Door, body and glazing sections for bus body building and railways.",
    intro:
      "Sections for bus body builders and rolling stock: door seals, body profiles, window channels and gaskets.",
    items: [
      {
        name: "Bus Body Door Profiles",
        image: "/images/products/bus-body-door-profiles.jpg",
      },
      {
        name: "Bus Body Profiles",
        image: "/images/products/bus-body-profiles.jpg",
      },
      {
        name: "Window Rubber Profiles",
        image: "/images/products/window-rubber-profile.jpg",
      },
      {
        name: "EPDM Railway Rubber Gaskets",
        image: "/images/products/epdm-railway-rubber-gaskets.jpg",
      },
    ],
  },
  {
    slug: "rubber-profiles",
    name: "Rubber Profiles",
    profile: "windshield",
    image: "/images/products/epdm-rubber-profiles-2.jpg",
    summary: "EPDM, windshield and solid sections in a range of hardnesses.",
    intro:
      "Hollow and solid sections extruded to drawing, in EPDM and natural rubber compounds.",
    items: [
      {
        name: "EPDM Rubber Profiles",
        image: "/images/products/epdm-rubber-profiles.jpg",
      },
      {
        name: "Windshield Rubber Profiles",
        image: "/images/products/wind-shield-rubber-profiles.jpg",
      },
      {
        name: "Solid Rubber Profiles",
        image: "/images/products/rubber-profile.jpg",
      },
    ],
  },
  {
    slug: "architectural-gaskets",
    name: "Architectural Gaskets",
    profile: "wedge",
    image: "/images/cat-architectural-gaskets.jpg",
    summary: "Structural glazing and curtain-wall gaskets in EPDM.",
    intro:
      "Gaskets for facade and curtain-wall systems, including wedge and pressure-glazing sections.",
    items: [
      { name: "EPDM Rubber Gasket", image: "/images/products/epdm-gaskets.jpg" },
      {
        name: "EPDM Gasket for Curtain Wall",
        image: "/images/products/curtain-wall-gaskets-3.jpg",
      },
    ],
  },
  {
    slug: "rubber-beadings",
    name: "Rubber Beadings",
    profile: "corner",
    image: "/images/cat-rubber-beadings.jpg",
    summary: "Natural rubber and glass beadings for glazing retention.",
    intro:
      "Beadings that retain and cushion glass in metal and uPVC frames, in natural rubber and EPDM.",
    items: [
      {
        name: "Natural Rubber Beadings",
        image: "/images/products/natural-rubber-beadings.jpg",
      },
      {
        name: "Glass Rubber Beadings",
        image: "/images/products/glass-rubber-beadings-2.jpg",
      },
    ],
  },
  {
    slug: "window-profiles-for-railway-industry",
    name: "Window Profiles for Railway Industry",
    profile: "h-profile",
    image: "/images/products/decoupling-rubber-for-train-railways.jpg",
    summary: "EPDM window sections for rolling stock glazing.",
    intro:
      "Window glazing sections for coaches and rolling stock, extruded in EPDM.",
    items: [
      {
        name: "EPDM Window Profiles for Railway Industry",
        image:
          "/images/products/decoupling-rubber-for-train-railways.jpg",
      },
    ],
  },
  {
    slug: "epdm-strips",
    name: "EPDM Strips",
    profile: "strip",
    image: "/images/cat-epdm-strips.jpg",
    summary: "Flat and ribbed EPDM strip for sealing and packing.",
    intro:
      "Flat, ribbed and self-adhesive-ready EPDM strip, supplied in coil or cut lengths.",
    items: [
      { name: "EPDM Strips", image: "/images/products/epdm-strips.jpg" },
    ],
  },
  {
    slug: "door-rubber",
    name: "Door Rubber",
    profile: "d-profile",
    image: "/images/products/container-rubber.jpg",
    summary: "Container and door sealing sections.",
    intro:
      "Door sealing sections, including container door seals in weather-resistant compounds.",
    items: [
      {
        name: "Container Rubber Seal",
        image: "/images/products/container-rubber-seal.jpg",
      },
    ],
  },
];

export function getCategory(slug: string): ProductCategory | undefined {
  return productCategories.find((category) => category.slug === slug);
}

export const categorySlugs = productCategories.map(
  (category) => category.slug,
);

/** Category names, for the enquiry form's select. */
export const categoryNames = productCategories.map(
  (category) => category.name,
);

/** Every product name, for the marquee. */
export const allProductNames = productCategories.flatMap((category) =>
  category.items.map((item) => item.name),
);

export const totalProductCount = allProductNames.length;
