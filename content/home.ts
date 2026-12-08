import { company } from "./company";

/**
 * Home page copy.
 *
 * The hero headline is supplied as discrete lines so each can be revealed
 * behind its own mask. Keep lines short enough to survive 360px.
 */

export const hero = {
  /** Masked line-by-line reveal, one <span> per line. */
  headlineLines: ["Precision sealing", "profiles, extruded", "to your drawing."],
  /** Flat string for metadata and screen-reader-friendly fallbacks. */
  headline: "Precision sealing profiles, extruded to your drawing.",
  subhead:
    "EPDM and rubber extrusions from Chennai for automotive, rail, facade, solar and container assemblies.",
  primaryCta: { label: "Request a Quote", href: "/contact" },
  secondaryCta: { label: "View Products", href: "/products" },
  /** Mono strapline under the drawing. */
  drawingCaption: "Representative section — bulb seal",
};

export const about = {
  heading: "A profile house, not a parts catalogue.",
  paragraphs: [
    `${company.name} is a manufacturer and supplier of rubber products and profiles, working from SP 108, SIDCO Industrial Estate in Ambattur, Chennai.`,
    "We extrude EPDM and rubber sections for automotive, railway, architectural, solar and container applications — to your drawing, or developed from a sample you send us.",
  ],
  /**
   * Stats row. Every figure is a placeholder: the brief supplied no verified
   * numbers, and nothing here is invented. The UI renders a TODO chip for
   * each until the client fills them in.
   *
   * TODO(client): supply these four figures, or tell us to drop the row.
   */
  stats: [
    { label: "Years in operation", value: 0, suffix: "", todo: true },
    { label: "Profiles in production", value: 0, suffix: "+", todo: true },
    { label: "Extrusion lines", value: 0, suffix: "", todo: true },
    { label: "Monthly output", value: 0, suffix: " t", todo: true },
  ],
};

export const ctaBand = {
  heading: "Send us your drawing.",
  body: "A sectional drawing, a photograph of the worn part, or a sample length in the post. We will come back with a compound, a die plan and a price.",
  cta: { label: "Start an enquiry", href: "/contact" },
};

/** Section numbering and headings, in scroll order. */
export const sections = {
  industries: { number: "01", title: "Industries", kicker: "Where it seals" },
  products: { number: "02", title: "Product Range", kicker: "What we extrude" },
  capabilities: { number: "03", title: "Capabilities", kicker: "How we make it" },
  process: { number: "04", title: "Process", kicker: "Drawing to dispatch" },
  about: { number: "05", title: "About", kicker: "Who we are" },
};
