interface JsonLdProps {
  graph: Array<Record<string, unknown>>;
}

export default function JsonLd({ graph }: JsonLdProps) {
  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
