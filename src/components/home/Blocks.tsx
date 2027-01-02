/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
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

const STEPS: [string, string][] = [
  ["Send a brief", "Eight short questions, or upload the one you already have."],
  ["Choose your creators", "We send people who fit, the views they usually get and their rate."],
  ["Approve the videos", "You see every draft and ask for changes. Nothing is posted without your yes."],
  ["Get the results", "Views, likes, comments and cost per 1,000 views for every video."],
];
const ROOM: [string, string, string, string, "live" | "review" | "agreed"][] = [
  ["nikeishalouise", "nikeishalouise", "Instagram reel", "Live", "live"],
  ["", "Sandie Cameron", "TikTok video", "Draft to review", "review"],
  ["jaden-dunn", "Jaden Dunn", "TikTok video", "Rate agreed", "agreed"],
];

export function Process({ title = "You approve every video before it goes live" }: { title?: string }) {
  return (
    <section className={`paper ${s.process}`}>
      <div>
        <h2 className="h-l">{title}</h2>
        <ol>{STEPS.map(([h, t], i) => <li key={h}><span>{i + 1}</span><div><h3 className="h-m">{h}</h3><p>{t}</p></div></li>)}</ol>
      </div>
      <div className={s.room} role="img" aria-label="Example of a campaign in progress: one video live, one draft to review and one rate agreed">
        <div className={s.roomHead}><b>Your campaign</b><span>Example</span></div>
        {ROOM.map(([id, name, what, state, kind]) => (
          <div key={name} className={s.roomRow}>
            <img src={id ? `/drive-content/creators/${id}.webp` : "/reel/darryring-sandiec.webp"} alt="" loading="lazy" />
            <p><b>{name}</b><span>{what}</span></p>
            <em data-kind={kind}>{kind === "live" && <i />}{state}</em>
          </div>
        ))}
        <div className={s.draft}>
          <img src="/reel/darryring-sandiec.webp" alt="" loading="lazy" />
          <div><b>Draft from Sandie Cameron</b><span>Watch it, leave notes or approve it.</span><p><u>Ask for a change</u><u data-main><Check size={16} strokeWidth={3} /> Approve</u></p></div>
        </div>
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
