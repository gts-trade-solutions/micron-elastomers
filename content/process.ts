/**
 * How an order runs, drawing to dispatch. Exactly the six steps supplied.
 * No durations are stated, because none were supplied.
 */

export type ProcessStep = {
  id: string;
  name: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "drawing",
    name: "Drawing or Sample",
    description:
      "Send a sectional drawing, a sample length or the worn part. We work from any of the three.",
  },
  {
    id: "compound",
    name: "Compound Selection",
    description:
      "Compound and hardness chosen for the duty — weathering, temperature, compression set and the material it seals against.",
  },
  {
    id: "die",
    name: "Die Development",
    description:
      "Die cut and trialled, then corrected against the drawing until the extruded section holds its shape.",
  },
  {
    id: "extrusion",
    name: "Extrusion & Curing",
    description:
      "Production extrusion with continuous curing, including microwave curing for fenestration sections.",
  },
  {
    id: "inspection",
    name: "Inspection",
    description:
      "Section checked against the approved drawing before it is packed.",
  },
  {
    id: "dispatch",
    name: "Dispatch",
    description:
      "Coiled or cut to length, labelled and dispatched from Ambattur, Chennai.",
  },
];
