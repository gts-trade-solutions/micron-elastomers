import PageHeader from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="404"
        title="No section by that name."
        lede="The page you asked for is not here. The full product range is one click away."
        crumbs={[{ name: "Home", path: "/" }]}
        profile="cord"
      />

      <section className="py-section">
        <div className="shell flex flex-wrap gap-4">
          <ButtonLink href="/products">View products</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Send an enquiry
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
