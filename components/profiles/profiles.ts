/**
 * Profile cross-sections, drawn as engineering line art.
 *
 * This is the site's visual signature: instead of stock photography, every
 * section is illustrated with the cross-section of an extruded profile, drawn
 * the way it would appear on a die drawing.
 *
 * Geometry notes
 * - All profiles share a 120 x 120 viewBox so they compose on a common grid.
 * - `strokes` are drawn in order, which is what produces the "stroke by
 *   stroke" draw-on. Outer outline first, then voids, then detail.
 * - Each stroke is rendered with `pathLength="1"`, so the draw animation is
 *   independent of real path length. See `.draw` in app/globals.css.
 *
 * These are representative sections of the profile families Micron extrudes.
 * They are illustrative drawings, not dimensioned manufacturing drawings.
 * TODO(client): supply real die drawings if you want these replaced with
 * dimensioned sections.
 */

export type Profile = {
  id: string;
  /** Short mono label shown under the drawing. */
  label: string;
  /** Subpaths, drawn in order. */
  strokes: string[];
};

export const VIEWBOX = 120;

/** Hollow bulb seal on a mounting foot — the archetypal EPDM door seal. */
const bulb: Profile = {
  id: "bulb",
  label: "Bulb seal",
  strokes: [
    // Bulb wall: open-bottomed circle, r24 at (60,44), meeting the stems at y62.
    "M44.13 62 A24 24 0 1 1 75.87 62",
    // Stems down to the foot, and the foot itself.
    "M44.13 62 L44.13 86 L34 86 L34 96 L86 96 L86 86 L75.87 86 L75.87 62",
    // Bulb void, r13.
    "M60 31 A13 13 0 1 0 60 57 A13 13 0 1 0 60 31",
  ],
};

/** E-profile glazing beading. */
const eProfile: Profile = {
  id: "e-profile",
  label: "E-profile",
  strokes: [
    "M30 22 L30 98",
    "M30 22 L90 22 L90 39 L30 39",
    "M30 51 L90 51 L90 68 L30 68",
    "M30 81 L90 81 L90 98 L30 98",
  ],
};

/** Glass run channel — U-section with in-turned retaining lips. */
const uChannel: Profile = {
  id: "u-channel",
  label: "Glass run channel",
  strokes: [
    "M26 20 L26 90 Q26 98 34 98 L86 98 Q94 98 94 90 L94 20",
    "M40 20 L40 84 L80 84 L80 20",
    "M26 20 L38 32",
    "M94 20 L82 32",
  ],
};

/** Solid extruded cord, with centreline. */
const cord: Profile = {
  id: "cord",
  label: "Solid cord",
  strokes: [
    "M60 26 A34 34 0 1 1 59.99 26 Z",
    "M60 44 A16 16 0 1 1 59.99 44 Z",
    "M20 60 L100 60",
  ],
};

/** H-profile spline. */
const hProfile: Profile = {
  id: "h-profile",
  label: "H-profile spline",
  strokes: [
    "M30 24 L46 24 L46 54 L74 54 L74 24 L90 24 L90 96 L74 96 L74 66 L46 66 L46 96 L30 96 Z",
    "M34 30 L42 30",
    "M78 90 L86 90",
  ],
};

/** Architectural / curtain-wall gasket — wedge nose with a retaining barb. */
const wedge: Profile = {
  id: "wedge",
  label: "Curtain-wall gasket",
  strokes: [
    "M26 32 L26 88 L66 88 L96 60 L66 32 Z",
    "M42 48 L42 72 L64 72 L78 60 L64 48 Z",
    "M26 50 L36 56 L26 62",
  ],
};

/** Rubber corner moulding — L-section with an inside radius. */
const corner: Profile = {
  id: "corner",
  label: "Corner moulding",
  strokes: [
    "M24 24 L24 96 L96 96 L96 74 L46 74 L46 24 Z",
    "M34 32 L34 86 L88 86",
    "M46 74 Q34 74 34 62",
  ],
};

/** Flat EPDM strip with internal ribs. */
const strip: Profile = {
  id: "strip",
  label: "EPDM strip",
  strokes: [
    "M20 48 L100 48 L100 72 L20 72 Z",
    "M40 48 L40 72",
    "M60 48 L60 72",
    "M80 48 L80 72",
  ],
};

/** D-profile container door seal. */
const dProfile: Profile = {
  id: "d-profile",
  label: "D-profile",
  strokes: [
    "M38 96 L38 24 L62 24 A36 36 0 0 1 62 96 Z",
    "M50 36 L58 36 A24 24 0 0 1 58 84 L50 84 Z",
    "M38 60 L22 60",
  ],
};

/** Windshield channel — twin glass slots either side of a web. */
const windshield: Profile = {
  id: "windshield",
  label: "Windshield channel",
  strokes: [
    "M22 30 L22 90 L98 90 L98 30 Z",
    "M34 30 L34 66 L52 66 L52 30",
    "M68 30 L68 66 L86 66 L86 30",
    "M56 74 L64 74",
  ],
};

export const profiles = {
  bulb,
  "e-profile": eProfile,
  "u-channel": uChannel,
  cord,
  "h-profile": hProfile,
  wedge,
  corner,
  strip,
  "d-profile": dProfile,
  windshield,
} satisfies Record<string, Profile>;

export type ProfileId = keyof typeof profiles;

export const profileIds = Object.keys(profiles) as ProfileId[];

export function getProfile(id: ProfileId): Profile {
  return profiles[id];
}
