"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Clip from "@/components/Clip";
import { findCaseStudy } from "@/lib/public-pages";
import s from "./Stack.module.css";

// Four of our campaigns, all real clips. The one in front carries its numbers.
const SHOWN = [
  { id: "sandiecameron-darryring", clip: "darryring-sandiec" },
  { id: "nikscopes-polybuzz", clip: "polybuzz-nikscopes" },
  { id: "africanamericanfam-aliexpress", clip: "aliexpress-africanamericanfam" },
  { id: "ninjszn-polybuzz", clip: "polybuzz-ninjszn" },
].flatMap((x) => { const c = findCaseStudy(x.id); return c ? [{ ...x, c }] : []; });

/** Four campaigns as a stack of cards. The one in front opens its case study. */
export default function Stack() {
  const router = useRouter();
  const [at, setAt] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (still || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => { if (!document.hidden) setAt((n) => (n + 1) % SHOWN.length); }, 5600);
    return () => window.clearInterval(t);
  }, [still]);

  const now = SHOWN[at].c;
  return (
    <div className={s.stack} onPointerEnter={() => setStill(true)} onPointerLeave={() => setStill(false)}>
      {SHOWN.map((x, i) => {
        const place = (i - at + SHOWN.length) % SHOWN.length;
        const pos = place === 0 ? s.front : place === 1 ? s.right : place === SHOWN.length - 1 ? s.left : s.back;
        return (
          <button key={x.id} type="button" className={`${s.card} ${pos}`} onClick={() => (place === 0 ? router.push(`/case-studies/${x.c.id}`) : setAt(i))} aria-label={`${place === 0 ? "Open" : "Show"} ${x.c.brand} x ${x.c.creator}`} aria-pressed={place === 0} tabIndex={place === 2 ? -1 : 0}>
            <Clip name={x.clip} on={place !== 2} />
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
  );
}
