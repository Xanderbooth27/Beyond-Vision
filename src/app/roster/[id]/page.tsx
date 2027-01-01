import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { DetailFrame, MoreCard, Stat } from "@/components/DetailPage";
import { FaqList } from "@/components/Faq";
import { ShortlistBar, ShortlistButton } from "@/components/Shortlist";
import { CHECKED, creatorFacts } from "@/lib/creator-facts";
import { shareImage, caseImage, casesForCreator, creatorImage, creatorQuestions, findCreator, postsForCreator, rosterCreators, shortCount } from "@/lib/public-pages";
import { pageMeta, SITE_URL } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return rosterCreators.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const r = findCreator((await params).id);
  if (!r) return {};
  const f = creatorFacts[r.id];
  const m = pageMeta(
    `/roster/${r.id}`,
    f ? `${r.name} on TikTok: Who They Are, Followers and Bookings` : `${r.name}: Who They Are and Bookings`,
    f
      ? `${r.name} (@${f.handle}) has ${shortCount(f.followers)} TikTok followers and ${shortCount(f.likes)} likes. Official accounts, brand videos and how to book ${r.name}.`
      : `${r.name} has ${r.followers} followers. Find their official ${[r.tiktokUrl && "TikTok", r.instagramUrl && "Instagram"].filter(Boolean).join(" and ") || "social"} pages, see brand campaigns they have done, and book them through their management.`,
    true,
  );
  // Link previews and Google Images show this page's own picture, not the logo.
  return { ...m, openGraph: { ...m.openGraph, images: [{ url: shareImage(creatorImage(r)), alt: r.name }] }, twitter: { ...m.twitter, images: [creatorImage(r)] } };
}

export default async function CreatorPage({ params }: { params: Promise<{ id: string }> }) {
  const r = findCreator((await params).id);
  if (!r) notFound();
  const img = creatorImage(r);
  const cases = casesForCreator(r);
  const others = rosterCreators.filter((o) => o.id !== r.id);
  const f = creatorFacts[r.id];
  const posts = postsForCreator(r);
  const followers = f ? shortCount(f.followers) : r.followers;
  const platforms = [r.tiktokUrl && "TikTok", r.instagramUrl && "Instagram"].filter(Boolean).join(" and ") || "social";

  // Tells Google this is the page about this person, and which socials are theirs.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateModified: CHECKED,
    mainEntity: {
      "@type": "Person",
      name: r.name,
      ...(f ? { alternateName: `@${f.handle}`, interactionStatistic: [["FollowAction", f.followers], ["LikeAction", f.likes]].map(([type, n]) => ({ "@type": "InteractionCounter", interactionType: `https://schema.org/${type}`, userInteractionCount: n })) } : {}),
      url: `${SITE_URL}/roster/${r.id}`,
      ...(img ? { image: `${SITE_URL}${img}` } : {}),
      sameAs: [r.tiktokUrl, r.instagramUrl].filter(Boolean).map((u) => String(u).split("?")[0]),
    },
  };

  return (
    <DetailFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/roster" className="dp-back">← All creators</Link>
      <div className="dp-top">
        <div>
          <div className="accent-badge" style={{ marginBottom: "1.25rem" }}>
            <span className="accent-badge-dot" />
            Beyond Vision roster
          </div>
          <h1 className="title-xl" style={{ marginBottom: "1.25rem" }}>{r.name}</h1>
          <p className="dp-text">
            {r.name} is {f?.makes ? `${/^[aeiou]/.test(f.makes) ? "an" : "a"} ${f.makes}` : `a ${platforms}`} creator
            {f?.from ? ` from ${f.from}` : ""} with {followers} {f ? "TikTok " : ""}followers{f ? ` and ${shortCount(f.likes)} likes` : ""}.
            Brands book {r.name} through Beyond Vision: we handle the brief, the rate and the content.
          </p>
          <div className="dp-stats" style={{ gridTemplateColumns: `repeat(${f ? 3 : 1}, minmax(0, 1fr))`, maxWidth: f ? 520 : 220 }}>
            <Stat value={followers} label={f ? "TikTok followers" : "Followers"} />
            {f && <Stat value={shortCount(f.likes)} label="Likes" />}
            {f && <Stat value={f.videos.toLocaleString("en-US")} label="Videos" />}
          </div>
          <div className="dp-links">
            <Link href={`/brief?creators=${r.id}`}>
              <button className="btn-primary" style={{ padding: "1rem 2rem" }}>
                Book {r.name} <ArrowUpRight size={18} />
              </button>
            </Link>
            <ShortlistButton id={r.id} name={r.name} full />
            {r.tiktokUrl && (
              <a href={r.tiktokUrl} target="_blank" rel="noopener noreferrer">
                <button className="btn-secondary" style={{ padding: "1rem 2rem", background: "transparent" }}>TikTok</button>
              </a>
            )}
            {r.instagramUrl && (
              <a href={r.instagramUrl} target="_blank" rel="noopener noreferrer">
                <button className="btn-secondary" style={{ padding: "1rem 2rem", background: "transparent" }}>Instagram</button>
              </a>
            )}
          </div>
        </div>
        {img && (
          <div className="dp-media">
            <img src={img} alt={`${r.name}, ${platforms} creator`} />
          </div>
        )}
      </div>

      {cases.length + posts.length > 0 && (
        <section className="dp-more">
          <h2>Brand videos by {r.name}</h2>
          <div className="dp-grid">
            {cases.map((c) => (
              <MoreCard key={c.id} href={`/case-studies/${c.id}`} title={`${c.brand} x ${c.creator}`} sub={`${c.metrics.views} views`} img={caseImage(c)} thumb />
            ))}
            {posts.map((c) => (
              <MoreCard key={c.id} href={c.postUrl || "/recent-campaigns"} title={`${c.brand} x ${c.creator}`} sub={c.stats ? `${c.stats.views} views` : c.year} img={c.thumbnail} thumb />
            ))}
          </div>
        </section>
      )}

      <section className="dp-more">
        <h2>Questions about {r.name}</h2>
        <FaqList items={creatorQuestions(r)} />
      </section>

      <section className="dp-more">
        <h2>More creators</h2>
        <div className="dp-grid">
          {others.map((o) => (
            <MoreCard key={o.id} href={`/roster/${o.id}`} title={o.name} sub={creatorFacts[o.id] ? `${shortCount(creatorFacts[o.id].followers)} on TikTok` : `${o.followers} followers`} img={creatorImage(o)} />
          ))}
        </div>
      </section>
      <ShortlistBar />
    </DetailFrame>
  );
}
