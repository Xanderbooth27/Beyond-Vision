import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/recent-campaigns", "Selected Creator Campaigns", "Some of the brand campaigns Beyond Vision has run with TikTok and Instagram creators.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
