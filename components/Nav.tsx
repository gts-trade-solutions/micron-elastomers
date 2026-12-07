"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/Button";
import { company, navLinks } from "@/lib/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Soft shadow only appears once the page has moved past 40px.
  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 40);
  });

  // Reflect scroll position on mount, in case the page loads part-way down.
  useEffect(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b bg-surface transition-shadow duration-300 ${
          scrolled ? "border-transparent shadow-nav" : "border-line shadow-none"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 md:h-20">
          {/* Logo + wordmark */}
          <a
            href="#home"
            className="flex items-center gap-3"
            aria-label={`${company.name}, back to top`}
          >
            <Image
              src={company.logo}
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 rounded-[6px] object-contain sm:h-10 sm:w-10"
              priority
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-[-0.02em] sm:text-lg">
                Micron Elastomers
              </span>
              <span className="hidden pt-1 text-xs text-muted sm:block">
                {company.location}
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative text-sm font-medium text-muted transition-colors duration-200 hover:text-ink after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-accent after:transition-[width] after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              href={company.phoneHref}
              variant="solid"
              arrow={false}
              size="sm"
              className="hidden sm:inline-flex"
            >
              Call {company.phone}
            </ButtonLink>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-[10px] border border-line transition-colors hover:border-accent lg:hidden"
            >
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>
              <span
                className={`h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.25px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.25px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Scroll progress — scaleX is driven straight off scrollYProgress. */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-[3px] origin-left bg-accent"
          aria-hidden="true"
        />
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Primary"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="border-b border-line bg-surface shadow-nav lg:hidden"
          >
            <ul className="mx-auto max-w-[1280px] px-5 py-3 sm:px-8">
              {navLinks.map((link) => (
                <li
                  key={link.href}
                  className="border-t border-line first:border-t-0"
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-sm font-medium text-ink transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="border-t border-line">
                <a
                  href={company.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 text-sm font-semibold text-accent"
                >
                  Call {company.phone}
                </a>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
