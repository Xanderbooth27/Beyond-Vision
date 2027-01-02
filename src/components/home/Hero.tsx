import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Wall from "@/components/home/Wall";
import s from "./Hero.module.css";

// Our campaigns playing behind the headline, like the old homepage (Xander, 2027-01-02).
// Point at one and it lights up and says who it is.
export default function Hero() {
  return (
    <section className={s.hero}>
      <Wall />
      <div className={s.words}>
        <h1 className="h-xl">
          Creator campaigns people choose to&nbsp;watch.
          {/* Read by Google and screen readers, not shown: says what we are. */}
          <span className={s.hidden}> Beyond Vision, creator management and influencer marketing agency across the US and UK</span>
        </h1>
        <p className="lede">We match brands with TikTok and Instagram creators, manage every video from brief to posting, and report what it did.</p>
        <div className={s.go}>
          <Link href="/brief" className="b">Send a brief <ArrowUpRight size={18} /></Link>
          <Link href="/case-studies" className={`b line ${s.solid}`}>See results</Link>
        </div>
      </div>
    </section>
  );
}
