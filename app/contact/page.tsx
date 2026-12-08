import type { Metadata } from "next";
import EnquiryForm from "@/components/contact/EnquiryForm";
import PageHeader from "@/components/layout/PageHeader";
import Todo from "@/components/ui/Todo";
import { JsonLd } from "@/lib/jsonLd";
import { breadcrumbSchema, contactSchema } from "@/lib/schema";
import { addressLines, company } from "@/content/company";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description:
    "Send a drawing, a sample or a requirement to Micron Elastomers in Ambattur, Chennai. We reply with a compound, a die plan and a price.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Enquiries",
    description:
      "Send a drawing, a sample or a requirement to Micron Elastomers, Chennai.",
    url: "/contact",
  },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema()} />
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHeader
        eyebrow="Enquiries"
        title="Send us your drawing."
        lede="Tell us the section, the compound and the quantity. If you have a drawing or a sample photograph, attach it — it saves a round of questions."
        crumbs={crumbs}
        profile="wedge"
      />

      <section className="py-section">
        <div className="shell">
          <div className="grid-12 gap-y-16">
            {/* Form */}
            <div className="col-span-12 lg:col-span-7">
              <h2 className="label mb-10 text-faint">Enquiry form</h2>
              <EnquiryForm />
            </div>

            {/* Direct details */}
            <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
              <h2 className="label mb-10 text-faint">Direct</h2>

              <dl className="divide-y divide-line border-y border-line">
                <div className="py-6">
                  <dt className="label mb-3 text-faint">Works &amp; office</dt>
                  <dd className="text-sm leading-relaxed text-ink not-italic">
                    <address className="not-italic">
                      {addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </dd>
                </div>

                <div className="py-6">
                  <dt className="label mb-3 text-faint">Contact</dt>
                  <dd className="text-sm text-ink">
                    {company.contactPerson.name}
                    <span className="mt-1 block text-muted">
                      {company.contactPerson.role}
                    </span>
                  </dd>
                </div>

                <div className="py-6">
                  <dt className="label mb-3 text-faint">Phone</dt>
                  <dd className="flex flex-wrap items-center gap-3 text-sm">
                    <a
                      href={company.phone.href}
                      className="text-ink transition-colors duration-fast hover:text-accent"
                    >
                      {company.phone.display}
                    </a>
                    {company.phone.todo ? <Todo /> : null}
                  </dd>
                </div>

                <div className="py-6">
                  <dt className="label mb-3 text-faint">Email</dt>
                  <dd className="flex flex-wrap items-center gap-3 text-sm">
                    <a
                      href={company.email.href}
                      className="break-all text-ink transition-colors duration-fast hover:text-accent"
                    >
                      {company.email.display}
                    </a>
                    {company.email.todo ? <Todo /> : null}
                  </dd>
                </div>
              </dl>

              <p className="mt-10 text-sm leading-relaxed text-muted">
                Drawings in PDF, DWG, DXF or as a photograph are all fine. If a
                file is too large for the form, say so in the requirement and
                we will send an upload link.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
