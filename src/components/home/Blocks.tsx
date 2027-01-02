/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FORBES_ARTICLE } from "@/components/ForbesFeature";
import { FaqJsonLd } from "@/components/Faq";
import { creatorFacts } from "@/lib/creator-facts";
import type { Faq } from "@/lib/page-faqs";
import { creatorImage, findCreator, shortCount } from "@/lib/public-pages";
import s from "./Blocks.module.css";

const LOGOS = ["prime-video", "shein", "fashion-nova", "logitech", "insta360", "halara", "nordvpn", "gfuel", "hulu", "casetify", "marvel-rivals", "bbc", "sony-music", "streamlabs", "dossier", "romwe", "universal-studios", "wondershare"];
const label = (x: string) => x.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

export function Logos() {
  return (
    <section className={s.logos} aria-label="Brands we've worked with">
      <div className="slide" style={{ ["--t" as string]: "90s" }}>
        {[0, 1].flatMap((n) => LOGOS.map((x) => <img key={`${n}-${x}`} src={`/brand-logos/${x}.png`} alt={n ? "" : label(x)} loading="lazy" />))}
      </div>
    </section>
  );
}

// Who shows in the strip, and a taller photo where the roster one has black bars.
const STRIP = ["prettyxboi", "nikeishalouise", "shafar-sjc", "joshua-nuka", "jaden-dunn", "king-quran", "ayeeshaad"];
const TALL: Record<string, string> = { nikeishalouise: "/drive-content/creators/nikeishalouise-tall.webp" };

export function Roster() {
  return (
    <section className={s.roster}>
      <div className={s.head}>
        <div>
          <h2 className="h-l">Some of the creators we work with</h2>
          <p className="lede">Tell us who you want to reach and we&apos;ll send a full list, with audience demographics, usual views and rates.</p>
        </div>
        <div className={s.ask}><Link href="/brief" className="b">Ask for the full list <ArrowUpRight size={18} /></Link><Link href="/roster" className="link">See a few of them</Link></div>
      </div>
      <div className={s.strip}>
        {STRIP.flatMap((id) => { const c = findCreator(id); return c ? [
          <Link key={id} href={`/roster/${id}`}><img src={TALL[id] || creatorImage(c)} alt={c.name} loading="lazy" /><span><b>{c.name}</b>{creatorFacts[id] ? shortCount(creatorFacts[id].followers) : c.followers} followers</span></Link>,
        ] : []; })}
      </div>
    </section>
  );
}

export function ForCreators() {
  return (
    <section className={s.creators}>
      <div className={s.photo}><img src="/drive-content/creators/prettyxboi.webp" alt="Prettyxboi, one of our creators" loading="lazy" /></div>
      <div className={s.pitch}>
        <h2 className="h-l">For creators, we run the business side</h2>
        <p className="lede">We&apos;ve paid creators more than £3M since 2022.</p>
        <ul>
          <li>We bring you brand deals and agree the rate.</li>
          <li>We check the contract and send the invoice.</li>
          <li>You&apos;re paid within 7 days of your post going live.</li>
          <li>It&apos;s free to join. We only earn when you do.</li>
        </ul>
        <Link href="/for-creators" className="b line">How it works for creators <ArrowUpRight size={18} /></Link>
      </div>
    </section>
  );
}

export function Forbes() {
  return (
    <section className={s.forbes}>
      <p>Our industry expertise, as seen in</p>
      <div className={s.press}><b>Forbes</b><span>Business<br />Council</span></div>
      <p>Sharing our expertise and insights on the future of influencer marketing.</p>
      <a href={FORBES_ARTICLE.url} target="_blank" rel="noopener noreferrer" className="b line">Read our Forbes article <ArrowUpRight size={18} /></a>
    </section>
  );
}

export function Questions({ items, title = "Common questions" }: { items: Faq[]; title?: string }) {
  return (
    <section className={s.faq}>
      <FaqJsonLd items={items} />
      <h2 className="h-l">{title}</h2>
      <div>{items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </section>
  );
}
