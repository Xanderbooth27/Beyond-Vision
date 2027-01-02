import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import { Forbes, Logos } from "@/components/home/Blocks";
import Results from "@/components/home/Results";
import s from "./about.module.css";

// Put a photo in public/team and its path here and it shows above the name.
const TEAM: { name: string; role: string; does: string; photo?: string }[] = [
  { name: "Cory Hodkinson", role: "Founder and CEO", does: "Started Beyond Vision in March 2022 and writes for Forbes Business Council." },
  { name: "Xander Booth", role: "Director and COO", does: "Looks after campaigns, creators and payments day to day." },
];

export default function AboutPage() {
  return (
    <>
      <main className="v">
        <PageTop title="A UK agency for creators and the brands that hire them"
          text="Beyond Vision manages TikTok and Instagram creators, and runs campaigns for brands in the UK and the US. We've been doing it since March 2022.">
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
        <section className={s.team}>
          <h2 className="h-l">Who you&apos;ll deal with</h2>
          <div>
            {TEAM.map((t) => (
              <article key={t.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {t.photo && <img src={t.photo} alt={t.name} />}
                <h3 className="h-m">{t.name}</h3><p className={s.role}>{t.role}</p><p>{t.does}</p>
              </article>
            ))}
          </div>
        </section>
        <Results count={5} />
        <Forbes />
      </main>
      <Footer />
    </>
  );
}
