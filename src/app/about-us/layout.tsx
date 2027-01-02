import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/about-us", "About Us: Creator Management Agency, US and UK", "Beyond Vision is a creator management agency working across the US and UK, connecting brands with TikTok and Instagram creators. See how we work.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
