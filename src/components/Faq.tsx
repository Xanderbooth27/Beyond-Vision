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
      <style>{`
        .lp-faq { max-width: 68ch; }
        .lp-faq details { border-bottom: 1px solid rgba(255,255,255,0.1); padding: 1rem 0; }
        .lp-faq summary { cursor: pointer; font-weight: 700; color: #fff; list-style: none; display: flex; justify-content: space-between; gap: 1rem; }
        .lp-faq summary::-webkit-details-marker { display: none; }
        .lp-faq summary::after { content: "+"; color: var(--accent); font-size: 1.3rem; line-height: 1; }
        .lp-faq details[open] summary::after { content: "-"; }
        .lp-faq p { color: rgba(255,255,255,0.75); line-height: 1.7; margin-top: 0.6rem; }
      `}</style>
    </div>
  );
}
