// What each roster creator's page says about them, read from their public TikTok
// profile (2027-01-01). Public numbers only. Who watches them is in lib/audience.ts.
// Refresh the numbers and CHECKED together.
export const CHECKED = "2027-01-01";

export type CreatorFacts = { handle: string; followers: number; likes: number; videos: number; makes?: string; from?: string };

export const creatorFacts: Record<string, CreatorFacts> = {
  "depeet": { handle: "depeet", followers: 845458, likes: 19179683, videos: 1036, makes: "entertainment and AI", from: "the US" },
  "realglorious": { handle: "realgloriouss", followers: 1078800, likes: 14067482, videos: 1094, makes: "travel" },
  "queen-cheryl": { handle: "oliver6060", followers: 5510615, likes: 218395867, videos: 2597, makes: "lifestyle and couples", from: "the US" },
  "king-quran": { handle: "kingqurannewpage", followers: 3231497, likes: 105744515, videos: 1664, makes: "lifestyle and couples", from: "the US" },
  "wayne-flexo": { handle: "wayneflexo", followers: 3483631, likes: 78384134, videos: 535, makes: "lifestyle", from: "the US" },
  "uhidkuh": { handle: "uh.idk.uh", followers: 603919, likes: 44363610, videos: 1468, makes: "comedy" },
  "jaden-dunn": { handle: "jadendunn", followers: 3679789, likes: 211695665, videos: 1784, makes: "comedy", from: "the US" },
  "shafar-sjc": { handle: "shafar_sjc", followers: 7604353, likes: 211167130, videos: 4216, makes: "dance", from: "the US" },
  "rodrivals": { handle: "rodrivals", followers: 1675727, likes: 86168840, videos: 1076, makes: "lifestyle, couples and comedy", from: "the US" },
  "ohhthatszayy": { handle: ".thisisnotzay2.0", followers: 1516768, likes: 27699939, videos: 536, makes: "lifestyle and dance", from: "the US" },
  "rafreacts": { handle: "rafreacts", followers: 781010, likes: 16301614, videos: 526, makes: "public interaction", from: "the UK" },
  "laidpodcast": { handle: "lifeafteridopodcast", followers: 40868, likes: 548726, videos: 626, makes: "podcast" },
  "joshua-nuka": { handle: "joshua_nuka", followers: 356590, likes: 62292854, videos: 2869, makes: "comedy", from: "the US" },
  "ceo-richie": { handle: "ceo_richie", followers: 139623, likes: 4982468, videos: 1081 },
  "famousdebo": { handle: "_famousdebo38", followers: 2071436, likes: 57190097, videos: 1122 },
  "mya-torres": { handle: "im.mya", followers: 2370329, likes: 143613966, videos: 1892 },
  "thegrigsbyfamily": { handle: "thegrigsbyfamily", followers: 1872053, likes: 65925943, videos: 1790, makes: "family and lifestyle", from: "the US" },
  "prettyxboi": { handle: "prettyxboi", followers: 2848606, likes: 165870600, videos: 2758, makes: "lifestyle and couples", from: "the US" },
  "sauceyaustin": { handle: "saucey_austin", followers: 6908177, likes: 279768390, videos: 1325, makes: "lifestyle, dance and men's fashion", from: "the US" },
  "nikeishalouise": { handle: "nikeishalouise", followers: 222555, likes: 5030229, videos: 1991, makes: "fashion", from: "the UK" },
  "diarra-sylla": { handle: "diarrasyllalofficiel", followers: 2813465, likes: 20087533, videos: 146, makes: "lifestyle, beauty and fashion" },
  "ryan-hoffmann": { handle: "ryxnhxffmxnn", followers: 1227557, likes: 85510207, videos: 1187, makes: "dance and lifestyle" },
  "nikscopes": { handle: "nikscopes", followers: 626500, likes: 20500000, videos: 738, makes: "gaming" },
  "ayeeshaad": { handle: "ayee_shaad", followers: 1150935, likes: 24688140, videos: 183, makes: "comedy", from: "the US" },
};
