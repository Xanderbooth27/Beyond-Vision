import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import Budget from "@/components/home/Budget";
import Latest from "@/components/home/Latest";
import { Forbes, ForCreators, Logos, Questions, Roster } from "@/components/home/Blocks";
import Process from "@/components/home/Process";
import Results from "@/components/home/Results";
import { homeFaqs } from "@/lib/page-faqs";
import { rosterTotals } from "@/lib/public-pages";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="v">
        <Hero />
        <Logos />
        <Results />
        <Process />
        <Roster {...rosterTotals} />
        <Budget />
        <Latest />
        <ForCreators />
        <Forbes />
        <Questions items={homeFaqs} />
      </main>
      <Footer />
    </>
  );
}
