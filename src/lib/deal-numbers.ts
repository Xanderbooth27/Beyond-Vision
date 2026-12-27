// The deal figures already published in the blog, used by the campaign planner
// and the creator rate calculator. US dollars only: we never convert.
// Update these together with the "how much" posts in lib/blog-static.ts.
export const DEALS = 48;
export const FEE_LOW = 1200; // the middle half of deals start here
export const FEE_MEDIAN = 2000;
export const FEE_HIGH = 3400; // and end here
export const PLAN_CPM = 12; // the planner aims for less than this per 1,000 views (Xander, 2026-12-27; was 10)

export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export const short = (n: number) =>
  n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n);
