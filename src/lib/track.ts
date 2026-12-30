// One place that tells the BV dashboard's Website page what happened here.
// No cookies and nothing personal: see components/SiteTracker.tsx.
const ENDPOINT = "https://dash.beyondvisionltd.org/api/site-track";
const TEAM = "bv-team";
const said = new Set<string>();

/** Xander and Cory's own visits are left out: opening the site once with ?team=1 marks that browser. */
export function markTeam(): boolean {
  try {
    if (new URLSearchParams(location.search).get("team") !== "1") return false;
    localStorage.setItem(TEAM, "1");
    return true;
  } catch {
    return false;
  }
}

function isTeam() {
  try {
    return localStorage.getItem(TEAM) === "1";
  } catch {
    return false;
  }
}

export function send(ev: Record<string, unknown>) {
  if (typeof window === "undefined" || isTeam()) return;
  if (!/(^|\.)beyondvision(agency\.com|ltd\.org)$/.test(location.hostname)) return;
  if (location.pathname.startsWith("/admin")) return;
  const body = JSON.stringify(ev);
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, body)) return;
  } catch {}
  fetch(ENDPOINT, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
}

/** Something a visitor did that matters. Counted once per page load. */
export function track(label: string) {
  if (typeof window === "undefined" || said.has(label)) return;
  said.add(label);
  send({ t: "click", p: location.pathname, l: label });
}
