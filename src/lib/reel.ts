// The newest posts, on the homepage and /recent-campaigns. They come from the dashboard's Results page by
// themselves (latestPosts below). The list here is the backup, and gives creators' names as we write them.
export type ReelItem = {
  id: string;
  creator: string;
  brand: string;
  views?: string;
  date?: string;
  /** TikTok video id: where a tap goes. */
  tiktok: string;
  handle: string;
  poster: string;
};

const posted = (handle: string) => `/just-posted/${handle}.webp`;

/** Newest first. A video only shows its views once it has 10K. */
export const justPosted: ReelItem[] = [
  { id: "jp-dola", creator: "AfroSamuraiT", brand: "Dola AI", date: "23 Dec", handle: "afrosamuraitt", tiktok: "7722421394503470358", poster: posted("afrosamuraitt") },
  { id: "jp-candylavie", creator: "Sarasheehan", brand: "CandyLaVie", date: "22 Dec", handle: "sarasheehan", tiktok: "7721927344692268318", poster: posted("sarasheehan") },
  { id: "jp-temu-hettie", creator: "Hettie", brand: "Temu", date: "5 Dec", views: "24K", handle: "hettiespaghetti", tiktok: "7715897509863771414", poster: posted("hettiespaghetti") },
  { id: "jp-looply", creator: "Lilah.nyc", brand: "Looply", date: "3 Dec", views: "90K", handle: "lilah.nyc1", tiktok: "7715193857100483871", poster: posted("lilah.nyc1") },
  { id: "jp-shein", creator: "Isistkeyah", brand: "Shein", date: "27 Nov", views: "87K", handle: "isistkeyah", tiktok: "7712991477336509709", poster: posted("isistkeyah") },
  { id: "jp-temu-inmiahwe", creator: "Inmiahwe.trust", brand: "Temu", date: "25 Nov", views: "101K", handle: "inmiahwe.trust", tiktok: "7711893352874216717", poster: posted("inmiahwe.trust") },
  { id: "jp-temu-rodrivals", creator: "RodRivals", brand: "Temu", date: "11 Nov", views: "22K", handle: "rodrivals", tiktok: "7707052549181852959", poster: posted("rodrivals") },
  { id: "jp-darryring-sandie", creator: "Sandie Cameron", brand: "DarryRing", date: "9 Nov", views: "251K", handle: "sandiecameron", tiktok: "7706261432026909982", poster: posted("sandiecameron") },
  { id: "jp-temu-baysolive", creator: "Baysolive", brand: "Temu", date: "5 Nov", views: "59K", handle: "baysolive", tiktok: "7704764874051570958", poster: posted("baysolive") },
  { id: "jp-darryring-ayeeshaad", creator: "AyeeShaad", brand: "DarryRing", date: "23 Oct", views: "36K", handle: "ayee_shaad", tiktok: "7699694133870464270", poster: posted("ayee_shaad") },
  { id: "jp-aliexpress", creator: "Africanamericanfam", brand: "AliExpress", date: "14 Oct", views: "253K", handle: "africanamericanfam", tiktok: "7696405360508210453", poster: posted("africanamericanfam") },
];

const FEED = process.env.LATEST_ENDPOINT || "https://dash.beyondvisionltd.org/api/site-latest";
type FeedPost = { id: string; brand: string; creator: string; handle: string; views: number; postedAt: string; cover: string };

const short = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M` : `${Math.round(n / 1e3)}K`);
/** Our server keeps a small copy of each cover, so the page doesn't wait on the dashboard. */
const cover = (file: string) => {
  const url = `${FEED}/img/${encodeURIComponent(file)}`;
  return url.startsWith("https:") ? `/_next/image?url=${encodeURIComponent(url)}&w=640&q=75` : url;
};

/** Newest first, read again every 30 minutes. Anything wrong with the feed and the list above shows instead. */
export async function latestPosts(): Promise<ReelItem[]> {
  try {
    const res = await fetch(FEED, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return justPosted;
    const { posts } = (await res.json()) as { posts: FeedPost[] };
    const fresh = posts.filter((p) => /^\d+$/.test(p.id) && /^[\w.]+$/.test(p.handle)).map((p): ReelItem => {
      const known = justPosted.find((k) => k.tiktok === p.id);
      return {
        id: `jp-${p.id}`,
        creator: justPosted.find((k) => k.handle === p.handle)?.creator || p.creator,
        brand: p.brand,
        views: p.views >= 1e4 ? short(p.views) : undefined,
        date: new Date(p.postedAt).toLocaleDateString("en-GB", { timeZone: "Europe/London", day: "numeric", month: "short" }),
        tiktok: p.id,
        handle: p.handle,
        poster: known?.poster || cover(p.cover),
      };
    });
    return fresh.length >= 6 ? fresh : justPosted;
  } catch {
    return justPosted;
  }
}
