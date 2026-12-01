// Renders JSON-LD. Escapes "<" so content can never close the script tag.
// Schema must always match visible page content; no review/aggregateRating schema.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
