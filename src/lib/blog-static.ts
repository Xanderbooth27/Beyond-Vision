// The BV blog posts that live in the site's code (2026-11-18). Written from
// Cory's sheet (USD deals, never converted) and the published case studies.
// Approved by Xander before going live. No dashes in the copy.
export type StaticPost = {
  id: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  readTime: string;
  caseId: string;
  /** Cover photo (Unsplash, free licence; Cory wanted photos, 2026-11-18). */
  cover: string;
  date: string;
  /** Last real change to the words, shown to Google. */
  updated?: string;
  /** Markdown-lite: ### headings, - bullets, **bold**, [text](url). */
  body: string;
};

export const staticPosts: StaticPost[] = [
  {
    "id": "how-to-write-an-influencer-brief",
    "title": "How to write an influencer brief, with a template to copy",
    "seoTitle": "How to Write an Influencer Brief (Free Template to Copy)",
    "description": "What to put in an influencer brief, what to leave out, and a one page template you can copy for your next TikTok or Instagram campaign.",
    "category": "Guides",
    "readTime": "",
    "caseId": "ayeeshaad-gauth",
    "cover": "https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&q=75&auto=format&fit=crop",
    "date": "2026-12-22",
    "body": "A good influencer brief fits on one page. It tells the creator what the product is, who it is for and the one thing people should remember. Then it gets out of the way.\n\nWe send briefs to creators every week. Here is what goes in ours, with a template you can copy.\n\n### The template\n\n- **Brand and product:** what it is, in one sentence, with a link.\n- **Goal:** the one thing this campaign has to do. Launch, sales, downloads or getting known.\n- **Audience:** who you want to reach and where they live.\n- **Key message:** the one thing a viewer should remember.\n- **Must include:** the things you cannot do without, such as showing the app or saying the discount code. Three at most.\n- **Must avoid:** claims they cannot make, competitors, anything sensitive.\n- **Deliverables:** how many videos, which platform, and roughly how long.\n- **Dates:** when the draft is due, and when it goes live.\n- **Usage:** whether you want to run the video as an ad or post it yourself, and for how long.\n- **Budget:** the total, or a range.\n- **Contact:** who approves the draft, and how fast they reply.\n\n### What it looks like filled in\n\nThis one is for a made up skincare brand.\n\n- **Brand and product:** Glow Labs, a daily face cream for oily skin.\n- **Goal:** launch in the UK.\n- **Audience:** women aged 18 to 24 in the UK who watch skincare videos.\n- **Key message:** it does not leave your face shiny.\n- **Must include:** show it going on, say the name out loud, mention the launch code.\n- **Must avoid:** medical claims, before and after photos.\n- **Deliverables:** one TikTok, 20 to 40 seconds.\n- **Dates:** draft by the 10th, live on the 20th.\n- **Usage:** ads on TikTok for 30 days.\n- **Budget:** $2,000 to $3,000.\n- **Contact:** the brand manager, who replies within one working day.\n\n### Give the message, not the script\n\nThis is where most briefs go wrong. The creator knows what their audience watches, and you are paying for that. If you write their lines, the video sounds like an ad and people scroll past.\n\nOur [11M view video for Gauth](/case-studies/ayeeshaad-gauth) opens on \"That one dude who didn't graduate\". That is how AyeeShaad talks to his audience every day.\n\nAsk for two or three hook ideas before filming instead. You get a say early, when changes are easy.\n\n### What people forget to put in\n\n- **Ad use.** Running the video as an ad costs extra, so ask before you agree the price. On TikTok, the creator also has to give permission for you to run their post as an ad.\n- **Rounds of changes.** Say how many are included. One or two is normal.\n- **Labelling.** Paid posts need to be clearly marked as ads. Put it in the brief so nobody has to chase it later.\n- **Who signs it off.** If three people need to see the draft, say so and allow time for it.\n\n### What to leave out\n\n- Your whole brand guidelines. Send a link instead.\n- A list of ten talking points. Viewers will remember one.\n- \"Make it go viral.\" Nobody can promise that, but there are [things the biggest videos have in common](/blog/what-makes-a-tiktok-brand-video-go-viral).\n\n### Should you include the budget?\n\nYes. It is the fastest way to find out which creators fit. Without it, you spend a week talking to people you cannot afford, or miss ones you could. If you do not know what is realistic, start with [what TikTok creators cost](/blog/how-much-does-a-tiktok-creator-cost).\n\n### Or let the brief write itself\n\nOur [brief page](/brief) asks you eight quick questions and writes the brief as you answer. It comes straight to us, and we come back with creators, their rates and when they can post."
  },
  {
    "id": "how-to-measure-an-influencer-campaign",
    "title": "How to measure an influencer campaign",
    "seoTitle": "How to Measure an Influencer Campaign: CPM and Engagement",
    "description": "The numbers that tell you if a creator campaign worked: views, cost per thousand views and engagement rate, with real benchmarks from our own campaigns.",
    "category": "Guides",
    "readTime": "",
    "caseId": "",
    "cover": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=75&auto=format&fit=crop",
    "date": "2026-11-19",
    "body": "A creator campaign is only worth running if you can tell whether it worked. Here are the numbers we report on every campaign, and what good looks like based on our own results.\n\n### 1. Views\n\nThe simplest number and still the most important. Check views after 7 days and again after 30, because TikTok videos often keep growing for weeks.\n\nAcross our 10 published case studies the median video reached **1.2M views**. The biggest reached 11M.\n\n### 2. Cost per thousand views (CPM)\n\nDivide what you paid by the views, then multiply by 1,000. This lets you compare a $1,000 creator with a $5,000 one fairly.\n\nWhen we pick creators for a brand, we leave out anyone whose expected CPM is above $20. There is more on prices in [what TikTok creators cost](/blog/how-much-does-a-tiktok-creator-cost).\n\n### 3. Engagement rate\n\nAdd up likes and comments, divide by views, and multiply by 100. It tells you whether people actually cared, not just scrolled past.\n\nSay a video gets 500K views, 20,000 likes and 500 comments. That is 20,500 divided by 500,000, or 4.1%.\n\nThe median engagement rate across our case studies is **4.3%**. Our range runs from 1.5% to 12.2%. Smaller, niche videos tend to score higher: a [tech video for Insta360](/case-studies/jrobdarcel-insta360) with 250K views reached 12.2%, while our [11M view video for Gauth](/case-studies/ayeeshaad-gauth) sat at 2.7%. Both were good results for different reasons.\n\n### 4. Comments, read properly\n\nNumbers do not tell you what people said. Read the comments. Questions about price or where to buy are a better sign than a thousand heart emojis.\n\n### 5. What happened next\n\nIf you can, track what the campaign did for your business: sales on a discount code, sign ups on a landing page, or searches for your brand name in the weeks after.\n\n### What not to judge a campaign on\n\n- Follower count. It was decided before the campaign started.\n- Day one views alone. Many videos take off on day three or four.\n- One video. Judge a creator over two or three posts if you can.\n\n[See our case studies](/case-studies), or [ask us](/brief) to plan a campaign you can measure.",
    "updated": "2026-12-22"
  },
  {
    "id": "how-much-should-a-creator-charge-for-a-brand-deal",
    "title": "How much should a creator charge for a brand deal?",
    "seoTitle": "How Much Should a Creator Charge for a Brand Deal in 2026?",
    "description": "What to charge brands for a TikTok or Instagram video, based on the deals we negotiate for our creators every month, and how to raise your rate.",
    "category": "For creators",
    "readTime": "",
    "caseId": "",
    "cover": "https://images.unsplash.com/photo-1785753734738-1804a736ab92?w=1200&q=75&auto=format&fit=crop",
    "date": "2026-11-19",
    "body": "Most creators guess their rate, and most guess low. Here is how we price brand deals for the creators we manage.\n\n### What brands are paying\n\nAcross the 48 US dollar deals on our books right now, the middle half land between **$1,200 and $3,400** per campaign. The median is **$2,000**. The biggest reach **$8,000**, usually for several videos from a creator with millions of followers.\n\n### Start from your views, not your followers\n\nBrands care about how many people will see the video. Look at the views on your last 10 videos and use the typical number, not your best one.\n\nA simple starting point: decide a cost per thousand views you are happy with, then multiply. If your videos usually get 300K views and you charge $8 per thousand, that is $2,400 a video.\n\nAt that same $8:\n\n- **50K views** is $400 a video.\n- **100K views** is $800 a video.\n- **300K views** is $2,400 a video.\n- **500K views** is $4,000 a video.\n\nPut your own numbers into our [rate calculator](/for-creators#rates).\n\n### What lets you charge more\n\n- **Usage rights.** If the brand wants to run your video as an ad or post it on their own channels, charge extra and set a time limit.\n- **Exclusivity.** If they want you to avoid competitors for a few months, charge for the deals you are giving up.\n- **More than one video.** Offer a small discount for a package, not a big one.\n- **Fast turnaround.** Rush jobs cost more.\n\n### How to answer \"what are your rates?\"\n\nDo not send a number straight away. Ask three things first: how many videos, whether they want to use the video as an ad, and when it needs to be live. The answers can change your price a lot.\n\nThen give one clear figure and say what it covers. For example: \"One TikTok on my page, one round of changes, no ad use, $2,400.\" If they want more, you have already made it easy to price.\n\n### What to always agree in writing\n\nThe number of videos, the posting date, how many rounds of changes, usage rights, and when you get paid. Never film before the deal is agreed.\n\n### What to do when a brand says it is too much\n\nTake something out instead of dropping the price. Offer fewer videos, a shorter time using the video as an ad, or no exclusivity. If you cut your rate for nothing, that becomes your rate.\n\n### When to get help\n\nIf brands are messaging you and you are not sure what to say, that is the moment management pays for itself. We negotiate these deals every day. [Apply to join](/contact?type=creator), or [read what a management agency does](/blog/what-does-a-creator-management-agency-do).",
    "updated": "2026-12-22"
  },
  {
    "id": "how-much-does-a-tiktok-creator-cost",
    "title": "How much does a TikTok creator cost in 2026?",
    "seoTitle": "How Much Does a TikTok Creator Cost in 2026? Real Rates",
    "description": "What brands actually pay TikTok creators in 2026, from the deals we run every month: typical ranges, what pushes the price up, and how to judge value.",
    "category": "Rates",
    "readTime": "5 min read",
    "caseId": "piperrockelle-toxic",
    "cover": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=75&auto=format&fit=crop",
    "date": "2026-11-18",
    "body": "It is the first question every brand asks us, and most answers online are guesses. So here is what we see in our own deals.\n\n### The short answer\n\nAcross the 48 US dollar creator deals on our books right now, the middle half land between **$1,200 and $3,400** per campaign. The median is **$2,000**. The biggest single deals reach **$8,000**, usually for multiple videos with a creator who has several million followers.\n\nA campaign here usually means one TikTok video, sometimes two, posted on the creator's own account.\n\nWant to see it for your own budget? [Try the campaign planner](/#planner). It works from the same deals.\n\n### What different budgets get you\n\nUsing our median of $2,000 a video:\n\n- **$2,000** covers one video from one creator. Good for a first test.\n- **$10,000** covers about five videos. Enough to try different creators and see who your product suits.\n- **$30,000** covers about 15 videos. That is a proper launch, with several creators posting in the same few weeks.\n\nThe number moves with who you pick. One creator with millions of followers can cost the same as four smaller ones.\n\n### What pushes the price up\n\n**1. Views, not followers.** A creator with 5M followers whose videos get 200K views is worth less to you than a creator with 800K followers who regularly hits 1M. We price on what a creator's recent videos actually do.\n\n**2. How many videos.** Two videos rarely cost double. Most creators give a better rate for a package.\n\n**3. Usage rights.** If you want to run the video as a paid ad, or post it on your own channels, expect to pay more. On TikTok, running the creator's own post as an ad is called a Spark Ad, and it needs their permission. Agree how long you can use it before anything is filmed.\n\n**4. Exclusivity.** Asking a creator not to work with competitors for a few months costs extra, because it stops them earning.\n\n**5. The niche.** Beauty, finance and tech creators usually charge more than comedy or general lifestyle creators with similar views, because their audiences buy more.\n\n### How to tell if a rate is good value\n\nWork out the cost per thousand views (CPM): divide the fee by the views you expect, then multiply by 1,000. A $2,000 video that gets 400K views has a CPM of $5. We go through the other numbers worth checking in [how to measure an influencer campaign](/blog/how-to-measure-an-influencer-campaign).\n\nWhen we build a list of creators for a brand, we leave out anyone whose expected CPM is above $20. Many of our campaigns come in well under that, because a creator's best video can beat their average by a long way. One of our education campaigns reached 11M views on a single video.\n\n### What you should not pay for\n\n- Follower counts on their own. Check the last 10 videos.\n- Agency fees that sit on top of the creator's rate without any management behind them.\n- Vague deliverables. You should know the number of videos, the posting date, the review steps and the usage rights before you pay.\n\n### The easy way\n\nWe negotiate rates with creators every day, so we know what a fair price looks like for each one. [Tell us your budget](/brief) and we will show you which creators fit it. Not sure what to write? Here is [how to write an influencer brief](/blog/how-to-write-an-influencer-brief).",
    "updated": "2026-12-22"
  },
  {
    "id": "how-to-run-a-tiktok-creator-campaign",
    "title": "How to run a TikTok creator campaign, step by step",
    "seoTitle": "How to Run a TikTok Creator Campaign: Step by Step",
    "description": "The seven steps we follow on every creator campaign, from the brief to the results, so your TikTok campaign posts on time and performs.",
    "category": "Guides",
    "readTime": "4 min read",
    "caseId": "africanamericanfam-darryring",
    "cover": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=75&auto=format&fit=crop",
    "date": "2026-11-17",
    "body": "We run creator campaigns for brands every week. Every one follows the same seven steps. Here they are.\n\n### 1. Write a short brief\n\nOne page is enough. Say what the product is, who it is for, the one thing a viewer should remember, and anything the creator must not say. Leave room for the creator's own style. The videos that perform best sound like the creator, not like an ad. We have a [brief template you can copy](/blog/how-to-write-an-influencer-brief).\n\n### 2. Pick creators by views, not followers\n\nLook at each creator's last 10 videos. You want steady views, real comments, and an audience that matches your buyer. A smaller creator with the right audience will beat a big one with the wrong audience. You can start with [our own roster](/roster) and shortlist the ones you like.\n\n### 3. Agree the rate and the terms\n\nGet these in writing: how many videos, the posting date, how many rounds of changes, usage rights, and when payment is due. Most problems in creator campaigns come from something nobody wrote down. If you are not sure what is fair, see [what TikTok creators cost](/blog/how-much-does-a-tiktok-creator-cost).\n\n### 4. Drafting\n\nThe creator films a draft. Give them a clear deadline and a few days to get it right. Good creators will test different hooks.\n\n### 5. Review\n\nCheck the draft against the brief. Ask for changes on facts and must-haves, not on style. If you rewrite the creator's voice, their audience will notice.\n\n### 6. Posting\n\nAgree a posting time. Ask for the live link the same day and check that any required ad disclosure is in place.\n\n### 7. Report the results\n\nTrack views, likes, comments and shares after 7 days and again after 30. Work out the cost per thousand views so you can compare creators fairly next time. Here is [how to measure a campaign properly](/blog/how-to-measure-an-influencer-campaign).\n\n### Results from campaigns run this way\n\n- [11M views for Gauth](/case-studies/ayeeshaad-gauth), an education app, with one creator.\n- [10M views for Toxic](/case-studies/piperrockelle-toxic), an entertainment brand.\n- [6.7M views for DarryRing](/case-studies/africanamericanfam-darryring), a jewellery brand, with a family creator.\n\n[See all our case studies](/case-studies), or [talk to us](/brief) about your next campaign.",
    "updated": "2026-12-22"
  },
  {
    "id": "what-makes-a-tiktok-brand-video-go-viral",
    "title": "What makes a TikTok brand video go viral? Lessons from 36M views",
    "seoTitle": "What Makes a TikTok Brand Video Go Viral? Lessons From 36M Views",
    "description": "What the best performing brand videos in our case studies have in common, and how to brief creators so your product gets the same reach.",
    "category": "Case studies",
    "readTime": "4 min read",
    "caseId": "ayeeshaad-gauth",
    "cover": "https://images.unsplash.com/photo-1764162051244-1391c41122ac?w=1200&q=75&auto=format&fit=crop",
    "date": "2026-11-16",
    "body": "Nobody can promise you a viral video. But our 10 published case studies add up to about 36M views, and when you watch the biggest ones back to back, they have the same few things in common.\n\n### 1. The video is a story first, an ad second\n\nOur biggest result, [11M views for Gauth with AyeeShaad](/case-studies/ayeeshaad-gauth), opens on a relatable line: \"That one dude who didn't graduate\". It plays like any other video in the creator's feed, and the app is part of the story rather than an interruption.\n\n### 2. The hook lands in the first second\n\nEvery top video opens with something that makes you stop: a line of text on screen, a reaction, or a situation people recognise. \"POV: you finally paid lobola\" opened our [6.7M view DarryRing video with Africanamericanfam](/case-studies/africanamericanfam-darryring).\n\n### 3. It fits the creator's normal content\n\nThe DarryRing video works because it is a family moment, which is what that creator's audience already watches. If the sponsored video looks nothing like a creator's usual posts, views drop.\n\n### 4. The creator has freedom\n\nThe brands that got the best results gave a short brief and trusted the creator to make it work. Over-scripted videos feel like ads, and people scroll past ads.\n\n### 5. Comments are part of the result\n\n[Toxic with PiperRockelle](/case-studies/piperrockelle-toxic) reached 10M views and 3K comments. When people tag friends or ask questions in the comments, TikTok shows the video to more people.\n\n### How to brief for this\n\n- Give the creator the one message, not the script.\n- Ask for two or three hook ideas before filming.\n- Pick creators whose normal videos already get the reaction you want.\n\nThere is a full template in [how to write an influencer brief](/blog/how-to-write-an-influencer-brief).\n\n[See the full case studies](/case-studies), or [ask us](/brief) which creators fit your product.",
    "updated": "2026-12-22"
  },
  {
    "id": "what-does-a-creator-management-agency-do",
    "title": "What does a creator management agency do?",
    "seoTitle": "What Does a Creator Management Agency Do?",
    "description": "What a creator management agency actually does for TikTok and Instagram creators: brand deals, rates, contracts and payment, and how to tell if you are ready for one.",
    "category": "For creators",
    "readTime": "4 min read",
    "caseId": "shakhed-sheglam",
    "cover": "https://images.unsplash.com/photo-1762535120786-76238d9eeb0d?w=1200&q=75&auto=format&fit=crop",
    "date": "2026-11-15",
    "body": "If brands have started messaging you, you have probably wondered whether you need management. Here is what an agency like ours actually does, and when it is worth it.\n\n### We find the brand deals\n\nMost creators only see the brands that come to them. We pitch our creators to brands every day, so the deals come to you, and they come from brands that fit your content.\n\n### We get you the right rate\n\nCreators often undercharge, especially early on. We know what brands pay for creators with views like yours, because we negotiate those deals all the time. For a rough idea of your own rate, try the [rate calculator](/for-creators#rates).\n\n### We handle the boring parts\n\nBriefs, contracts, usage rights, deadlines, chasing invoices. We deal with the brand so you can focus on making videos.\n\n### We make sure you get paid\n\nLate payments are one of the biggest problems creators tell us about. We chase every invoice and pay you as soon as the brand pays.\n\n### We help you grow\n\nGood management is not only about the next deal. It is about which brands to say no to, so your audience keeps trusting you.\n\n### When are you ready?\n\nYou are probably ready for management if:\n\n- Brands are already messaging you and you are not sure what to charge.\n- Your videos regularly get 100K views or more.\n- Admin is taking time away from making content.\n\n### What to watch out for\n\n- Agencies that charge you a fee to join. Good agencies earn a share of the deals they bring, nothing up front.\n- Long contracts with no way out.\n- Agencies that cannot show you their past campaigns.\n\nOur creators have run campaigns with brands like DarryRing, Gauth, Sheglam and Insta360. [See our roster](/roster), read more about our [talent management](/talent-management-agency), or [apply to join](/contact?type=creator).",
    "updated": "2026-12-22"
  }
];

export function findStaticPost(id: string) {
  return staticPosts.find((p) => p.id === id);
}
