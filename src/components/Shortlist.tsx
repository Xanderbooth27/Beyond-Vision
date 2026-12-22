"use client";

/* eslint-disable @next/next/no-img-element */

// The + on a roster creator, and the bar that follows the brand around with
// everyone they picked (2026-12-22).
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import { creatorImage, parseCount, rosterCreators } from "@/lib/public-pages";
import { short } from "@/lib/deal-numbers";
import { clearShortlist, toggleShortlist, useShortlist } from "@/lib/shortlist";
import styles from "./Shortlist.module.css";

export function ShortlistButton({ id, name, full = false }: { id: string; name: string; full?: boolean }) {
  const on = useShortlist().includes(id);
  if (full) {
    return (
      <button type="button" className={`btn-secondary ${on ? styles.fullOn : ""}`} aria-pressed={on} onClick={() => toggleShortlist(id)}>
        {on ? <Check size={16} strokeWidth={3} /> : <Plus size={16} />} {on ? "Shortlisted" : "Shortlist"}
      </button>
    );
  }
  return (
    <button type="button" className={`${styles.add} ${on ? styles.on : ""}`} aria-pressed={on} aria-label={`Shortlist ${name}`} onClick={() => toggleShortlist(id)}>
      {on ? <Check size={18} strokeWidth={3} /> : <Plus size={18} />}
    </button>
  );
}

export function ShortlistBar() {
  const ids = useShortlist();
  const picked = rosterCreators.filter((r) => ids.includes(r.id));
  const reach = picked.reduce((n, r) => n + parseCount(r.followers), 0);

  return (
    <AnimatePresence>
      {picked.length > 0 && (
        <motion.div className={styles.wrap} initial={{ y: 110 }} animate={{ y: 0 }} exit={{ y: 110 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <div className={styles.bar} role="status">
            <div className={styles.faces} aria-hidden>
              {picked.slice(0, 4).map((r) => <img key={r.id} src={creatorImage(r)} alt="" />)}
            </div>
            <p className={styles.text}>
              <strong>{picked.length} shortlisted</strong>
              <span>{short(reach)} followers</span>
            </p>
            <Link href={`/brief?creators=${picked.map((r) => r.id).join(",")}`} className={`btn-primary ${styles.go}`}>
              Send a brief <ArrowUpRight size={16} />
            </Link>
            <button type="button" className={styles.clear} onClick={clearShortlist} aria-label="Clear the shortlist"><X size={18} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
