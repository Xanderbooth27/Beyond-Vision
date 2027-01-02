/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import { ShortlistBar, ShortlistButton } from "@/components/Shortlist";
import { creatorImage, followersOf, rosterCreators, rosterTotals, shortCount } from "@/lib/public-pages";
import { homeMarket, pct } from "@/lib/audience";
import { creatorFacts } from "@/lib/creator-facts";
import s from "./roster.module.css";

const everyone = [...rosterCreators].sort((a, b) => followersOf(b) - followersOf(a));
const cap = (x = "") => x.charAt(0).toUpperCase() + x.slice(1);

export default function RosterPage() {
  return (
    <>
      <main className="v">
        <PageTop title={`${rosterTotals.count} creators, ${rosterTotals.total} followers`}
          text="Add anyone you like to a shortlist and send it with your brief. We'll check their dates and come back with rates.">
          <Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link>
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
      </main>
      <Footer />
      <ShortlistBar />
    </>
  );
}
