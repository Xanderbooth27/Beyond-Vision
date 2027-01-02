import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import Budget from "@/components/home/Budget";
import { Logos, Questions, Roster } from "@/components/home/Blocks";
import Process from "@/components/home/Process";
import Results from "@/components/home/Results";
import { brandFaqs } from "@/lib/page-faqs";
import { rosterTotals } from "@/lib/public-pages";

export default function BrandsPage() {
  return (
    <>
      <main className="v">
        <PageTop title="Influencer campaigns, handled from brief to report" photo={{ src: "/reel/darryring-sandiec-720.webp", alt: "Sandie Cameron filming for DarryRing", note: "Sandie Cameron for DarryRing", tall: true }}
          text="We find the creators, agree the rates, manage every draft and send you the results. Most campaigns go live in two to four weeks.">
          <Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link>
          <Link href="/case-studies" className="b line">See results</Link>
        </PageTop>
        <Logos />
        <Process />
        <Results count={6} />
        <Budget />
        <Roster {...rosterTotals} />
        <Questions items={brandFaqs} title="What brands ask us" />
      </main>
      <Footer />
    </>
  );
}
