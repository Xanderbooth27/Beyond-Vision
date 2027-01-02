import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import { Forbes, Logos } from "@/components/home/Blocks";
import Results from "@/components/home/Results";
import s from "./about.module.css";

export default function AboutPage() {
  return (
    <>
      <main className="v">
        <PageTop title="The agency for creators and the brands that hire them"
          text="Beyond Vision manages TikTok and Instagram creators, and runs campaigns for brands across the US and UK. We've been doing it since March 2022.">
          <Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link>
          <Link href="/contact?type=creator" className="b line">Join as a creator</Link>
        </PageTop>
        <Logos />
        <section className={`paper ${s.belief}`}>
          <h2 className="h-l">We&apos;ve paid creators more than £3M since 2022</h2>
          <div>
            <p>For brands, that means we know what a fair rate is. We pick creators by the views their recent videos get and who watches them, not by follower count.</p>
            <p>For creators, it means someone else runs the business side: finding deals, agreeing rates, checking contracts and making sure you&apos;re paid.</p>
          </div>
        </section>
        <Results count={5} />
        <Forbes />
      </main>
      <Footer />
    </>
  );
}
