import Link from "next/link";
import Todo from "@/components/ui/Todo";
import Wordmark from "./Wordmark";
import { addressLines, company } from "@/content/company";
import { footerLinks } from "@/content/site";
import { productCategories } from "@/content/products";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="shell py-16 md:py-24">
        <div className="grid-12 gap-y-12">
          {/* Identity and address */}
          <div className="col-span-12 md:col-span-5 lg:col-span-4">
            <Wordmark />

            <address className="mt-8 text-sm leading-relaxed text-muted not-italic">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <dl className="mt-8 space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <dt className="label w-20 shrink-0 text-faint">Phone</dt>
                <dd className="flex items-center gap-2">
                  <a
                    href={company.phone.href}
                    className="text-ink transition-colors duration-fast hover:text-accent"
                  >
                    {company.phone.display}
                  </a>
                  {company.phone.todo ? <Todo /> : null}
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <dt className="label w-20 shrink-0 text-faint">Email</dt>
                <dd className="flex items-center gap-2">
                  <a
                    href={company.email.href}
                    className="text-ink transition-colors duration-fast hover:text-accent"
                  >
                    {company.email.display}
                  </a>
                  {company.email.todo ? <Todo /> : null}
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <dt className="label w-20 shrink-0 text-faint">Contact</dt>
                <dd className="text-ink">
                  {company.contactPerson.name}
                  <span className="text-muted">
                    {" "}
                    · {company.contactPerson.role}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Products */}
          <nav
            aria-label="Products"
            className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-start-6 lg:col-end-10"
          >
            <h2 className="label mb-6 text-faint">Products</h2>
            <ul className="columns-1 gap-x-8 space-y-3 sm:columns-2">
              {productCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="text-sm text-muted transition-colors duration-fast hover:text-accent"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Site */}
          <nav
            aria-label="Site"
            className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2"
          >
            <h2 className="label mb-6 text-faint">Site</h2>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-fast hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Legal. GST and CIN appear here only, per the brief. */}
        <div className="mt-16 border-t border-line pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-faint">
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
            <dl className="label flex flex-wrap gap-x-8 gap-y-2 text-faint">
              <div className="flex gap-2">
                <dt>GST</dt>
                <dd className="text-muted">{company.legal.gst}</dd>
              </div>
              <div className="flex gap-2">
                <dt>CIN</dt>
                <dd className="text-muted">{company.legal.cin}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </footer>
  );
}
