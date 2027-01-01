import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Play } from "lucide-react";
import { DetailFrame, MoreCard, Stat } from "@/components/DetailPage";
import { shareImage, caseImage, caseStudies, creatorForCase, engagementRate, findCaseStudy, parseCount, postedOn } from "@/lib/public-pages";
import { PLAN_CPM } from "@/lib/deal-numbers";
import { pageMeta, SITE_URL } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const c = findCaseStudy((await params).id);
  if (!c) return {};
  const m = pageMeta(
    `/case-studies/${c.id}`,
    `${c.brand} x ${c.creator}: TikTok Campaign Case Study`,
    `How Beyond Vision's ${c.category.toLowerCase()} campaign for ${c.brand} with ${c.creator} reached ${c.metrics.views} views and ${c.metrics.likes} likes on TikTok.`,
    true,
  );
  // Link previews and Google Images show this page's own picture, not the logo.
  return { ...m, openGraph: { ...m.openGraph, images: [{ url: shareImage(caseImage(c)), alt: `${c.creator} x ${c.brand}` }] }, twitter: { ...m.twitter, images: [caseImage(c)] } };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const c = findCaseStudy((await params).id);
  if (!c) notFound();
  const creator = creatorForCase(c);
  const er = engagementRate(c);
  // Same brand first, then the biggest.
  const others = caseStudies.filter((o) => o.id !== c.id).sort((a, b) => Number(b.brand === c.brand) - Number(a.brand === c.brand) || parseCount(b.metrics.views) - parseCount(a.metrics.views));
  const posted = postedOn(c);
  const stats: [string, string][] = [["Likes", c.metrics.likes], ["Comments", c.metrics.comments]];
  if (c.metrics.saves) stats.push(["Saves", c.metrics.saves]);
  if (c.metrics.shares) stats.push(["Shares", c.metrics.shares]);
  if (stats.length < 4 && er) stats.push(["Engagement rate", `${er}%`]);
  const url = `${SITE_URL}/case-studies/${c.id}`;
  const video = c.tiktokUrl.match(/video\/(\d+)/)?.[1];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Article", headline: `${c.brand} x ${c.creator}: ${c.metrics.views} views`, url,
      image: `${SITE_URL}${shareImage(caseImage(c))}`, author: { "@type": "Organization", name: "Beyond Vision", url: SITE_URL }, publisher: { "@type": "Organization", name: "Beyond Vision" },
      ...(posted ? { datePublished: posted.toISOString() } : {}), about: [c.brand, c.creator], ...(c.story ? { articleBody: `${c.story.idea} ${c.story.video} ${c.story.why}` } : {}),
    },
    ...(video && posted ? [{
      "@context": "https://schema.org", "@type": "VideoObject", name: `${c.brand} x ${c.creator}`, description: c.story?.video || `${c.creator}'s TikTok for ${c.brand}.`,
      thumbnailUrl: `${SITE_URL}${shareImage(caseImage(c))}`, uploadDate: posted.toISOString(), embedUrl: `https://www.tiktok.com/player/v1/${video}`,
      interactionStatistic: { "@type": "InteractionCounter", interactionType: "https://schema.org/WatchAction", userInteractionCount: parseCount(c.metrics.views) },
    }] : []),
  ];

  return (
    <DetailFrame>
      <Link href="/case-studies" className="dp-back">← All case studies</Link>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="dp-top">
        <div>
          <div className="accent-badge" style={{ marginBottom: "1.25rem" }}>
            <span className="accent-badge-dot" />
            {c.category} campaign, {posted ? posted.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "Europe/London" }) : c.year}
          </div>
          <h1 className="title-xl" style={{ marginBottom: "1.5rem" }}>
            {c.brand} x {c.creator}
          </h1>
          <p className="cs-big"><b>{c.metrics.views}</b> views{c.platforms ? ` on ${c.platforms}` : ""}</p>
          {c.underCpm && <p className="cs-chip">Cost the brand under ${PLAN_CPM} per 1,000 views</p>}
          <div className="dp-stats" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
            {stats.map(([label, value]) => <Stat key={label} value={value} label={label} />)}
          </div>
          <p className="dp-text">
            Beyond Vision ran this campaign for {c.brand} with{" "}
            {creator ? <Link href={`/roster/${creator.id}`} className="cs-link">{c.creator}</Link> : c.creator}. We picked the creator,
            agreed the rate and managed the content from draft to posting.
          </p>
          <div className="dp-links">
            <Link href="/brief">
              <button className="btn-primary" style={{ padding: "1rem 2rem" }}>
                Run a campaign like this <ArrowUpRight size={18} />
              </button>
            </Link>
            <a href={c.tiktokUrl} target="_blank" rel="noopener noreferrer">
              <button className="btn-secondary" style={{ padding: "1rem 2rem", background: "transparent" }}>
                Watch on TikTok
              </button>
            </a>
          </div>
        </div>
        <a className="dp-media cs-media" href={c.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${c.brand} x ${c.creator} on TikTok`}>
          <img src={caseImage(c)} alt={`${c.creator} x ${c.brand} TikTok campaign`} />
          <i aria-hidden><Play size={26} fill="currentColor" /></i>
        </a>
      </div>

      {c.story && (
        <section className="cs-story">
          {([["The idea", c.story.idea], ["The video", c.story.video], ["Why it worked", c.story.why]] as const).map(([h, t]) => (
            <div key={h}><h2>{h}</h2><p>{t}</p></div>
          ))}
        </section>
      )}

      <style>{`
        .cs-big { color: var(--bv-muted); font-size: 1.25rem; font-weight: 600; line-height: 1; margin-bottom: 1.1rem; }
        .cs-big b { color: var(--accent); font-size: clamp(3.4rem, 8vw, 5.6rem); font-weight: 800; letter-spacing: -0.05em; margin-right: 0.3rem; }
        .cs-chip { display: inline-block; border: 1px solid rgba(255, 244, 87, 0.45); background: rgba(255, 244, 87, 0.06); color: var(--accent); border-radius: 999px; padding: 0.55rem 1rem; font-size: 0.92rem; font-weight: 650; }
        .cs-link { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
        .cs-media img { transition: transform 0.5s ease; }
        .cs-media:hover img { transform: scale(1.03); }
        .cs-media i { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 68px; height: 68px; border-radius: 50%; display: grid; place-items: center; background: var(--accent); color: #111; padding-left: 4px; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5); }
        .cs-story { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 4rem; border-top: 1px solid rgba(255, 255, 255, 0.12); border-bottom: 1px solid rgba(255, 255, 255, 0.12); }
        .cs-story > div { padding: 2rem 2rem 2.2rem; border-left: 1px solid rgba(255, 255, 255, 0.12); }
        .cs-story > div:first-child { padding-left: 0; border-left: 0; }
        .cs-story h2 { color: var(--accent); font-size: 1rem; font-weight: 700; margin-bottom: 0.8rem; }
        .cs-story p { color: #fff; font-size: 1.12rem; line-height: 1.55; }
        @media (max-width: 860px) {
          .cs-story { grid-template-columns: 1fr; }
          .cs-story > div, .cs-story > div:first-child { padding: 1.5rem 0; border-left: 0; }
          .cs-story > div + div { border-top: 1px solid rgba(255, 255, 255, 0.12); }
          .dp-stats { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
      `}</style>

      <section className="dp-more">
        <h2>More case studies</h2>
        <div className="dp-grid">
          {others.map((o) => (
            <MoreCard key={o.id} href={`/case-studies/${o.id}`} title={`${o.brand} x ${o.creator}`} sub={`${o.metrics.views} views, ${o.category}`} img={caseImage(o)} thumb />
          ))}
        </div>
      </section>
    </DetailFrame>
  );
}
