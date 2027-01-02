import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import AudienceSection from "@/components/AudienceSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { PostCard, Posts, Shelf } from "@/components/Grid";
import { Questions } from "@/components/home/Blocks";
import { ShortlistBar, ShortlistButton } from "@/components/Shortlist";
import SocialButton from "@/components/SocialButton";
import { CHECKED, creatorFacts } from "@/lib/creator-facts";
import { shareImage, caseImage, casesForCreator, creatorImage, creatorQuestions, findCreator, followersOf, postsForCreator, rosterCreators, shortCount } from "@/lib/public-pages";
import { pageMeta, SITE_URL } from "@/lib/seo";
import s from "./creator.module.css";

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

  const numbers: [string, string][] = f ? [[shortCount(f.followers), "TikTok followers"], [shortCount(f.likes), "Likes"], [f.videos.toLocaleString("en-US"), "Videos"]] : [[r.followers, "Followers"]];
  return (
    <>
      <Navbar />
      <main className="v">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <section className={s.top}>
          {img && <div className={s.photo}><img src={img} alt={`${r.name}, ${platforms} creator`} /></div>}
          <div>
            <Link href="/roster" className="back"><ArrowLeft size={18} /> All creators</Link>
            <h1 className="h-xl">{r.name}</h1>
            <p className="lede">
              {r.name} is {f?.makes ? `${/^[aeiou]/.test(f.makes) ? "an" : "a"} ${f.makes}` : `a ${platforms}`} creator{f?.from ? ` from ${f.from}` : ""}. Brands book {r.name} through Beyond Vision: we handle the brief, the rate and the content.
            </p>
            <dl className={s.nums}>{numbers.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
            <div className={s.go}>
              <Link href={`/brief?creators=${r.id}`} className="b">Book {r.name} <ArrowUpRight size={18} /></Link>
              <ShortlistButton id={r.id} name={r.name} full />
            </div>
            {(r.tiktokUrl || r.instagramUrl) && (
              <div className={s.social}>
                {r.tiktokUrl && <SocialButton kind="TikTok" url={r.tiktokUrl} />}
                {r.instagramUrl && <SocialButton kind="Instagram" url={r.instagramUrl} />}
              </div>
            )}
          </div>
        </section>

        <AudienceSection id={r.id} name={r.name} />

        {cases.length + posts.length > 0 && (
          <Shelf title={`Brand videos by ${r.name}`}>
            <Posts>
              {cases.map((c) => <PostCard key={c.id} href={`/case-studies/${c.id}`} img={caseImage(c)} title={c.brand} sub={c.year} stat={c.metrics.views} />)}
              {posts.map((c) => <PostCard key={c.id} out href={c.postUrl || "/recent-campaigns"} img={c.thumbnail} title={c.brand} sub={`${c.month} ${c.year}`} stat={c.stats?.views} />)}
            </Posts>
          </Shelf>
        )}
        <Questions items={creatorQuestions(r)} title={`About ${r.name}`} />
        <section className={s.more}>
          <h2 className="h-l">More creators</h2>
          <div className={s.row}>{others.map((o) => <Link key={o.id} href={`/roster/${o.id}`}><span><img src={creatorImage(o)} alt="" loading="lazy" /></span><b>{o.name}</b><em>{shortCount(followersOf(o))} followers</em></Link>)}</div>
        </section>
      </main>
      <Footer />
      <ShortlistBar />
    </>
  );
}
