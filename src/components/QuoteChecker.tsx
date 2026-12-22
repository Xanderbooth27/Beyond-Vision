"use client";

// "Is this quote fair?" for brands: price and usual views in, cost per 1,000
// views out, against the $10 we aim for (lib/deal-numbers).
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PLAN_CPM, usd } from "@/lib/deal-numbers";
import { track } from "@/lib/track";
import styles from "./Calculator.module.css";

const digits = (v: string) => v.replace(/[^\d]/g, "").slice(0, 9);
const commas = (v: string) => (v ? Number(v).toLocaleString("en-US") : "");

export default function QuoteChecker() {
  const [price, setPrice] = useState("3000");
  const [views, setViews] = useState("200000");
  const p = Number(price);
  const v = Number(views);
  const cpm = p && v ? (p / v) * 1000 : 0;
  const fair = (v / 1000) * PLAN_CPM;
  const verdict = !cpm
    ? "Add the price and the views to check it."
    : cpm <= PLAN_CPM
      ? `Good value. We aim for under ${usd(PLAN_CPM)} per 1,000 views, so this is one to say yes to.`
      : cpm <= PLAN_CPM * 2
        ? `A bit high. At ${usd(PLAN_CPM)} per 1,000 views this would be about ${usd(fair)}. It can still be worth it if ad use or more than one video is included.`
        : `Expensive. At ${usd(PLAN_CPM)} per 1,000 views this would be about ${usd(fair)}. Ask what else is included, or ask for more videos at the same price.`;

  return (
    <div className={`${styles.card} ${styles.even}`}>
      <div className={styles.side}>
        <label className={styles.box}>
          <span>What they quoted, in dollars</span>
          <input inputMode="numeric" value={commas(price)} onChange={(e) => { setPrice(digits(e.target.value)); track("Checked a creator's quote"); }} />
        </label>
        <label className={styles.box}>
          <span>Views their videos usually get</span>
          <input inputMode="numeric" value={commas(views)} onChange={(e) => { setViews(digits(e.target.value)); track("Checked a creator's quote"); }} />
        </label>
        <p className={styles.small}>Look at their last 10 videos and use the middle one, not the best one.</p>
      </div>
      <div className={styles.result} aria-live="polite">
        <span className={styles.label}>Cost per 1,000 views</span>
        <output className={styles.big}>{cpm ? `$${cpm < 100 ? cpm.toFixed(2).replace(/\.00$/, "") : Math.round(cpm).toLocaleString("en-US")}` : "$0"}</output>
        <p>{verdict}</p>
        <div className={styles.links}>
          <Link href="/brief" className={`btn-primary ${styles.go}`}>Get rates from us <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </div>
  );
}
