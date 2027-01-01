// Tells Bing (and the other IndexNow search engines) which pages changed.
// Runs after every deploy: .github/workflows/indexnow.yml. By hand:
//   node scripts/indexnow.mjs --dry     what would be sent
// The key is public on purpose: it only proves the site is ours.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const SITE = "https://www.beyondvisionagency.com";
const KEY = "7d43317f7c5048cb0563eaf165cc4d59";
const SEEN = ".indexnow.json"; // page -> what it said last time
const dry = process.argv.includes("--dry");

const get = async (url) => {
  const res = await fetch(url, { headers: { "cache-control": "no-cache" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
};
// Only the words, title and description: the code around them changes on every build.
const words = (html) => {
  const head = [...html.matchAll(/<title>[^<]*<\/title>|<meta name="description"[^>]*>/g)].join("");
  const body = html.replace(/<(script|style|template)[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  return createHash("sha1").update(head + body).digest("hex").slice(0, 12);
};

const urls = [...(await get(`${SITE}/sitemap.xml`)).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITE));
if (!urls.length) throw new Error("the sitemap is empty");
const before = existsSync(SEEN) ? JSON.parse(readFileSync(SEEN, "utf8")) : {};
const now = {};
for (let i = 0; i < urls.length; i += 8) {
  await Promise.all(urls.slice(i, i + 8).map(async (u) => {
    try { now[u] = words(await get(u)); } catch (e) { console.warn("skipped", e.message); if (before[u]) now[u] = before[u]; }
  }));
}
// Pages that went away are sent too, so they get dropped.
const changed = [...Object.keys(now).filter((u) => now[u] !== before[u]), ...Object.keys(before).filter((u) => !urls.includes(u))];
console.log(`${urls.length} pages, ${changed.length} changed`);
changed.slice(0, 80).forEach((u) => console.log(" ", u));
if (dry) process.exit(0);
if (changed.length) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: changed }),
  });
  console.log("IndexNow:", res.status, (await res.text()).slice(0, 300));
  if (!res.ok) process.exit(1); // not remembered, so the next deploy tries again
}
writeFileSync(SEEN, JSON.stringify(now));
