import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/brief",
  "Send a brief",
  "Tell Beyond Vision who you want to reach, when, and your budget. We come back with TikTok and Instagram creators, their rates and their availability."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
