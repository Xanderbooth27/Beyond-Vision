import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Brands send a brief now (2026-12-16). Every old "contact us" link for a
  // brand lands on /brief; the query (e.g. ?talent=Depeet) comes along.
  async redirects() {
    return [
      { source: "/contact", has: [{ type: "query", key: "type", value: "brand" }], destination: "/brief", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "service" }], destination: "/brief", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "talent" }], destination: "/brief", permanent: false },
    ];
  },
};

export default nextConfig;
