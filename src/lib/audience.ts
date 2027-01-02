// Who watches each creator, from HypeAuditor through the dashboard (read
// 2027-01-02). Shown only when more than 35% of them are in the US, or more
// than 35% in the UK (Xander, 2027-01-02). This repo is public, so anyone who
// doesn't pass is left out of this file, not just hidden on the page.
export const SHOW_ABOVE = 35;

export type Audience = {
  /** Biggest first. */
  countries: [string, number][];
  female: number;
  ages: [string, number][];
};

const data: Record<string, Audience> = {
  "ayeeshaad": { countries: [["US", 94.55], ["Australia", 1.02], ["China", 0.97]], female: 50.46, ages: [["13-17", 35.63], ["18-24", 36.53], ["25-34", 22.77]] },
  "rodrivals": { countries: [["US", 94.23], ["Philippines", 1.17], ["Australia", 0.69]], female: 77.7, ages: [["13-17", 13.56], ["18-24", 35.13], ["25-34", 36.17]] },
  "ohhthatszayy": { countries: [["US", 91.38], ["Canada", 2.56], ["UK", 1.99]], female: 69.26, ages: [["13-17", 45.91], ["18-24", 33.46], ["25-34", 17.9]] },
  "hollielouise93": { countries: [["UK", 90.57], ["Ireland", 2.65], ["US", 2.6]], female: 85.62, ages: [["18-24", 22.54], ["25-34", 37.04], ["35-44", 22.19]] },
  "visionfaq": { countries: [["US", 84.24], ["UK", 3.52], ["Canada", 2.15]], female: 25.8, ages: [["13-17", 8.8], ["18-24", 18.1], ["25-34", 52.7], ["35-44", 19]] },
  "katy3ey": { countries: [["UK", 43.26], ["US", 15.19], ["Germany", 12.7]], female: 26.5, ages: [["18-24", 18.3], ["25-34", 47.7], ["35-44", 25.2]] },
  "nikeishalouise": { countries: [["UK", 90.39], ["Ireland", 3.98], ["US", 0.77]], female: 76.57, ages: [["13-17", 22.78], ["18-24", 44.57], ["25-34", 25.11]] },
  "thegrigsbyfamily": { countries: [["US", 84.56], ["UK", 3.31], ["Canada", 3]], female: 75.6, ages: [["13-17", 14.5], ["18-24", 33.1], ["25-34", 40], ["35-44", 11.2]] },
  "wayne-flexo": { countries: [["US", 82.56], ["South Africa", 3.75], ["Nigeria", 2.84]], female: 54.48, ages: [["13-17", 40.5], ["18-24", 36.92], ["25-34", 19.36]] },
  "prettyxboi": { countries: [["US", 70.88], ["Canada", 5.39], ["UK", 4.45]], female: 73.54, ages: [["13-17", 26.69], ["18-24", 44.18], ["25-34", 23.8]] },
  "queen-cheryl": { countries: [["US", 58.23], ["UK", 11.38], ["Canada", 4.5]], female: 69.6, ages: [["13-17", 11.9], ["18-24", 29.1], ["25-34", 40.7], ["35-44", 14.9]] },
  "jaden-dunn": { countries: [["US", 54.64], ["UK", 3.96], ["France", 3.37]], female: 76.5, ages: [["13-17", 39.5], ["18-24", 45.3], ["25-34", 14.1]] },
  "depeet": { countries: [["US", 45.13], ["Philippines", 17.95], ["UK", 6.51]], female: 33.8, ages: [["13-17", 14], ["18-24", 14.2], ["25-34", 44.4], ["35-44", 22.9]] },
  "rafreacts": { countries: [["UK", 42.81], ["US", 11.25], ["Germany", 4.53]], female: 60.3, ages: [["13-17", 22.41], ["18-24", 37.56], ["25-34", 30.55]] },
  "nikscopes": { countries: [["US", 40.35], ["UK", 16.63], ["Canada", 8.31]], female: 25.66, ages: [["18-24", 15.64], ["25-34", 45.04], ["35-44", 24.29]] },
  "ryan-hoffmann": { countries: [["US", 35.38], ["Brazil", 6.68], ["Mexico", 6.58]], female: 77.8, ages: [["13-17", 8.2], ["18-24", 33.7], ["25-34", 41.4], ["35-44", 13.9]] },
};

/** The US or UK share that earns a creator their audience section, or null. */
export function homeMarket(id: string): { country: string; share: number } | null {
  const hit = data[id]?.countries.find(([c, n]) => (c === "US" || c === "UK") && n > SHOW_ABOVE);
  return hit ? { country: hit[0], share: hit[1] } : null;
}

export const audienceOf = (id: string): Audience | null => (homeMarket(id) ? data[id] : null);

/** 94.55 -> "95%", 1.02 -> "1%" */
export const pct = (n: number) => `${Math.round(n)}%`;
