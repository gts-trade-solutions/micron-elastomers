"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { company, footer, productCategories } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-footer">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-16">
        <Reveal y={20}>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1.4fr]">
            {/* Identity */}
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src={company.logo}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-[8px] object-contain"
                />
                <span className="font-display text-lg leading-tight font-extrabold tracking-[-0.02em]">
                  {company.name}
                </span>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                Manufacturer and supplier of Rubber Products and Profiles from{" "}
                {company.location}, India. Established {company.established}.
              </p>
              <a
                href={company.phoneHref}
                className="mt-5 inline-block font-display text-lg font-bold transition-colors hover:text-accent"
              >
                {company.phone}
              </a>
            </div>

            {/* Links */}
            <nav aria-label="Footer">
              <h2 className="text-sm font-semibold">Navigate</h2>
              <ul className="mt-5 space-y-3">
                {footer.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Categories */}
            <div>
              <h2 className="text-sm font-semibold">Product Range</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {productCategories.map((product) => (
                  <li key={product.id}>
                    <a
                      href="#products"
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {product.category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Baseline */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7">
            <p className="text-sm text-muted">{footer.copyright}</p>
            <a
              href="#home"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              Back to top
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
