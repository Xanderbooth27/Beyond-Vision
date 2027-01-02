"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Mark } from "@/components/Logo";
import { findCaseStudy } from "@/lib/public-pages";
import s from "./Hero.module.css";

// Four of our campaigns, all real clips. The one in front carries its numbers.
const SHOWN = [
  { id: "sandiecameron-darryring", clip: "darryring-sandiec" },
  { id: "nikscopes-polybuzz", clip: "polybuzz-nikscopes" },
  { id: "africanamericanfam-aliexpress", clip: "aliexpress-africanamericanfam" },
  { id: "ninjszn-polybuzz", clip: "polybuzz-ninjszn" },
].flatMap((x) => { const c = findCaseStudy(x.id); return c ? [{ ...x, c }] : []; });

export default function Hero() {
  const [at, setAt] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (still || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => { if (!document.hidden) setAt((n) => (n + 1) % SHOWN.length); }, 5600);
    return () => window.clearInterval(t);
  }, [still]);

  const now = SHOWN[at].c;
  return (
    <section className={s.hero}>
      <Mark className={s.shape} />
      <div className={s.words}>
        <h1 className="h-xl">
          Creator&nbsp;campaigns people choose to&nbsp;watch.
          {/* Read by Google and screen readers, not shown: says what we are. */}
          <span className={s.hidden}> Beyond Vision, UK creator management agency for TikTok and Instagram creators</span>
        </h1>
        <p className="lede">We match brands with TikTok and Instagram creators, manage every video from brief to posting, and report what it did.</p>
        <div className={s.go}>
          <Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link>
          <Link href="/case-studies" className="b line">See results</Link>
        </div>
      </div>
      <div className={s.stack} onPointerEnter={() => setStill(true)} onPointerLeave={() => setStill(false)}>
        {SHOWN.map((x, i) => {
          const place = (i - at + SHOWN.length) % SHOWN.length;
          const pos = place === 0 ? s.front : place === 1 ? s.right : place === SHOWN.length - 1 ? s.left : s.back;
          return (
            <button key={x.id} type="button" className={`${s.card} ${pos}`} onClick={() => setAt(i)} aria-label={`Show ${x.c.brand} x ${x.c.creator}`} aria-pressed={place === 0} tabIndex={place === 2 ? -1 : 0}>
              <img src={`/reel/${x.clip}.webp`} alt="" />
              <video src={`/reel/${x.clip}.webm`} autoPlay muted loop playsInline />
            </button>
          );
        })}
        <Link href={`/case-studies/${now.id}`} className={s.facts} key={now.id}>
          <b>{now.brand} x {now.creator}</b>
          <span><strong>{now.metrics.views}</strong> views</span>
          <span><strong>{now.metrics.likes}</strong> likes</span>
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
