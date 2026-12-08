/**
 * Renders a JSON-LD block.
 *
 * `<` is escaped to its unicode form so a string in the payload can never
 * close the script element early. This is the mitigation the Next.js JSON-LD
 * guide prescribes for JSON.stringify, which does not sanitise for HTML.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\u003c"),
      }}
    />
  );
}
