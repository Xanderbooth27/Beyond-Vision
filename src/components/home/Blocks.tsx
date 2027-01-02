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

const STRIP = ["diarra-sylla", "prettyxboi", "sauceyaustin", "shafar-sjc", "joshua-nuka", "jaden-dunn", "ayeeshaad"];

export function Roster({ total, count }: { total: string; count: number }) {
  return (
    <section className={s.roster}>
      <div className={s.head}>
        <h2 className="h-l">{count} creators with {total} followers between them</h2>
        <Link href="/roster" className="link">See the roster <ArrowUpRight size={18} /></Link>
      </div>
      <div className={s.strip}>
        {STRIP.flatMap((id) => { const c = findCreator(id); return c ? [
          <Link key={id} href={`/roster/${id}`}><img src={creatorImage(c)} alt={c.name} loading="lazy" /><span><b>{c.name}</b>{creatorFacts[id] ? shortCount(creatorFacts[id].followers) : c.followers} followers</span></Link>,
        ] : []; })}
      </div>
    </section>
  );
}

export function ForCreators() {
  return (
    <section className={s.creators}>
      <div className={s.photo}><img src="/drive-content/creators/diarra-sylla.webp" alt="Diarra Sylla, one of our creators" loading="lazy" /></div>
      <div className={s.pitch}>
        <h2 className="h-l">For creators, we run the business side</h2>
        <ul>
          <li>We bring you brand deals and agree the rate.</li>
          <li>We check the contract and send the invoice.</li>
          <li>You&apos;re paid within 7 days of your post going live.</li>
          <li>It&apos;s free to join. We take a share of the deals we bring.</li>
        </ul>
        <Link href="/for-creators" className="b line">How it works for creators <ArrowUpRight size={18} /></Link>
      </div>
    </section>
  );
}

export function Forbes() {
  return (
    <section className={s.forbes}>
      <p className={s.press}><b>Forbes</b> Business Council</p>
      <a href={FORBES_ARTICLE.url} target="_blank" rel="noopener noreferrer"><span className="h-l">{FORBES_ARTICLE.title}</span><span className={s.by}>By our founder, Cory Hodkinson. {FORBES_ARTICLE.date} <ArrowUpRight size={18} /></span></a>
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
