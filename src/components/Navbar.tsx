"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "@/components/Logo";
import s from "./Navbar.module.css";

const LINKS = [
  { label: "Brands", href: "/brands" },
  { label: "Creators", href: "/for-creators" },
  { label: "Roster", href: "/roster" },
  { label: "Results", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about-us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = before; window.removeEventListener("keydown", key); };
  }, [open]);

  const on = (href: string) => path === href || path?.startsWith(`${href}/`);
  return (
    <header className={`v ${s.bar}`}>
      <Link href="/" className={s.logo} onClick={() => setOpen(false)}><Mark /><b>Beyond Vision</b></Link>
      <nav className={s.links} aria-label="Main">
        {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={on(l.href) ? "page" : undefined}>{l.label}</Link>)}
      </nav>
      <Link href="/brief" className={`b ${s.cta}`}>Send a brief</Link>
      <button type="button" className={s.menu} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      {open && (
        <nav id="site-menu" className={s.sheet} aria-label="Main">
          {LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <Link href="/brief" className="b" onClick={() => setOpen(false)}>Send a brief</Link>
        </nav>
      )}
    </header>
  );
}
