"use client";

/* eslint-disable @next/next/no-img-element */

// The campaigns as a plain list. Point at one and its video and story show
// beside it (Xander, 2027-01-02: "maybe fill the space here").
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseImage, caseStudies, caseTotals, parseCount } from "@/lib/public-pages";
import s from "./Results.module.css";

const TOP = [...caseStudies].sort((a, b) => parseCount(b.metrics.views) - parseCount(a.metrics.views));
// The ones we have a moving clip of.
const CLIPS: Record<string, string> = { "nikscopes-polybuzz": "polybuzz-nikscopes", "ninjszn-polybuzz": "polybuzz-ninjszn", "sandiecameron-darryring": "darryring-sandiec", "africanamericanfam-aliexpress": "aliexpress-africanamericanfam" };

export default function Results({ count = 7 }: { count?: number }) {
  const [at, setAt] = useState(0);
  const shown = TOP.slice(0, count);
  const now = shown[at];
  return (
    <section className={s.results}>
      <div className={s.side}>
        <div>
          <h2 className="h-l">{caseTotals.views} views across {caseTotals.count} campaigns</h2>
          <p className="lede">Each one links to the original video, so you can check the numbers yourself.</p>
          <Link href="/case-studies" className="link">All case studies <ArrowUpRight size={18} /></Link>
        </div>
        <Link href={`/case-studies/${now.id}`} className={s.now} tabIndex={-1} aria-hidden>
          <span className={s.pic} key={now.id}>
            <img src={caseImage(now)} alt="" />
            {CLIPS[now.id] && <video src={`/reel/${CLIPS[now.id]}.webm`} autoPlay muted loop playsInline />}
          </span>
          <span className={s.about} key={`${now.id}-t`}>
            <b>{now.brand} x {now.creator}</b>
            {now.story && <span>{now.story.why}</span>}
            <span className={s.small}><span><strong>{now.metrics.likes}</strong> likes</span><span><strong>{now.metrics.comments}</strong> comments</span></span>
          </span>
        </Link>
      </div>
      <ul className={s.list}>
        {shown.map((c, i) => (
          <li key={c.id}>
            <Link href={`/case-studies/${c.id}`} className={i === at ? s.on : undefined} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}>
              <img src={caseImage(c)} alt="" loading="lazy" />
              <span className={s.who}><b>{c.brand}</b><span>{c.creator}</span></span>
              <span className={s.cat}>{c.category}</span>
              <span className={s.num}>{c.metrics.views}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
