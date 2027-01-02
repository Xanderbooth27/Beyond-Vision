"use client";

// What a budget usually buys. Figures: lib/deal-numbers.
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FEE_HIGH, FEE_LOW, FEE_MEDIAN, PLAN_CPM, short, usd } from "@/lib/deal-numbers";
import { track } from "@/lib/track";
import s from "./Budget.module.css";

const BUDGETS = [2000, 4000, 6000, 8000, 10000, 14000, 18000, 24000, 30000, 40000, 50000];
// The same steps the brief offers (src/app/brief/page.tsx).
const budgetStep = (n: number) => (n <= 5000 ? "2k to 5k" : n <= 15000 ? "5k to 15k" : "15k to 50k");
const countStep = (n: number) => (n <= 1 ? "1" : n <= 5 ? "2 to 5" : n <= 15 ? "6 to 15" : "15+");

export default function Budget() {
  const [at, setAt] = useState(4);
  const budget = BUDGETS[at];
  const videos = Math.round(budget / FEE_MEDIAN);
  const low = Math.max(1, Math.floor(budget / FEE_HIGH)), high = Math.max(1, Math.floor(budget / FEE_LOW));
  const href = `/brief?${new URLSearchParams({ budget: budgetStep(budget), count: countStep(videos) })}`;
  return (
    <section id="planner" className={s.box}>
      <div className={s.card}>
        <div>
          <h2 className="h-l">See what your budget covers</h2>
          <p className="lede">Based on what brands have paid across our own deals.</p>
          <label htmlFor="planner-budget">Campaign budget</label>
          <output htmlFor="planner-budget">{usd(budget)}</output>
          <input id="planner-budget" type="range" min={0} max={BUDGETS.length - 1} step={1} value={at} aria-valuetext={usd(budget)}
            onChange={(e) => { setAt(Number(e.target.value)); track("Used the campaign planner"); }} style={{ ["--f" as string]: `${(at / (BUDGETS.length - 1)) * 100}%` }} />
        </div>
        <dl>
          <div><dt>Creator videos</dt><dd>About {videos}</dd><p>{low === high ? "Depends on the creator" : `Usually ${low} to ${high}, depending on the creator`}</p></div>
          <div><dt>Views we plan for</dt><dd>{short((budget / PLAN_CPM) * 1000)}+</dd><p>At under {usd(PLAN_CPM)} per 1,000 views</p></div>
          <Link href={href} className="b">Start with this budget <ArrowUpRight size={18} /></Link>
        </dl>
      </div>
    </section>
  );
}
