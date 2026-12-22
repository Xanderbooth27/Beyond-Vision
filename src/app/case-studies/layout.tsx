import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/case-studies", "10 Influencer Marketing Case Studies With Real Numbers", "Ten TikTok influencer campaigns with the real views, likes and engagement rate for each, from 250K to 11M views. See what worked and what it had in common.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
