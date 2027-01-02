import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DetailFrame, MoreCard } from "@/components/DetailPage";
import PostBody from "@/components/PostBody";
import { findStaticPost, staticPosts } from "@/lib/blog-static";
import { pageMeta, SITE_URL } from "@/lib/seo";
import BlogPostClient from "./BlogPostClient";

// The posts written into the site are built ahead of time; any other id is an
// older post from the admin's database and loads in the browser as before.
export function generateStaticParams() {
  return staticPosts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = findStaticPost((await params).id);
  if (!p) return {};
  const m = pageMeta(`/blog/${p.id}`, p.seoTitle, p.description);
  return { ...m, title: { absolute: p.seoTitle }, openGraph: { ...m.openGraph, type: "article", title: p.seoTitle, images: [{ url: p.cover, width: 1200, height: 900, alt: p.title }] } };
}

const longDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const p = findStaticPost((await params).id);
  if (!p) return <BlogPostClient />;
  const others = staticPosts.filter((o) => o.id !== p.id);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    image: p.cover,
    author: { "@type": "Organization", name: "Beyond Vision" },
    publisher: { "@type": "Organization", name: "Beyond Vision", logo: `${SITE_URL}/logo_main.jpg` },
    mainEntityOfPage: `${SITE_URL}/blog/${p.id}`,
  };

  // Shows "Blog > post title" under our Google result.
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 2, name: p.title, item: `${SITE_URL}/blog/${p.id}` },
    ],
  };

  return (
    <DetailFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, crumbs]) }} />
      <Link href="/blog" className="back"><ArrowLeft size={18} /> All posts</Link>
      <article>
        <h1>{p.title}</h1>
        <p className="post-meta">Beyond Vision, {p.updated ? `updated ${longDate(p.updated)}` : longDate(p.date)}</p>
        <PostBody body={p.body} />
        <div className="dp-links">
          <Link href={p.category === "For creators" ? "/contact?type=creator" : "/brief"} className="b">{p.category === "For creators" ? "Apply to join" : "Plan a campaign"} <ArrowUpRight size={18} /></Link>
        </div>
      </article>

      <section className="dp-more">
        <h2>More from the blog</h2>
        <div className="dp-grid">
          {others.map((o) => (
            <MoreCard key={o.id} href={`/blog/${o.id}`} title={o.title} sub={o.category} />
          ))}
        </div>
      </section>
    </DetailFrame>
  );
}
