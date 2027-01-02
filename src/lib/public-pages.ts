// One page per case study and per roster creator, for Google (2026-11-18).
// Built from the same data the Case studies and Roster pages show.
import { linkedCampaigns } from "@/lib/campaign-archive";
import { CHECKED, creatorFacts } from "@/lib/creator-facts";
import { FEE_MEDIAN, usd } from "@/lib/deal-numbers";
import { driveCaseStudies, driveCreators, driveThumbnailUrl, type DriveCaseStudy, type DriveCreator } from "@/lib/drive-content";

const norm = (s = "") => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
const tiktokHandle = (url = "") => (url.match(/tiktok\.com\/@([^/?]+)/i)?.[1] || "").toLowerCase();

// The roster has one creator listed twice (realglorious). Keep the first.
export const rosterCreators: DriveCreator[] = driveCreators.filter((c, i, all) => {
  const key = tiktokHandle(c.tiktokUrl) || norm(c.name);
  return all.findIndex((o) => (tiktokHandle(o.tiktokUrl) || norm(o.name)) === key) === i;
});

export const caseStudies: DriveCaseStudy[] = driveCaseStudies;

export function findCaseStudy(id: string) {
  return caseStudies.find((c) => c.id === id);
}

export function findCreator(id: string) {
  return rosterCreators.find((c) => c.id === id);
}

export function creatorForCase(c: DriveCaseStudy) {
  const handle = tiktokHandle(c.tiktokUrl);
  return rosterCreators.find((r) => norm(r.name) === norm(c.creator) || (handle && tiktokHandle(r.tiktokUrl) === handle));
}

export function casesForCreator(r: DriveCreator) {
  return caseStudies.filter((c) => creatorForCase(c)?.id === r.id);
}

export function creatorImage(r: DriveCreator) {
  return driveThumbnailUrl(r.driveFileId, 1200); // every creator has a photo in public/drive-content/creators
}

export function caseImage(c: DriveCaseStudy) {
  return driveThumbnailUrl(c.driveFileId);
}

// "6.7M" -> 6700000
export function parseCount(s = ""): number {
  const m = s.replace(/,/g, "").match(/([\d.]+)\s*([KkMm]?)/);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  return m[2].toLowerCase() === "m" ? n * 1e6 : m[2].toLowerCase() === "k" ? n * 1e3 : n;
}

// Likes + comments over views, one decimal place. Null when views are unknown.
export function engagementRate(c: DriveCaseStudy): string | null {
  const views = parseCount(c.metrics.views);
  if (!views) return null;
  const rate = ((parseCount(c.metrics.likes) + parseCount(c.metrics.comments)) / views) * 100;
  return rate.toFixed(1);
}

// Totals across the case studies, worked out so the copy is never out of date.
const mid = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const caseViews = caseStudies.map((c) => parseCount(c.metrics.views));
const caseRates = caseStudies.map((c) => Number(engagementRate(c)));
export const caseTotals = {
  count: caseStudies.length,
  views: `${Math.round(caseViews.reduce((a, b) => a + b, 0) / 1e6)}M`,
  median: `${(mid(caseViews) / 1e6).toFixed(1).replace(/\.0$/, "")}M`,
  best: `${Math.max(...caseViews) / 1e6}M`,
  rate: `${mid(caseRates).toFixed(1).replace(/\.0$/, "")}%`,
  rateLow: `${Math.min(...caseRates)}%`,
  rateHigh: `${Math.max(...caseRates)}%`,
};
export const caseSummary = `${caseTotals.count} campaigns we ran for brands, with the real numbers for each. Together they reached about ${caseTotals.views} views. The median video got ${caseTotals.median} views and a ${caseTotals.rate} engagement rate.`;

/** When a TikTok went up: its id starts with the time. Null for short links. */
export function postedOn(c: DriveCaseStudy): Date | null {
  const id = c.tiktokUrl.match(/video\/(\d{17,20})/)?.[1];
  return id ? new Date(Number(BigInt(id) >> BigInt(32)) * 1000) : null;
}

/** The picture in a link preview: the PNG, since some apps do not show WebP. */
export const shareImage = (url: string) => url.replace(/\.webp$/, ".png");

/** "845K", "3.2M", "211.7M" */
export const shortCount = (n: number) =>
  n >= 999500 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n);

/** Their brand videos that are not already a case study. */
export function postsForCreator(r: DriveCreator) {
  const handle = tiktokHandle(r.tiktokUrl);
  const done = new Set(casesForCreator(r).map((c) => norm(c.brand)));
  return linkedCampaigns().filter((c) => (norm(c.creator) === norm(r.name) || (handle && tiktokHandle(c.postUrl) === handle)) && !done.has(norm(c.brand)));
}

const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}` : xs[0] || "");

/** What people search about a creator, answered from public numbers and our own campaigns. */
export function creatorQuestions(r: DriveCreator): { q: string; a: string }[] {
  const f = creatorFacts[r.id];
  const ig = (r.instagramUrl || "").match(/instagram\.com\/([^/?]+)/i)?.[1];
  const when = new Date(`${CHECKED}T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const brands = [...new Set([...casesForCreator(r).map((c) => c.brand), ...postsForCreator(r).map((c) => c.brand)])];
  const kind = f?.makes ? `${/^[aeiou]/.test(f.makes) ? "an" : "a"} ${f.makes} creator` : "a content creator";
  return [
    { q: `Who is ${r.name}?`, a: `${r.name} is ${kind}${f?.from ? ` from ${f.from}` : ""}${f ? `, known on TikTok as @${f.handle}, with ${shortCount(f.followers)} followers and ${shortCount(f.likes)} likes` : ""}. Brands can book ${r.name} through Beyond Vision.` },
    ...(f ? [{ q: `How many followers does ${r.name} have on TikTok?`, a: `${f.followers.toLocaleString("en-US")} followers and ${f.likes.toLocaleString("en-US")} likes across ${f.videos.toLocaleString("en-US")} videos, as of ${when}.` }] : []),
    ...(f || ig ? [{ q: `What are ${r.name}'s official accounts?`, a: `${[f && `TikTok: @${f.handle}`, ig && `Instagram: @${ig}`].filter(Boolean).join(". ")}.` }] : []),
    ...(brands.length ? [{ q: `Which brands has ${r.name} worked with?`, a: `With Beyond Vision, ${r.name} has made videos for ${list(brands)}.` }] : []),
    { q: `How do I book ${r.name} for a brand deal?`, a: `Send Beyond Vision a short brief with your product, dates and budget. We reply with the rate and when ${r.name} can post. Across all our deals the median creator fee is ${usd(FEE_MEDIAN)}, and the price depends on views, the number of videos and how you want to use them.` },
  ];
}

/** Followers of one creator: the checked TikTok number when we have it. */
export const followersOf = (r: DriveCreator) => creatorFacts[r.id]?.followers ?? parseCount(r.followers);
export const rosterTotals = { count: rosterCreators.length, total: `${Math.floor(rosterCreators.reduce((n, r) => n + followersOf(r), 0) / 1e6)}M` };
