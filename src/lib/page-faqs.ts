// Questions people ask Google and AI assistants, answered with numbers this
// site already publishes (2026-12-31). No dashes in the copy. Prices come from
// lib/deal-numbers.ts; views and engagement from the ten case studies.
import { FEE_HIGH, FEE_LOW, FEE_MEDIAN, PLAN_CPM, usd } from "@/lib/deal-numbers";

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  { q: "What is Beyond Vision?", a: "Beyond Vision is a UK creator management and influencer marketing agency, founded in 2022 by Cory Hodkinson. We run TikTok and Instagram creator campaigns for brands in the UK and the US, and we manage creators' brand deals, contracts and payments." },
  { q: "How much does an influencer campaign cost?", a: `Across our deals the median creator fee is ${usd(FEE_MEDIAN)} per campaign, and the middle half land between ${usd(FEE_LOW)} and ${usd(FEE_HIGH)}. We aim for under ${usd(PLAN_CPM)} per 1,000 views.` },
  { q: "What do you handle in a campaign?", a: "Everything from brief to results: finding the creators, agreeing rates and terms, managing the content and approvals, posting dates and the final report. Most campaigns take two to four weeks." },
  { q: "How do you choose creators?", a: "By the views their recent videos get and by who watches them, not by follower count. Then we check that the product fits what they already make." },
];

export const brandFaqs: Faq[] = [
  { q: "How much does it cost to hire a TikTok creator?", a: `Across our deals the median creator fee is ${usd(FEE_MEDIAN)}, and the middle half land between ${usd(FEE_LOW)} and ${usd(FEE_HIGH)}. The price depends mostly on the views the creator usually gets.` },
  { q: "What is a good CPM for influencer marketing?", a: `CPM is what you pay per 1,000 views. We aim for under ${usd(PLAN_CPM)}.` },
  { q: "How many views does a sponsored TikTok get?", a: "Across our ten published case studies the median video got 1.2M views and the best got 11M. Results depend on the creator and the product." },
  { q: "How long does an influencer campaign take?", a: "Usually two to four weeks from brief to posting, depending on how quickly drafts are approved." },
  { q: "Do brands approve the content before it is posted?", a: "Yes. You review every draft before it goes live." },
];

export const creatorFaqs: Faq[] = [
  { q: "What does a creator management agency do?", a: "It runs the business side of being a creator: finding brand deals, agreeing rates, handling contracts and deadlines, sending invoices and making sure you get paid." },
  { q: "Do you charge creators to join?", a: "No. We earn a share of the brand deals we bring you, nothing up front." },
  { q: "How many followers do I need to get a manager?", a: "Views matter more than followers. If your videos regularly get 100K views or more, get in touch." },
  { q: "When do creators get paid for brand deals?", a: "Within 7 days. We handle the invoices, so you never have to chase anyone." },
];

export const caseStudyFaqs: Faq[] = [
  { q: "What is a good engagement rate for a sponsored TikTok?", a: "Across these ten campaigns the median is 4.3%, with a range from 1.5% to 12.2%. That is likes plus comments, divided by views." },
  { q: "How many views does a sponsored TikTok get?", a: "The median video here got 1.2M views. The biggest was Gauth with 11M, and the ten together reached about 36M." },
  { q: "Can I check these numbers?", a: "Yes. Every case study links to the original video on TikTok." },
];
