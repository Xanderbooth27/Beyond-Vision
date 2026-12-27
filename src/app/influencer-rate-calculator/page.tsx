// The free tool page (2026-12-22). Search Console: our price posts are shown a
// lot and clicked little, because Google answers the question itself. It can't
// do the sum for you. Every figure here comes from lib/deal-numbers.
import Link from "next/link";
import { DetailFrame } from "@/components/DetailPage";
import QuoteChecker from "@/components/QuoteChecker";
import RateCalculator from "@/components/RateCalculator";
import { DEALS, FEE_HIGH, FEE_LOW, FEE_MEDIAN, PLAN_CPM, short, usd } from "@/lib/deal-numbers";
import { pageMeta, SITE_URL } from "@/lib/seo";

const TITLE = "Free Influencer Rate Calculator (TikTok and Instagram)";
const DESC = "Work out what a TikTok or Instagram video is worth, or check if a creator's quote is fair. Free, no sign up, based on 48 real brand deals.";
export const metadata = { ...pageMeta("/influencer-rate-calculator", TITLE, DESC), title: { absolute: TITLE } };

const VIEWS = [10e3, 50e3, 100e3, 250e3, 500e3, 1e6];
const CPMS = [5, 8, PLAN_CPM];
const at = (views: number, cpm: number) => usd((views / 1000) * cpm);

const FAQS = [
  { q: "How much should I charge for a video that gets 50,000 views?", a: `Between ${at(50e3, 5)} and ${at(50e3, PLAN_CPM)} for one video, at $5 to ${usd(PLAN_CPM)} per 1,000 views. Charge more if the brand wants to run it as an ad, wants you to avoid competitors, or needs it quickly.` },
  { q: "Is $9,000 for 100,000 views too much?", a: `For one video, yes. That is $90 per 1,000 views, more than seven times the ${usd(PLAN_CPM)} we aim for. It only makes sense if it covers several videos, ad use, or a very specific audience that buys.` },
  { q: "What is a good CPM for influencer marketing?", a: `CPM is what you pay per 1,000 views. We aim for under ${usd(PLAN_CPM)} on TikTok and Instagram creator videos.` },
  { q: "How much should I budget for a TikTok creator campaign?", a: `Our median deal is ${usd(FEE_MEDIAN)}, and the middle half land between ${usd(FEE_LOW)} and ${usd(FEE_HIGH)}. So $10,000 usually covers about five videos.` },
  { q: "Should creators price by followers or by views?", a: "Views. Brands pay for people seeing the video, and a smaller creator with steady views is worth more than a big one whose videos don't get watched." },
];

export default function RateCalculatorPage() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: "Influencer rate calculator", url: `${SITE_URL}/influencer-rate-calculator`, applicationCategory: "BusinessApplication", operatingSystem: "Any", description: DESC, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: "Beyond Vision" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <DetailFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="title-xl" style={{ marginBottom: "1rem", maxWidth: "18ch" }}>Influencer rate calculator</h1>
      <p className="dp-text" style={{ marginBottom: "3rem" }}>
        See what a TikTok or Instagram video is worth, or check a quote before you say yes. It uses the same sum we use on real deals.
      </p>

      <section id="creators" className="rc">
        <h2>Creators: what should you charge?</h2>
        <RateCalculator />
      </section>

      <section id="brands" className="rc">
        <h2>Brands: is this quote fair?</h2>
        <QuoteChecker />
      </section>

      <section className="rc rc-text">
        <h2>Rates at a glance</h2>
        <p className="dp-text">What one video comes to at three prices per 1,000 views. Half of the {DEALS} US dollar deals on our books land between {usd(FEE_LOW)} and {usd(FEE_HIGH)}.</p>
        <div className="rc-scroll">
          <table>
            <thead><tr><th>Usual views</th>{CPMS.map((c) => <th key={c}>At {usd(c)}</th>)}</tr></thead>
            <tbody>{VIEWS.map((v) => <tr key={v}><td>{short(v)}</td>{CPMS.map((c) => <td key={c}>{at(v, c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="rc rc-text">
        <h2>Questions</h2>
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="rc rc-text">
        <h2>Read next</h2>
        <p className="dp-text">
          <Link href="/blog/how-much-does-a-tiktok-creator-cost">What TikTok creators cost</Link>,{" "}
          <Link href="/blog/how-much-should-a-creator-charge-for-a-brand-deal">what to charge for a brand deal</Link> and{" "}
          <Link href="/blog/influencer-marketing-cpm">what a good CPM looks like</Link>.
        </p>
      </section>

      <style>{`
        .rc { margin-bottom: 4rem; scroll-margin-top: 110px; }
        .rc h2 { font-size: clamp(1.5rem, 2.6vw, 2.1rem); font-weight: 800; letter-spacing: -0.03em; margin-bottom: 1.25rem; }
        .rc-text { max-width: 68ch; }
        .rc-text a { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
        .rc-scroll { overflow-x: auto; }
        .rc table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
        .rc th, .rc td { padding: 0.85rem 0.6rem; text-align: right; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .rc th { color: var(--bv-muted); font-weight: 650; font-size: 0.92rem; }
        .rc th:first-child, .rc td:first-child { text-align: left; }
        .rc td { font-weight: 650; }
        .rc details { border-bottom: 1px solid rgba(255,255,255,0.1); padding: 1rem 0; }
        .rc summary { cursor: pointer; font-weight: 700; list-style: none; display: flex; justify-content: space-between; gap: 1rem; }
        .rc summary::-webkit-details-marker { display: none; }
        .rc summary::after { content: "+"; color: var(--accent); font-size: 1.3rem; line-height: 1; }
        .rc details p { color: rgba(255,255,255,0.75); line-height: 1.7; margin-top: 0.6rem; }
      `}</style>
    </DetailFrame>
  );
}
