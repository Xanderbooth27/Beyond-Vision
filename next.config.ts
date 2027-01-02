import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Covers for "Latest posts" (src/lib/reel.ts).
  images: { remotePatterns: [new URL("https://dash.beyondvisionltd.org/api/site-latest/img/**")] },
  // Brands send a brief now (2026-12-16). Every old "contact us" link for a
  // brand lands on /brief; the query (e.g. ?talent=Depeet) comes along.
  // Photos and clips are kept by the browser for 30 days. Change a picture? Give it a new name.
  async headers() {
    return ["/drive-content/:path*", "/reel/:path*", "/just-posted/:path*"].map((source) => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] }));
  },
  async redirects() {
    return [
      // The old site's creator pages, still in Google (Search Console, 2026-12-22).
      { source: "/our-talents/prettyxboi", destination: "/roster/prettyxboi", permanent: true },
      // The old portfolio page, always empty (2027-01-01).
      { source: "/work", destination: "/case-studies", permanent: true },
      // No longer on the public roster (2027-01-02).
      { source: "/roster/:id(ceo-richie|sauceyaustin|diarra-sylla)", destination: "/roster", permanent: false },
      // Three thin pages said again what these pages say (2027-01-02).
      { source: "/what-we-do", destination: "/brands", permanent: false },
      { source: "/creators-what-we-offer", destination: "/for-creators", permanent: false },
      { source: "/creators-why-we-do-it", destination: "/for-creators", permanent: false },
      { source: "/our-talents/:path*", destination: "/roster", permanent: true },
      { source: "/contact", has: [{ type: "query", key: "type", value: "brand" }], destination: "/brief", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "service" }], destination: "/brief", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "talent" }], destination: "/brief", permanent: false },
    ];
  },
};

export default nextConfig;
