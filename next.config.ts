import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Brands send a brief now (2026-12-16). Every old "contact us" link for a
  // brand lands on /brief; the query (e.g. ?talent=Depeet) comes along.
  // Photos and clips are kept by the browser for 30 days. Change a picture? Give it a new name.
  async headers() {
    return ["/drive-content/:path*", "/hero-clips/:path*"].map((source) => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] }));
  },
  async redirects() {
    return [
      // The old site's creator pages, still in Google (Search Console, 2026-12-22).
      { source: "/our-talents/prettyxboi", destination: "/roster/prettyxboi", permanent: true },
      // The old portfolio page, always empty (2027-01-01).
      { source: "/work", destination: "/case-studies", permanent: true },
      { source: "/our-talents/:path*", destination: "/roster", permanent: true },
      { source: "/contact", has: [{ type: "query", key: "type", value: "brand" }], destination: "/brief", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "service" }], destination: "/brief", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "talent" }], destination: "/brief", permanent: false },
    ];
  },
};

export default nextConfig;
