import type { ProfileId } from "@/components/profiles/profiles";

/**
 * Manufacturing capabilities.
 *
 * Exactly the four the client specified. No capacity figures, machine counts,
 * tolerances or approvals are stated, because none were supplied.
 * TODO(client): supply tolerance bands, line widths and compound hardness
 * ranges if you want them shown as specs under each capability.
 */

export type Capability = {
  id: string;
  name: string;
  description: string;
  profile: ProfileId;
  /** Monospace spec lines. Empty until the client supplies figures. */
  specs: { label: string; value: string; todo?: boolean }[];
};

export const capabilities: Capability[] = [
  {
    id: "extrusion",
    name: "Extrusion",
    description:
      "Continuous extrusion of hollow and solid sections in EPDM and natural rubber compounds, to drawing or to sample.",
    profile: "bulb",
    specs: [
      { label: "Section range", value: "TODO", todo: true },
      { label: "Tolerance", value: "TODO", todo: true },
    ],
  },
  {
    id: "microwave-curing",
    name: "Microwave Curing",
    description:
      "Microwave-cured lines for uPVC fenestration profiles, giving a consistent cure through the section without deforming it.",
    profile: "strip",
    specs: [
      { label: "Line speed", value: "TODO", todo: true },
      { label: "Compounds", value: "TODO", todo: true },
    ],
  },
  {
    id: "corner-moulding",
    name: "Corner Moulding",
    description:
      "Moulded corners and vulcanised joints that turn extruded lengths into closed frames and ready-to-fit gasket sets.",
    profile: "corner",
    specs: [
      { label: "Corner angles", value: "TODO", todo: true },
      { label: "Joint type", value: "TODO", todo: true },
    ],
  },
  {
    id: "custom-development",
    name: "Custom Profile Development",
    description:
      "New sections developed from your drawing, a physical sample or a worn part — compound selected, die cut, samples returned for approval.",
    profile: "wedge",
    specs: [
      { label: "From", value: "Drawing, sample or part" },
      { label: "Lead time", value: "TODO", todo: true },
    ],
  },
];
