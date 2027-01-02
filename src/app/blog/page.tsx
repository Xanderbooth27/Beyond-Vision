"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/app/admin/BlogManager";
import Footer from "@/components/Footer";
import { FORBES_ARTICLE } from "@/components/ForbesFeature";
import PageTop from "@/components/PageTop";
import { getDb } from "@/lib/firebase";
import { staticPosts } from "@/lib/blog-static";
import s from "./blog.module.css";

// Posts written into the site's code show first (and in the page Google reads);
// any from the admin's database follow.
type Item = { id: string; title: string; category: string; text: string };
const BUILT_IN: Item[] = staticPosts.map((p) => ({ id: p.id, title: p.title, category: p.category, text: p.description }));

export default function BlogHubPage() {
  const [posts, setPosts] = useState<Item[]>(BUILT_IN);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const load = async () => {
      try {
        const snap = await getDocs(query(collection(getDb(), "blog_posts"), orderBy("createdAt", "desc")));
        const more = snap.docs.map((d) => ({ id: d.id, ...d.data() } as BlogPost)).filter((d) => !BUILT_IN.some((b) => b.id === d.id));
        if (more.length) setPosts([...BUILT_IN, ...more.map((d) => ({ id: d.id || "", title: d.title, category: d.category, text: d.excerpt || "" }))]);
      } catch {
        // No database: the built-in posts are the blog.
      }
    };
    load();
  }, []);

  const categories = useMemo(() => ["All", ...new Set(posts.map((p) => p.category).filter(Boolean))], [posts]);
  const shown = category === "All" ? posts : posts.filter((p) => p.category === category);
  return (
    <>
      <main className="v">
        <PageTop title="Guides to creator campaigns" text="What creators cost, how to write a brief, and what a good result looks like. Written from our own deals.">
          <a href={FORBES_ARTICLE.url} target="_blank" rel="noopener noreferrer" className="b line">Cory on Forbes Business Council <ArrowUpRight size={18} /></a>
        </PageTop>
        <section className={s.box}>
          <div className={s.filter} role="group" aria-label="Topic">
            {categories.map((c) => <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>)}
          </div>
          <div className={s.grid}>
            {shown.map((p) => (
              <Link key={p.id} href={`/blog/${p.id}`}>
                <span>{p.category}</span>
                <h2 className="h-m">{p.title}</h2>
                <p>{p.text}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
