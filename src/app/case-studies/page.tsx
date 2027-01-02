import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import { CaseGrid, Shelf } from "@/components/Grid";
import { Questions } from "@/components/home/Blocks";
import { caseStudyFaqs } from "@/lib/page-faqs";
import { caseTotals } from "@/lib/public-pages";

export default function CaseStudiesPage() {
  return (
    <>
      <main className="v">
        <PageTop title={`${caseTotals.count} campaigns, ${caseTotals.views} views`}
          text={`The median video got ${caseTotals.median} views and a ${caseTotals.rate} engagement rate. Each one links to the original post.`}>
          <Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link>
        </PageTop>
        <Shelf title="Most watched" more={["See newer posts", "/recent-campaigns"]}><CaseGrid /></Shelf>
        <Questions items={caseStudyFaqs} title="About these numbers" />
      </main>
      <Footer />
    </>
  );
}
