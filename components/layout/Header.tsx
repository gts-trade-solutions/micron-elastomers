"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ease } from "@/lib/motion";
import { navLinks } from "@/content/site";
import Wordmark from "./Wordmark";

/**
 * Sticky header that hides on scroll down and returns on scroll up.
 *
 * The bar is translated, not unmounted, so its focusable children keep their
 * tab order and a keyboard user is never trapped behind a hidden element —
 * any focus inside it pulls it straight back into view.
 */
export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);

    // Never retract while the mobile menu is open or barely scrolled.
    if (menuOpen) return;
    if (y > previous && y > 160) {
      setHidden(true);
    } else if (y < previous) {
      setHidden(false);
    }
  });

  // Close the menu on navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Escape closes the menu, and the page underneath must not scroll while it
  // is open.
  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.38, ease: ease.inOutQuint }}
      onFocusCapture={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-base ${
        solid || menuOpen
          ? // Opaque rather than blurred: a backdrop-filter spanning the
            // viewport is one of the most expensive things to composite, and
            // it repaints on every scroll frame of a sticky bar.
            "border-line bg-base"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-20 items-center justify-between gap-6">
        {/* Wordmark supplies the accessible name, including "home". */}
        <Link href="/">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`label relative py-2 transition-colors duration-fast ${
                isActive(link.href)
                  ? "text-accent"
                  : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
              {isActive(link.href) ? (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-full bg-accent"
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="label hidden bg-accent px-5 py-3 text-accent-ink transition-colors duration-fast hover:bg-ink sm:block"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="label flex items-center gap-2 border border-dim px-4 py-3 text-ink transition-colors duration-fast hover:border-accent hover:text-accent lg:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: ease.outExpo }}
            className="border-t border-line bg-base lg:hidden"
          >
            <nav aria-label="Main" className="shell flex flex-col py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`border-b border-line py-5 font-display text-2xl font-semibold tracking-tight last:border-0 ${
                    isActive(link.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
