"use client";

// "What should you charge?" for creators (2026-12-22): the sum from our blog
// post (usual views x price per 1,000) as two sliders.
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FEE_HIGH, FEE_LOW, short, usd } from "@/lib/deal-numbers";
import { track } from "@/lib/track";
import styles from "./Calculator.module.css";

const VIEWS = [10e3, 25e3, 50e3, 75e3, 100e3, 150e3, 200e3, 300e3, 400e3, 500e3, 750e3, 1e6];
const MIN = 3;
const MAX = 20;

export default function RateCalculator() {
  const [at, setAt] = useState(7);
  const [cpm, setCpm] = useState(12);
  const views = VIEWS[at];
  const rate = (views / 1000) * cpm;

  return (
    <div className={`${styles.card} ${styles.even}`}>
      <div className={styles.side}>
        <div className={styles.slider}>
          <label htmlFor="rate-views">Views your videos usually get</label>
          <output htmlFor="rate-views">{short(views)}</output>
          <input
            id="rate-views" type="range" className={styles.range} min={0} max={VIEWS.length - 1} step={1} value={at}
            onChange={(e) => { setAt(Number(e.target.value)); track("Used the rate calculator"); }} aria-valuetext={`${short(views)} views`}
            style={{ ["--fill" as string]: `${(at / (VIEWS.length - 1)) * 100}%` }}
          />
        </div>
        <div className={styles.slider}>
          <label htmlFor="rate-cpm">Your price per 1,000 views</label>
          <output htmlFor="rate-cpm">{usd(cpm)}</output>
          <input
            id="rate-cpm" type="range" className={styles.range} min={MIN} max={MAX} step={1} value={cpm}
            onChange={(e) => { setCpm(Number(e.target.value)); track("Used the rate calculator"); }} aria-valuetext={usd(cpm)}
            style={{ ["--fill" as string]: `${((cpm - MIN) / (MAX - MIN)) * 100}%` }}
          />
        </div>
        <p className={styles.small}>Use your last 10 videos and the typical number, not your best one.</p>
      </div>
      <div className={styles.result}>
        <span className={styles.label}>Ask for around</span>
        <output className={styles.big} htmlFor="rate-views rate-cpm">{usd(rate)}</output>
        <p>
          for one video. Charge more if they want to run it as an ad, want you to avoid competitors, or need it fast.
          Most of the deals we run land between {usd(FEE_LOW)} and {usd(FEE_HIGH)}.
        </p>
        <div className={styles.links}>
          <Link href={`/contact?type=creator&views=${views}`} className={`btn-primary ${styles.go}`}>Let us negotiate it <ArrowUpRight size={18} /></Link>
          <Link href="/blog/how-much-should-a-creator-charge-for-a-brand-deal" className={styles.read}>How we price deals</Link>
        </div>
      </div>
    </div>
  );
}
