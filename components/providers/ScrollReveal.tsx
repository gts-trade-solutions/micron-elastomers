"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One IntersectionObserver for every scroll-triggered entrance on the site.
 *
 * Reveals and self-drawing cross-sections are plain markup plus CSS. All this
 * does is set `data-shown` on an element the first time it enters the
 * viewport, which is the cue the CSS waits for. Each element is unobserved
 * immediately afterwards, so every animation fires exactly once.
 *
 * This replaces roughly 35 per-element animation components on the home page
 * alone. Those each carried their own hook and render subscription; this is
 * one observer and no per-element JavaScript at all.
 */

/** Fraction of an element that must be visible before it reveals. */
const THRESHOLD = 0.18;

/**
 * Start slightly before the element reaches the viewport, so a reveal has
 * finished by the time it is properly in view rather than beginning there.
 */
const ROOT_MARGIN = "0px 0px -8% 0px";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = () =>
      document.querySelectorAll<HTMLElement>(
        "[data-reveal]:not([data-shown]), [data-draw]:not([data-shown])",
      );

    // No IntersectionObserver (very old browser): show everything at once
    // rather than leaving the page blank.
    if (typeof IntersectionObserver === "undefined") {
      for (const element of targets()) element.setAttribute("data-shown", "");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: THRESHOLD, rootMargin: ROOT_MARGIN },
    );

    for (const element of targets()) observer.observe(element);

    // A client navigation swaps the tree underneath us, so re-scan. The
    // pathname dependency covers route changes; anything that mounts later
    // within a route is caught by the mutation observer below.
    const mutations = new MutationObserver(() => {
      for (const element of targets()) observer.observe(element);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
