/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseImage, caseStudies, parseCount } from "@/lib/public-pages";
import type { DriveCaseStudy } from "@/lib/drive-content";
import s from "./Grid.module.css";

export const byViews = [...caseStudies].sort((a, b) => parseCount(b.metrics.views) - parseCount(a.metrics.views));

type Card = { href: string; img: string; title: string; sub: string; stat?: string; out?: boolean };

/** One post: the cover, who it was for, who made it, and its views. */
export function PostCard({ href, img, title, sub, stat, out }: Card) {
  const inside = (
    <>
      <span className={s.pic}><img src={img} alt={`${title}, ${sub}`} loading="lazy" /></span>
      <span className={s.line}><b>{title}</b>{stat && <strong>{stat}</strong>}</span>
      <span className={s.sub}>{sub}</span>
    </>
  );
  return out ? <a className={s.card} href={href} target="_blank" rel="noopener noreferrer">{inside}</a> : <Link className={s.card} href={href}>{inside}</Link>;
}

export function Posts({ children }: { children: React.ReactNode }) { return <div className={s.grid}>{children}</div>; }

export function CaseGrid({ items = byViews }: { items?: DriveCaseStudy[] }) {
  return <Posts>{items.map((c) => <PostCard key={c.id} href={`/case-studies/${c.id}`} img={caseImage(c)} title={c.brand} sub={c.creator} stat={c.metrics.views} />)}</Posts>;
}

export function Shelf({ title, more, children }: { title: string; more?: [string, string]; children: React.ReactNode }) {
  return (
    <section className={s.shelf}>
      <div className={s.head}><h2 className="h-l">{title}</h2>{more && <Link href={more[1]} className="link">{more[0]} <ArrowUpRight size={18} /></Link>}</div>
      {children}
    </section>
  );
}
