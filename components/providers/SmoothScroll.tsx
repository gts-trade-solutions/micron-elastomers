"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

/**
 * Lenis smooth scroll, site-wide.
 *
 * Lenis drives the real window scroll position rather than transforming a
 * container, which is what lets Motion's `useScroll` and `whileInView`, native
 * anchors and the browser's own scrollbar all keep working unchanged.
 *
 * Reduced motion is handled by Lenis itself: `respectReducedMotion` defaults
 * to true, which forces `lerp` to 1 so scrolling tracks the input device 1:1
 * and programmatic scrolls become instant.
 */

const LenisContext = createContext<Lenis | null>(null);

/** The live Lenis instance, or null before mount / on the server. */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

/** Header height, so an anchor target is not hidden under the sticky bar. */
const ANCHOR_OFFSET = -96;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      // Lenis runs its own rAF loop; nothing to drive from React.
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      // Let nested scrollers (the horizontal industries track on mobile,
      // long <select> popups) scroll natively instead of being hijacked.
      allowNestedScroll: true,
      anchors: { offset: ANCHOR_OFFSET },
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // On navigation, land at the top of the new page — or at the hash target if
  // the URL carries one. Without this, a smooth-scrolled page keeps its old
  // offset when the route changes.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        lenis.scrollTo(target as HTMLElement, {
          offset: ANCHOR_OFFSET,
          immediate: true,
        });
        return;
      }
    }

    lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenisRef.current}>
      {children}
    </LenisContext.Provider>
  );
}
