import { ChevronDown } from "lucide-react";

export default function BreedFaq({ faqs, breedName }) {
  const items = Array.isArray(faqs)
    ? faqs.filter((item) => item && item.question && item.answer)
    : [];

  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section
      aria-labelledby="faq-title"
      className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-8"
    >
      <h2 id="faq-title" className="font-display text-2xl font-semibold">
        {breedName} FAQ
      </h2>

      <div className="mt-4 divide-y divide-ink/10">
        {items.map((item, index) => (
          <details key={index} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown
                size={20}
                aria-hidden="true"
                className="shrink-0 text-brand-600 transition group-open:rotate-180"
              />
            </summary>
            <p className="pb-4 leading-relaxed text-ink/80">{item.answer}</p>
          </details>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}