/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import RateCalculator from "@/components/RateCalculator";
import { Logos, Questions } from "@/components/home/Blocks";
import { creatorFaqs } from "@/lib/page-faqs";
import s from "./creators.module.css";

const JOBS: [string, string][] = [
  ["Brand deals", "We pitch you to brands, and answer the ones already in your inbox."],
  ["Rates", "We negotiate creator fees every day, so we know what your views are worth."],
  ["Contracts", "We check usage rights, exclusivity and deadlines before you sign anything."],
  ["Payment", "We send the invoice and follow it up. You're paid within 7 days of your post going live."],
];

// Their own words, already on the site since 2026.
const SAID: { who: string; id: string; quote: string }[] = [
  { who: "@ayee_shaad", id: "ayeeshaad", quote: "Beyond Vision has been loyal to me for nearly two years now and I'm more stable because of them, honest truth." },
  { who: "@prettyxboi", id: "prettyxboi", quote: "They don't just bring collabs, they bring in partnerships that last! They're amazing and are great with communication." },
];

export default function CreatorsPage() {
  const join = <Link href="/contact?type=creator" className="b">Join the roster <ArrowUpRight size={18} /></Link>;
  return (
    <>
      <main className="v">
        <PageTop title="Management for TikTok and Instagram creators" photo={{ src: "/drive-content/creators/sauceyaustin.webp", alt: "SauceyAustin", note: "SauceyAustin, on our roster" }}
          text="You make the videos. We bring the brand deals, agree the rate, check the contract and make sure you get paid.">
          {join}
          <Link href="#rates" className="b line">What should I charge?</Link>
        </PageTop>
        <Logos />
        <section className={s.jobs}>
          <h2 className="h-l">What we take off your hands</h2>
          <dl>{JOBS.map(([h, t]) => <div key={h}><dt className="h-m">{h}</dt><dd>{t}</dd></div>)}</dl>
        </section>
        <section id="rates" className={`paper ${s.rates}`}>
          <h2 className="h-l">What should you charge?</h2>
          <p className="lede">Two numbers, and you have a starting point for any brand deal.</p>
          <RateCalculator />
        </section>
        <section className={s.said}>
          {SAID.map((x) => (
            <figure key={x.who}>
              <blockquote className="h-m">{x.quote}</blockquote>
              <figcaption><img src={`/drive-content/creators/${x.id}.webp`} alt="" loading="lazy" />{x.who}</figcaption>
            </figure>
          ))}
        </section>
        <Questions items={creatorFaqs} title="What creators ask us" />
        <section className={s.last}><h2 className="h-l">Show us your page</h2><p className="lede">Eight short questions. We look at every page ourselves before we reply.</p>{join}</section>
      </main>
      <Footer cta={false} />
    </>
  );
}
