import { caseTotals as T } from "@/lib/public-pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/case-studies", `${T.count} Influencer Marketing Case Studies With Real Numbers`, `${T.count} TikTok influencer campaigns with the real views, likes and engagement rate for each, up to ${T.best} views. See the idea behind each one and why it worked.`);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
