// Questions people ask Google and AI assistants, answered with numbers this
// site already publishes (2026-12-31). No dashes in the copy. Prices come from
// lib/deal-numbers.ts; views and engagement worked out from the case studies.
import { caseTotals as T } from "@/lib/public-pages";
import { FEE_HIGH, FEE_LOW, FEE_MEDIAN, PLAN_CPM, usd } from "@/lib/deal-numbers";

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  { q: "What is Beyond Vision?", a: "Beyond Vision is a creator management and influencer marketing agency working across the US and UK, founded in 2022 by Cory Hodkinson. We run TikTok and Instagram creator campaigns for brands, and we manage creators' brand deals, contracts and payments." },
  { q: "How much does an influencer campaign cost?", a: `Across our deals the median creator fee is ${usd(FEE_MEDIAN)} per campaign, and the middle half land between ${usd(FEE_LOW)} and ${usd(FEE_HIGH)}. We aim for under ${usd(PLAN_CPM)} per 1,000 views.` },
  { q: "What do you handle in a campaign?", a: "Everything from brief to results: finding the creators, agreeing rates and terms, managing the content and approvals, posting dates and the final report. Most campaigns take two to four weeks." },
  { q: "How do you choose creators?", a: "By the views their recent videos get and by who watches them, not by follower count. Then we check that the product fits what they already make." },
];

export const brandFaqs: Faq[] = [
  { q: "How much does it cost to hire a TikTok creator?", a: `Across our deals the median creator fee is ${usd(FEE_MEDIAN)}, and the middle half land between ${usd(FEE_LOW)} and ${usd(FEE_HIGH)}. The price depends mostly on the views the creator usually gets.` },
  { q: "What is a good CPM for influencer marketing?", a: `CPM is what you pay per 1,000 views. We aim for under ${usd(PLAN_CPM)}.` },
  { q: "How many views does a sponsored TikTok get?", a: `Across the campaigns on this site the median video got ${T.median} views and the best got ${T.best}. Results depend on the creator and the product.` },
  { q: "How long does an influencer campaign take?", a: "Usually two to four weeks from brief to posting, depending on how quickly drafts are approved." },
  { q: "Do brands approve the content before it is posted?", a: "Yes. You review every draft before it goes live." },
];

export const creatorFaqs: Faq[] = [
  { q: "What does a creator management agency do?", a: "It runs the business side of being a creator: finding brand deals, agreeing rates, handling contracts and deadlines, sending invoices and making sure you get paid." },
  { q: "Do you charge creators to join?", a: "No, it's free to join. We only earn when you do: our fee comes out of the brand deals we bring you." },
  { q: "How many followers do I need to get a manager?", a: "Views matter more than followers. If your videos regularly get 100K views or more, get in touch." },
  { q: "When do creators get paid for brand deals?", a: "Within 7 days of your post going live. We handle the invoices, so you never have to chase anyone." },
];

export const caseStudyFaqs: Faq[] = [
  { q: "What is a good engagement rate for a sponsored TikTok?", a: `Across the campaigns shown here the median is ${T.rate}, with a range from ${T.rateLow} to ${T.rateHigh}. That is likes plus comments, divided by views.` },
  { q: "How many views does a sponsored TikTok get?", a: `The median video here got ${T.median} views. The biggest was Gauth with ${T.best}. These are a selection of our campaigns, not all of them.` },
  { q: "Can I check these numbers?", a: "Yes. Every case study links to the original video on TikTok." },
];
