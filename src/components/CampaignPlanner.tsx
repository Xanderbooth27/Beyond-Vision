"use client";

/* eslint-disable @next/next/no-img-element */

// "See what your budget gets" (2026-12-22). Slide a budget: the wall lights up
// one real campaign still per creator video it would usually cover, and the
// button opens the brief with the budget filled in. Figures: lib/deal-numbers.
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEALS, FEE_HIGH, FEE_LOW, FEE_MEDIAN, PLAN_CPM, short, usd } from "@/lib/deal-numbers";
import { track } from "@/lib/track";
import styles from "./Calculator.module.css";

const BUDGETS = [2000, 4000, 6000, 8000, 10000, 14000, 18000, 24000, 30000, 40000, 50000];
const STILLS = Array.from({ length: 25 }, (_, i) => `/planner/${String(i + 1).padStart(2, "0")}.jpg`);

// The same steps the brief offers (src/app/brief/page.tsx).
const budgetStep = (n: number) => (n <= 5000 ? "2k to 5k" : n <= 15000 ? "5k to 15k" : "15k to 50k");
const countStep = (n: number) => (n <= 1 ? "1" : n <= 5 ? "2 to 5" : n <= 15 ? "6 to 15" : "15+");

export default function CampaignPlanner() {
  const [at, setAt] = useState(4);
  const budget = BUDGETS[at];
  const videos = Math.round(budget / FEE_MEDIAN);
  const low = Math.max(1, Math.floor(budget / FEE_HIGH));
  const high = Math.max(1, Math.floor(budget / FEE_LOW));
  const views = (budget / PLAN_CPM) * 1000;
  const href = `/brief?${new URLSearchParams({ budget: budgetStep(budget), count: countStep(videos) })}`;

  return (
    <div className={styles.card}>
      <div className={styles.side}>
        <label className={styles.label} htmlFor="planner-budget">Campaign budget</label>
        <output className={styles.big} htmlFor="planner-budget">{usd(budget)}</output>
        <input
          id="planner-budget" type="range" className={styles.range} min={0} max={BUDGETS.length - 1} step={1} value={at}
          onChange={(e) => { setAt(Number(e.target.value)); track("Used the campaign planner"); }} aria-valuetext={usd(budget)}
          style={{ ["--fill" as string]: `${(at / (BUDGETS.length - 1)) * 100}%` }}
        />
        <dl className={styles.facts}>
          <div>
            <dt>Creator videos</dt>
            <dd>About {videos}</dd>
            <span>{low === high ? "Depends on the creator" : `Usually ${low} to ${high}`}</span>
          </div>
          <div>
            <dt>Views we plan for</dt>
            <dd>{short(views)}+</dd>
            <span>At under ${PLAN_CPM} per 1,000 views</span>
          </div>
        </dl>
        <Link href={href} className={`btn-primary ${styles.go}`}>Start this brief <ArrowUpRight size={18} /></Link>
        <p className={styles.small}>Based on {DEALS} of our own US dollar deals. A guide, not a quote.</p>
      </div>
      <div className={styles.wall} aria-hidden>
        {STILLS.map((src, i) => (
          <img key={src} src={src} alt="" width={180} height={240} loading="lazy" decoding="async" className={i < videos ? styles.lit : ""} style={{ transitionDelay: `${(i % 5) * 25}ms` }} />
        ))}
      </div>
    </div>
  );
}
