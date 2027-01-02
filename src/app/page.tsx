import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import Budget from "@/components/home/Budget";
import Latest from "@/components/home/Latest";
import { Forbes, ForCreators, Logos, Questions, Roster } from "@/components/home/Blocks";
import Process from "@/components/home/Process";
import Results from "@/components/home/Results";
import { homeFaqs } from "@/lib/page-faqs";
import { latestPosts } from "@/lib/reel";

export default async function Home() {
  const posts = await latestPosts();
  return (
    <>
      <Navbar />
      <main className="v">
        <Hero />
        <Logos />
        <Results />
        <Process />
        <Roster />
        <Budget />
        <Latest posts={posts} />
        <ForCreators />
        <Forbes />
        <Questions items={homeFaqs} />
      </main>
      <Footer />
    </>
  );
}
