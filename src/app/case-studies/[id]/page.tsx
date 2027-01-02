import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CaseGrid, Shelf } from "@/components/Grid";
import { shareImage, caseImage, caseStudies, creatorForCase, engagementRate, findCaseStudy, parseCount, postedOn } from "@/lib/public-pages";
import { PLAN_CPM } from "@/lib/deal-numbers";
import { pageMeta, SITE_URL } from "@/lib/seo";
import s from "./case.module.css";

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

  const when = posted ? posted.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "Europe/London" }) : c.year;
  return (
    <>
      <Navbar />
      <main className="v">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <section className={s.top}>
          <div>
            <Link href="/case-studies" className="back"><ArrowLeft size={18} /> All case studies</Link>
            <h1 className="h-xl">{c.brand} x {c.creator}</h1>
            <p className="lede">
              {c.category} campaign, {when}{c.platforms ? `, on ${c.platforms}` : ""}. We picked {creator ? <Link href={`/roster/${creator.id}`}>{c.creator}</Link> : c.creator}, agreed the rate and managed the video from draft to posting.
            </p>
            <p className={s.big}><b>{c.metrics.views}</b> views</p>
            {c.underCpm && <p className={s.cpm}>Under ${PLAN_CPM} per 1,000 views</p>}
            <dl className={s.stats}>{stats.map(([l, n]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
            <div className={s.go}>
              <Link href="/brief" className="b">Plan a campaign like this <ArrowUpRight size={18} /></Link>
              <a href={c.tiktokUrl} target="_blank" rel="noopener noreferrer" className="b line">Watch on TikTok</a>
            </div>
          </div>
          <a className={s.video} href={c.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${c.brand} x ${c.creator} on TikTok`}>
            <img src={caseImage(c)} alt={`${c.creator} x ${c.brand} TikTok campaign`} />
            <i><Play size={22} fill="currentColor" strokeWidth={0} /></i>
          </a>
        </section>
        {c.story && (
          <section className={`paper ${s.story}`}>
            {([["The idea", c.story.idea], ["The video", c.story.video], ["Why it worked", c.story.why]] as const).map(([h, t]) => <div key={h}><h2 className="h-m">{h}</h2><p>{t}</p></div>)}
          </section>
        )}
        <Shelf title="More results" more={["See them all", "/case-studies"]}><CaseGrid items={others.slice(0, 5)} /></Shelf>
      </main>
      <Footer />
    </>
  );
}
