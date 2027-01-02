"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { justPosted } from "@/lib/reel";
import s from "./Latest.module.css";

const PICKS = ["jp-darryring-sandie", "jp-shein", "jp-aliexpress", "jp-looply", "jp-temu-inmiahwe", "jp-candylavie", "jp-dola"].flatMap((id) => justPosted.find((p) => p.id === id) || []);

/** A hand-picked few, no dates: a selection, never everything we post (2027-01-02). */
export default function Latest() {
  const row = useRef<HTMLDivElement>(null);
  const move = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: "smooth" });
  return (
    <section className={s.box}>
      <div className={s.head}>
        <h2 className="h-l">Selected work</h2>
        <div><Link href="/recent-campaigns" className="link">See more <ArrowUpRight size={18} /></Link>
          <button type="button" onClick={() => move(-1)} aria-label="Back"><ArrowLeft size={20} /></button><button type="button" onClick={() => move(1)} aria-label="More"><ArrowRight size={20} /></button></div>
      </div>
      <div ref={row} className={s.row}>
        {PICKS.map((p) => (
          <a key={p.id} href={`https://www.tiktok.com/@${p.handle}/video/${p.tiktok}`} target="_blank" rel="noopener noreferrer">
            <span><img src={p.poster} alt="" loading="lazy" /></span>
            <b>{p.brand}</b><em>{p.creator}</em>
          </a>
        ))}
      </div>
    </section>
  );
}
