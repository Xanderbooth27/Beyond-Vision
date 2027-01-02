import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import { PostCard, Posts, Shelf } from "@/components/Grid";
import { linkedCampaigns, sortCampaignsByRecency } from "@/lib/campaign-archive";
import { justPosted, latestPosts } from "@/lib/reel";

export default async function RecentCampaignsPage() {
  const latest = await latestPosts();
  // Ones that have dropped off the feed stay on this page.
  const newest = [...latest, ...justPosted.filter((p) => !latest.some((l) => l.tiktok === p.tiktok))];
  const shown = new Set(newest.map((p) => p.tiktok));
  const older = sortCampaignsByRecency(linkedCampaigns()).filter((c) => !shown.has(c.postUrl?.match(/video\/(\d+)/)?.[1] || ""));
  return (
    <>
      <main className="v">
        <PageTop title="Recent campaigns" text="The newest videos our creators have made for brands. Each one opens on TikTok.">
          <Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link>
        </PageTop>
        <Shelf title="Newest" more={["Most watched", "/case-studies"]}>
          <Posts>{newest.map((p) => <PostCard key={p.id} out href={`https://www.tiktok.com/@${p.handle}/video/${p.tiktok}`} img={p.poster} title={p.brand} sub={`${p.creator}, ${p.date}`} stat={p.views} />)}</Posts>
        </Shelf>
        {older.length > 0 && (
          <Shelf title="Earlier in 2026">
            <Posts>{older.map((c) => <PostCard key={c.id} out href={c.postUrl!} img={c.thumbnail} title={c.brand} sub={`${c.creator}, ${c.month}`} stat={c.stats?.views} />)}</Posts>
          </Shelf>
        )}
      </main>
      <Footer />
    </>
  );
}
