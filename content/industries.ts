import type { ProfileId } from "@/components/profiles/profiles";

/**
 * Industries served.
 *
 * Derived from the product catalogue: every industry here is one the supplied
 * product list points at. No market is listed that the products do not imply,
 * and no claim is made about where finished assemblies end up.
 */

export type Industry = {
  id: string;
  name: string;
  /** What is supplied into this industry. */
  supplied: string;
  profile: ProfileId;
  /** Category slugs relevant to this industry. */
  categories: string[];
};

export const industries: Industry[] = [
  {
    id: "automotive",
    name: "Automotive & Bus Body Building",
    supplied:
      "Door and body sections, window channels and windshield profiles for bus body builders and vehicle assembly.",
    profile: "u-channel",
    categories: ["automotive-rubber-profiles", "rubber-profiles"],
  },
  {
    id: "railways",
    name: "Railways",
    supplied:
      "Window glazing sections, EPDM gaskets and decoupling rubber for coaches and rolling stock.",
    profile: "h-profile",
    categories: [
      "window-profiles-for-railway-industry",
      "automotive-rubber-profiles",
    ],
  },
  {
    id: "architecture",
    name: "Architecture & Facade",
    supplied:
      "Glazing beading and gaskets for aluminium and uPVC fenestration and curtain-wall systems.",
    profile: "wedge",
    categories: [
      "architectural-gaskets",
      "rubber-beadings",
      "epdm-rubber-products",
    ],
  },
  {
    id: "solar",
    name: "Solar",
    supplied:
      "EPDM sections for module framing and weather sealing on panel assemblies.",
    profile: "strip",
    categories: ["epdm-rubber-products"],
  },
  {
    id: "containers",
    name: "Containers & Logistics",
    supplied:
      "Container door seals and D-section door rubber in weather-resistant compounds.",
    profile: "d-profile",
    categories: ["door-rubber"],
  },
];
