// Questions with drop-down answers. The answers are always in the page itself,
// so Google and AI assistants can read them without clicking anything.
import type { Faq } from "@/lib/page-faqs";

export function FaqJsonLd({ items }: { items: Faq[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      }}
    />
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="lp-faq">
      <FaqJsonLd items={items} />
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
