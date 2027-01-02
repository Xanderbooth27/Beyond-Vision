import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Mark } from "@/components/Logo";
import { CONTACT_EMAIL } from "@/lib/content-defaults";
import s from "./Footer.module.css";

const COLS: [string, [string, string][]][] = [
  ["Company", [["For brands", "/brands"], ["For creators", "/for-creators"], ["Roster", "/roster"], ["Results", "/case-studies"], ["About", "/about-us"], ["Blog", "/blog"]]],
  ["Services", [["Influencer marketing UK", "/influencer-marketing-agency-uk"], ["TikTok marketing", "/tiktok-marketing-agency"], ["Talent management", "/talent-management-agency"], ["Rate calculator", "/influencer-rate-calculator"]]],
  ["Contact", [["Send a brief", "/brief"], ["Join as a creator", "/contact?type=creator"], ["Instagram", "https://www.instagram.com/beyondvisionltd/"], ["LinkedIn", "https://www.linkedin.com/company/beyond-vision-ltd/"], ["X", "https://x.com/Beyondvisionllc"]]],
];

export default function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className={`v ${s.foot}`}>
      {cta && (
        <div className={s.cta}>
          <Mark className={s.shape} />
          <h2 className="h-xl">Planning a campaign?</h2>
          <p className="lede">Tell us the product, the audience and the budget. We&apos;ll reply with creators who fit, their rates and when they can post.</p>
          <div><Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link><a href={`mailto:${CONTACT_EMAIL}`} className="b line">Email us</a></div>
        </div>
      )}
      <div className={s.main}>
        <div className={s.brand}><Mark title="Beyond Vision" /><p>TikTok and Instagram creator management and campaigns, in the UK and the US.</p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
        {COLS.map(([h, links]) => (
          <nav key={h} aria-label={h}>
            <h3>{h}</h3>
            {links.map(([l, to]) => to.startsWith("http") ? <a key={to} href={to} target="_blank" rel="noopener noreferrer">{l}</a> : <Link key={to} href={to}>{l}</Link>)}
          </nav>
        ))}
      </div>
      <p className={s.end}>© 2027 Beyond Vision Ltd</p>
    </footer>
  );
}
