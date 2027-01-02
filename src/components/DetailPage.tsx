// Shared frame for the pages people read: posts, landing pages and the calculator.
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./read.css";

export function DetailFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="v dp">{children}</main>
      <Footer />
    </>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="dp-stat">
      <b>{value}</b>
      <small>{label}</small>
    </div>
  );
}

export function MoreCard({ href, title, sub, img, thumb }: { href: string; title: string; sub: string; img?: string; thumb?: boolean }) {
  if (img) {
    return (
      <Link href={href} className={`dp-card dp-card-pfp${thumb ? " dp-card-thumb" : ""}`}>
        <img src={img} alt={title} loading="lazy" />
        <span>
          {title}
          <small>{sub}</small>
        </span>
      </Link>
    );
  }
  return (
    <Link href={href} className="dp-card">
      {title}
      <small>{sub}</small>
    </Link>
  );
}
