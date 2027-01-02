// The newest posts, on the homepage and /recent-campaigns. Views are the dashboard's Results page totals
// (every platform a video went up on), read 2027-01-02.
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
