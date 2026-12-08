import type { CSSProperties } from "react";
import { VIEWBOX, getProfile, type ProfileId } from "./profiles";

/**
 * A profile cross-section, drawn stroke by stroke when it scrolls into view.
 *
 * No client JavaScript. The draw is CSS (see `[data-draw]` in globals.css)
 * using `pathLength` normalisation, and the cue to start comes from the one
 * shared observer in ScrollReveal. Without JS, or under
 * prefers-reduced-motion, the drawing simply renders finished.
 *
 * That matters because these appear around twenty times on the home page —
 * as a client component each would have carried its own viewport hook.
 */
export default function ProfileArt({
  id,
  className = "",
  strokeWidth = 2,
  /** ms between consecutive strokes. */
  stagger = 160,
  /** Draw on load instead of waiting for the viewport (above-the-fold art). */
  immediate = false,
  /** Accessible name. Omit to mark the drawing as decorative. */
  title,
}: {
  id: ProfileId;
  className?: string;
  strokeWidth?: number;
  stagger?: number;
  immediate?: boolean;
  title?: string;
}) {
  const profile = getProfile(id);

  return (
    <svg
      viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
      className={className}
      data-draw=""
      // Pre-setting data-shown starts the draw as soon as the CSS applies,
      // without waiting for the observer.
      {...(immediate ? { "data-shown": "" } : {})}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      {...(title
        ? { role: "img", "aria-label": title }
        : { "aria-hidden": true, focusable: false })}
    >
      {profile.strokes.map((d, index) => (
        <path
          key={d}
          d={d}
          data-stroke=""
          // Normalises this path's length to 1 so every stroke draws in the
          // same time regardless of how long it actually is.
          pathLength={1}
          style={
            index > 0
              ? ({ "--draw-delay": `${index * stagger}ms` } as CSSProperties)
              : undefined
          }
        />
      ))}
    </svg>
  );
}
