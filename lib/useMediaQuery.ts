"use client";

import { useEffect, useState } from "react";

/**
 * Matches a media query, after mount.
 *
 * Returns `false` on the server and on the first client render, then the real
 * answer. That ordering is deliberate: the server has no viewport, so any
 * other initial value would make the first client render disagree with the
 * markup it is hydrating. Callers must therefore treat `false` as "not yet
 * known" and make it the safe case — which here means the plain vertical
 * layout, never the pinned one.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const list = window.matchMedia(query);
    setMatches(list.matches);

    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** The `lg` breakpoint, where the pinned layouts switch on. */
export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)");
}
