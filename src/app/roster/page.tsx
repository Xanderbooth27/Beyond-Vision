/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import { ShortlistBar, ShortlistButton } from "@/components/Shortlist";
import { CONTACT_EMAIL } from "@/lib/content-defaults";
import { creatorImage, followersOf, rosterCreators, shortCount } from "@/lib/public-pages";
import { homeMarket, pct } from "@/lib/audience";
import { creatorFacts } from "@/lib/creator-facts";
import s from "./roster.module.css";

const everyone = [...rosterCreators].sort((a, b) => followersOf(b) - followersOf(a));
const ASK = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Full creator list")}`;
const cap = (x = "") => x.charAt(0).toUpperCase() + x.slice(1);

export default function RosterPage() {
  return (
    <>
      <main className="v">
        <PageTop title="Some of the creators we work with"
          text="This is a selection. Tell us who you want to reach and we'll send a full list, with audience demographics, usual views and rates for each creator.">
          <Link href="/brief" className="b">Ask for the full list <ArrowUpRight size={18} /></Link>
          <a href={ASK} className="b line">Email us</a>
        </PageTop>
        <section className={s.wall}>
          {everyone.map((r, i) => {
            const home = homeMarket(r.id);
            return (
            <article key={r.id}>
              <Link href={`/roster/${r.id}`}>
                <span><img src={creatorImage(r)} alt={r.name} loading={i < 8 ? undefined : "lazy"} data-id={r.id} /></span>
                <b>{r.name}</b>
                {home && <strong>{pct(home.share)} {home.country} audience</strong>}
                <em>{shortCount(followersOf(r))} followers{creatorFacts[r.id]?.makes ? `. ${cap(creatorFacts[r.id].makes)}` : ""}</em>
              </Link>
              <ShortlistButton id={r.id} name={r.name} />
            </article>
            );
          })}
        </section>
        <section className={s.more}>
          <h2 className="h-l">Not seeing the right fit?</h2>
          <p className="lede">These are only some of our creators. Send us your audience and budget, and we&apos;ll put together a detailed list with demographics, insights and rates.</p>
          <div><Link href="/brief" className="b">Ask for the full list <ArrowUpRight size={18} /></Link><a href={ASK} className="b line">Email us</a></div>
        </section>
      </main>
      <Footer cta={false} />
      <ShortlistBar />
    </>
  );
}
