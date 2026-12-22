"use client";

// The brand's shortlist: creators picked on the roster, carried into the brief.
// Kept for this visit only (sessionStorage), nothing is sent anywhere.
import { useSyncExternalStore } from "react";
import { rosterCreators } from "@/lib/public-pages";
import { track } from "@/lib/track";

const KEY = "bv-shortlist";
const NONE: string[] = [];
const known = new Set(rosterCreators.map((r) => r.id));
const listeners = new Set<() => void>();
let picked: string[] | null = null;

function read(): string[] {
  if (picked) return picked;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    picked = Array.isArray(saved) ? saved.filter((id) => known.has(id)) : [];
  } catch {
    picked = [];
  }
  return picked;
}

function write(next: string[]) {
  picked = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export function toggleShortlist(id: string) {
  const now = read();
  if (!now.includes(id)) track("Shortlisted a creator");
  write(now.includes(id) ? now.filter((x) => x !== id) : [...now, id]);
}

export const clearShortlist = () => write([]);

export function useShortlist() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => NONE,
  );
}
