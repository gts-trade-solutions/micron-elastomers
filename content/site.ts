import { company } from "./company";

/** Navigation and site-wide SEO defaults. */

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "All Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const seo = {
  siteName: company.shortName,
  titleTemplate: `%s | ${company.name}`,
  defaultTitle: `${company.name} — EPDM & Rubber Extrusion Profiles, Chennai`,
  description:
    "Manufacturer and supplier of EPDM and rubber extrusion profiles in Chennai, India. Sealing sections for automotive, railway, architectural, solar and container applications, extruded to drawing.",
  keywords: [
    "EPDM profiles",
    "rubber extrusion",
    "sealing profiles",
    "glazing beading",
    "curtain wall gasket",
    "bus body profiles",
    "railway window profiles",
    "Chennai",
  ],
  locale: "en_IN",
};
