import { ImageResponse } from "next/og";
import { company } from "@/content/company";
import { hero } from "@/content/home";

/**
 * Open Graph card, generated at build time.
 *
 * Drawn rather than photographed, in the same charcoal-and-accent language as
 * the site: the bulb-seal section, the headline and the locality. No custom
 * font is loaded — the card is laid out to read well in the default face, and
 * fetching a webfont here would add a build-time network dependency for one
 * image.
 */

export const alt = `${company.name} — ${hero.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BASE = "#171a1d";
const INK = "#f2f1ed";
const MUTED = "#a5acaf";
const LINE = "#31373b";
const ACCENT = "#ff5a1f";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BASE,
          padding: 72,
          position: "relative",
        }}
      >
        {/* Profile section, as the backdrop. */}
        <svg
          width="520"
          height="520"
          viewBox="0 0 120 120"
          fill="none"
          stroke={ACCENT}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: "absolute", right: 40, top: 55, opacity: 0.55 }}
        >
          <path d="M44.13 62 A24 24 0 1 1 75.87 62" />
          <path d="M44.13 62 L44.13 86 L34 86 L34 96 L86 96 L86 86 L75.87 86 L75.87 62" />
          <path d="M60 31 A13 13 0 1 0 60 57 A13 13 0 1 0 60 31" />
        </svg>

        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 14, height: 14, background: ACCENT }} />
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 6,
              color: INK,
              textTransform: "uppercase",
            }}
          >
            Micron Elastomers
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: INK,
            }}
          >
            {hero.headline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 27,
              lineHeight: 1.4,
              color: MUTED,
            }}
          >
            EPDM &amp; rubber extrusion profiles — automotive, rail, facade,
            solar, containers.
          </div>
        </div>

        {/* Footer rule */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${LINE}`,
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", fontSize: 22, color: MUTED }}>
            {company.address.city}, {company.address.region},{" "}
            {company.address.country}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              color: ACCENT,
              textTransform: "uppercase",
            }}
          >
            Extruded to drawing
          </div>
        </div>
      </div>
    ),
    size,
  );
}
