"use client";

// Creators: "Let's get you paid" (Xander, 2026-12-22). Replaces the old
// three-step contact form. One question at a time, like the brand brief, and on
// the right their own creator card fills in as they answer. It posts to the BV
// dashboard (/api/site-brief, kind "creator"): #outreach, a phone ping and an
// email to campaigns@ with everything below. Brands go to /brief.

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronUp, Paperclip, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import { CONTACT_EMAIL } from "@/lib/content-defaults";
import { short } from "@/lib/deal-numbers";
import { parseCount } from "@/lib/public-pages";
import { track } from "@/lib/track";
import styles from "@/app/brief/brief.module.css";
import own from "./apply.module.css";

const ENDPOINT = process.env.NEXT_PUBLIC_BRIEF_ENDPOINT || "https://dash.beyondvisionltd.org/api/site-brief";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_FILES = 3;
const MAX_BYTES = 12 * 1024 * 1024;
const ACCEPT = ".pdf,.png,.jpg,.jpeg,.gif,.webp,.docx,.pptx,.xlsx";

const ADULT = ["Yes", "Not yet"];
const NICHES = ["Comedy", "Lifestyle", "Beauty", "Fashion", "Family", "Couples", "Gaming", "Tech", "Fitness", "Food", "Music", "Education", "Something else"];
const VIEWS = ["Under 10K", "10K to 50K", "50K to 100K", "100K to 500K", "500K to 1M", "Over 1M"];
const VIEWS_TOP = [10e3, 50e3, 100e3, 500e3, 1e6, Infinity];
const DEALS = ["Not yet", "One or two", "A few", "All the time"];
const MANAGED = ["No", "Yes"];
const CURRENCIES = ["US dollars ($)", "Pounds (£)"];
const UNSURE = "Not sure yet";
const HELP = ["More brand deals", "Better rates", "Getting paid on time", "Contracts and usage rights", "Replying to brands", "Planning my content", "Events and press", "Selling my own products"];

const PLATFORMS = [
    { key: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/" },
    { key: "youtube", label: "YouTube", url: "https://www.youtube.com/@" },
] as const;
type PlatformKey = (typeof PLATFORMS)[number]["key"];

type Attached = { name: string; size: number; data: string };
type Answers = {
    name: string;
    based: string;
    adult: string;
    handles: Record<PlatformKey, string>;
    followers: Record<PlatformKey, string>;
    rates: Record<PlatformKey, string>;
    currency: string;
    niches: string[];
    views: string;
    deals: string;
    brands: string;
    managed: string;
    help: string[];
    email: string;
    phone: string;
    note: string;
};

const EMPTY: Answers = {
    name: "", based: "", adult: "",
    handles: { tiktok: "", instagram: "", youtube: "" },
    followers: { tiktok: "", instagram: "", youtube: "" },
    rates: { tiktok: "", instagram: "", youtube: "" }, currency: "",
    niches: [], views: "", deals: "", brands: "", managed: "", help: [], email: "", phone: "", note: "",
};

const STEPS = [
    { key: "name", q: "What do people call you?", hint: "Your real name or the one your audience knows." },
    { key: "pages", q: "Where do you post?", hint: "Add the ones you use. One is enough." },
    { key: "niches", q: "What sort of content do you make?", hint: "Pick a few. It tells us which brands fit you." },
    { key: "views", q: "How many views do you usually get?", hint: "Think of your last 10 videos, not your best one." },
    { key: "deals", q: "Worked with brands before?", hint: "It's fine if you haven't." },
    { key: "rates", q: "What do you charge for one video?", hint: "A rough number is fine. It gives us a place to start with brands." },
    { key: "help", q: "What would help you most?", hint: "Pick as many as you like." },
    { key: "you", q: "Where can we reach you?", hint: "We look at every page ourselves before we reply." },
] as const;

// "https://www.tiktok.com/@ayee_shaad?lang=en" and "@ayee_shaad" both become "ayee_shaad".
const handle = (v: string) => (v.trim().replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop() || "").replace(/^@/, "").replace(/\s+/g, "");
// "$1,500", "1.5k" and "1500" are all 1500. 0 = not a price.
const price = (v: string) => { const m = v.replace(/[,\s$£]/g, "").match(/^(\d+(?:\.\d+)?)(k?)$/i); return m ? Math.round(Number(m[1]) * (m[2] ? 1000 : 1)) : 0; };
const fmtSize = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export default function ContactPage() {
    return (
        <Suspense
            fallback={
                <div className={styles.page}>
                    {/* What Google reads before the form loads. Not shown on screen. */}
                    <div style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap" }}>
                        <h1>Work with Beyond Vision</h1>
                        <p>
                            Creators: tell us about your page and we bring you brand deals, negotiate your rate and make sure you get paid.
                            Brands: <Link href="/brief">send a brief</Link> for a TikTok or Instagram creator campaign.
                            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                        </p>
                    </div>
                </div>
            }
        >
            <CreatorForm />
        </Suspense>
    );
}

function CreatorForm() {
    const params = useSearchParams();
    const [a, setA] = useState<Answers>(EMPTY);
    const [step, setStep] = useState(0);
    const [dir, setDir] = useState(1);
    const [files, setFiles] = useState<Attached[]>([]);
    const [fileError, setFileError] = useState("");
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [cardOpen, setCardOpen] = useState(false);
    const [honey, setHoney] = useState("");
    const loadedAt = useRef(0);
    const fileInput = useRef<HTMLInputElement>(null);

    useEffect(() => {
        loadedAt.current = Date.now();
        // Every old "contact us" link for brands still lands on the brief.
        const talent = params.get("talent");
        if (params.get("type") === "brand" || params.get("service") || talent) {
            window.location.replace(talent ? `/brief?talent=${encodeURIComponent(talent)}` : "/brief");
            return;
        }
        // From the rate calculator: their usual views are already picked.
        const views = Number(params.get("views"));
        if (views > 0) setA((prev) => ({ ...prev, views: VIEWS[VIEWS_TOP.findIndex((top) => views < top)] || prev.views }));
    }, [params]);

    const set = <K extends keyof Answers>(k: K, v: Answers[K]) => { setA((prev) => ({ ...prev, [k]: v })); setError(""); };
    const setPage = (part: "handles" | "followers" | "rates", key: PlatformKey, v: string) => { setA((prev) => ({ ...prev, [part]: { ...prev[part], [key]: v } })); setError(""); };
    const toggle = (k: "niches" | "help", v: string) => setA((prev) => ({ ...prev, [k]: prev[k].includes(v) ? prev[k].filter((x) => x !== v) : [...prev[k], v] }));

    const pages = PLATFORMS.map((p) => ({ ...p, handle: handle(a.handles[p.key]), count: a.followers[p.key].trim() })).filter((p) => p.handle);
    // What they charge: one box for each place they post.
    const priced = pages.length ? pages.map((p) => PLATFORMS.find((x) => x.key === p.key)!) : PLATFORMS.slice(0, 2);
    const typed = priced.filter((p) => a.rates[p.key].trim());
    const badRate = typed.find((p) => !price(a.rates[p.key]));
    const ratesDone = a.currency === UNSURE || (typed.length > 0 && !badRate && !!a.currency);
    const done = useMemo<Record<string, boolean>>(() => ({
        name: !!a.name.trim() && !!a.adult,
        pages: PLATFORMS.some((p) => handle(a.handles[p.key])),
        niches: a.niches.length > 0,
        views: !!a.views,
        deals: !!a.deals,
        rates: ratesDone,
        help: a.help.length > 0,
        you: EMAIL_RE.test(a.email.trim()),
    }), [a, ratesDone]);
    const doneCount = Object.values(done).filter(Boolean).length;
    const key = STEPS[step].key;
    const last = step === STEPS.length - 1;
    // Needed: who they are, one page to look at, a price (or "not sure") and an email. The rest can be skipped.
    const missing = (k: string) =>
        done[k] ? "" : k === "name" ? (a.name.trim() ? "Tell us if you're 18 or over." : "Add your name to carry on.") : k === "pages" ? "Add at least one page so we can have a look." : k === "rates" ? (badRate ? `Write the ${badRate.label} price as a number, like 500.` : typed.length ? "Is that in dollars or pounds?" : `Add a price, or pick "${UNSURE}".`) : k === "you" ? "Add an email we can reply to." : "";

    const go = (to: number) => {
        if (to > 0 && a.name.trim()) track("Started the creator form");
        setDir(to > step ? 1 : -1);
        setStep(Math.max(0, Math.min(STEPS.length - 1, to)));
        setError("");
        if (window.innerWidth <= 980) window.scrollTo({ top: 0 });
    };
    const next = () => {
        const why = missing(key);
        if (why) return setError(why);
        go(step + 1);
    };

    const addFiles = async (list: FileList | File[]) => {
        setFileError("");
        const incoming = Array.from(list);
        const room = MAX_FILES - files.length;
        if (room <= 0) return setFileError(`Up to ${MAX_FILES} files.`);
        const take = incoming.slice(0, room);
        if ([...files, ...take].reduce((n, f) => n + f.size, 0) > MAX_BYTES) return setFileError("Files are over 12 MB together. Put a link in your note instead.");
        const read = await Promise.all(
            take.map((f) => new Promise<Attached>((resolve, reject) => {
                const r = new FileReader();
                r.onload = () => resolve({ name: f.name || "screenshot.png", size: f.size, data: String(r.result) });
                r.onerror = () => reject(r.error);
                r.readAsDataURL(f);
            }))
        ).catch(() => null);
        if (!read) return setFileError("Couldn't read that file. Try another.");
        setFiles((prev) => [...prev, ...read]);
        if (incoming.length > room) setFileError(`Up to ${MAX_FILES} files.`);
    };

    const send = async () => {
        const gap = STEPS.findIndex((s) => missing(s.key));
        if (gap >= 0) {
            const why = missing(STEPS[gap].key);
            if (gap !== step) go(gap);
            return setError(why);
        }
        setSending(true);
        setError("");
        // The dashboard passes "message" on as it is, so every answer goes in as a line.
        const line = (label: string, v: string) => (v ? `${label}: ${v}` : "");
        const message = [
            ...pages.map((p) => line(p.label, `${p.url}${p.handle}${p.count ? ` (${p.count} followers)` : ""}`)),
            line("Makes", a.niches.join(", ")),
            line("Usual views", a.views),
            line("Brand deals so far", a.deals),
            line("Brands", a.brands.trim()),
            line("Has a manager", a.managed),
            ...(a.currency === UNSURE ? [line("Rates", UNSURE)] : typed.map((p) => line(`${p.label} rate`, `${a.currency === CURRENCIES[1] ? "£" : "$"}${price(a.rates[p.key]).toLocaleString("en-US")}`))),
            line("Based in", a.based.trim()),
            line("18 or over", a.adult),
            a.note.trim() ? `\n${a.note.trim().slice(0, 1800)}` : "",
        ].filter(Boolean).join("\n");
        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    kind: "creator", name: a.name.trim(), email: a.email.trim(), phone: a.phone.trim(), interests: a.help, message, files,
                    website_url_2: honey, t: Date.now() - loadedAt.current,
                }),
            });
            const out = await res.json().catch(() => ({}));
            if (!res.ok || !out.ok) throw new Error(out.error || "");
            setSent(true);
            track("Sent the creator form");
            setCardOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (e) {
            const why = e instanceof Error && !(e instanceof TypeError) ? e.message : "";
            setError(why || `That didn't send. Email it to ${CONTACT_EMAIL} and we'll pick it up.`);
        } finally {
            setSending(false);
        }
    };

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
            e.preventDefault();
            if (last) send();
            else next();
        }
    };

    const card = <CreatorCard a={a} pages={pages} done={doneCount / STEPS.length} />;

    return (
        <main className={styles.page}>
            <Navbar />
            <div className={styles.shell}>
                <section className={styles.ask} onKeyDown={onKey}>
                    {sent ? (
                        <motion.div className={styles.done} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                            <h1 className={styles.q}>Nice to meet you, {a.name.trim().split(/\s+/)[0]}.</h1>
                            <p className={styles.lead}>
                                Cory and Xander have your page now. We&apos;ll have a look and reply to <strong>{a.email}</strong>.
                            </p>
                            <div className={styles.doneActions}>
                                <Link href="/case-studies" className={styles.primary}>See what we&apos;ve done <ArrowUpRight size={18} /></Link>
                                <Link href="/blog/how-much-should-a-creator-charge-for-a-brand-deal" className={styles.ghost}>What to charge brands</Link>
                            </div>
                        </motion.div>
                    ) : (
                        <>
                            <div className={own.switch}>
                                <span>I&apos;m a creator</span>
                                <Link href="/brief">I&apos;m a brand</Link>
                            </div>
                            <div className={styles.meter} aria-hidden>
                                {STEPS.map((s, i) => (
                                    <button key={s.key} type="button" tabIndex={-1} onClick={() => go(i)}
                                        className={`${styles.tick} ${i === step ? styles.tickNow : ""} ${done[s.key] ? styles.tickDone : ""}`} />
                                ))}
                            </div>
                            <p className={own.intro}>{step === 0 ? "Let's get you paid brand deals. Takes about two minutes." : `${step + 1} of ${STEPS.length}`}</p>

                            <AnimatePresence mode="wait" custom={dir}>
                                <motion.div
                                    key={step}
                                    custom={dir}
                                    initial={{ opacity: 0, y: dir * 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: dir * -24 }}
                                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                    className={styles.stepBody}
                                >
                                    <h1 className={styles.q}>{STEPS[step].q}</h1>
                                    <p className={styles.hint}>{STEPS[step].hint}</p>

                                    {key === "name" && (
                                        <>
                                            <div className={styles.twoUp}>
                                                <label className={styles.field}>
                                                    <span>Your name</span>
                                                    <input value={a.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" maxLength={80} />
                                                </label>
                                                <label className={styles.field}>
                                                    <span>Based in <em>optional</em></span>
                                                    <input value={a.based} onChange={(e) => set("based", e.target.value)} placeholder="City or country" maxLength={60} />
                                                </label>
                                            </div>
                                            <p className={own.sub}>Are you 18 or over?</p>
                                            <Chips label="Are you 18 or over?" options={ADULT} on={[a.adult]} onPick={(v) => set("adult", v)} />
                                            {a.adult === "Not yet" && (
                                                <p className={own.aside}>No problem. Do this with a parent or guardian, and use their email at the end so we can speak to them.</p>
                                            )}
                                        </>
                                    )}

                                    {key === "pages" && (
                                        <div className={own.platforms}>
                                            {PLATFORMS.map((p) => (
                                                <div key={p.key} className={own.platform}>
                                                    <label className={styles.field}>
                                                        <span>{p.label}</span>
                                                        <input value={a.handles[p.key]} onChange={(e) => setPage("handles", p.key, e.target.value)} onBlur={(e) => { const h = handle(e.target.value); if (h) setPage("handles", p.key, `@${h}`); }} placeholder="@yourname" maxLength={160} autoCapitalize="none" autoCorrect="off" spellCheck={false} />
                                                    </label>
                                                    <label className={styles.field}>
                                                        <span>Followers</span>
                                                        <input value={a.followers[p.key]} onChange={(e) => setPage("followers", p.key, e.target.value)} placeholder="120K" maxLength={12} aria-label={`${p.label} followers`} />
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {key === "niches" && <Chips label="What you make" options={NICHES} on={a.niches} onPick={(v) => toggle("niches", v)} multi />}

                                    {key === "views" && (
                                        <Chips label="Usual views" options={VIEWS} on={[a.views]} onPick={(v) => { set("views", v); window.setTimeout(() => go(step + 1), 320); }} />
                                    )}

                                    {key === "deals" && (
                                        <>
                                            <Chips label="Brand deals so far" options={DEALS} on={[a.deals]} onPick={(v) => set("deals", v)} />
                                            {a.deals && a.deals !== "Not yet" && (
                                                <label className={`${styles.field} ${styles.fieldGap}`}>
                                                    <span>Which ones? <em>optional</em></span>
                                                    <input value={a.brands} onChange={(e) => set("brands", e.target.value)} placeholder="Shein, Duolingo" maxLength={200} />
                                                </label>
                                            )}
                                            <p className={own.sub}>Do you have a manager already?</p>
                                            <Chips label="Do you have a manager already?" options={MANAGED} on={[a.managed]} onPick={(v) => set("managed", v)} />
                                        </>
                                    )}

                                    {key === "rates" && (
                                        <>
                                            <Chips label="Currency" options={[...CURRENCIES, UNSURE]} on={[a.currency]} onPick={(v) => set("currency", v)} />
                                            {a.currency !== UNSURE && (
                                                <div className={`${styles.twoUp} ${styles.fieldGap}`}>
                                                    {priced.map((p) => (
                                                        <label key={p.key} className={styles.field}>
                                                            <span>One {p.label} video</span>
                                                            <input value={a.rates[p.key]} onChange={(e) => setPage("rates", p.key, e.target.value)} placeholder="500" inputMode="decimal" maxLength={12} />
                                                        </label>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}

                                    {key === "help" && <Chips label="What would help" options={HELP} on={a.help} onPick={(v) => toggle("help", v)} multi />}

                                    {key === "you" && (
                                        <div className={styles.fields}>
                                            <div className={styles.twoUp}>
                                                <label className={styles.field}>
                                                    <span>{a.adult === "Not yet" ? "Parent or guardian's email" : "Email"}</span>
                                                    <input type="email" value={a.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" maxLength={120} />
                                                </label>
                                                <label className={styles.field}>
                                                    <span>WhatsApp or phone <em>optional</em></span>
                                                    <input type="tel" value={a.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" maxLength={40} />
                                                </label>
                                            </div>
                                            <div className={styles.field}>
                                                <span>Anything else <em>optional</em></span>
                                                <div
                                                    className={styles.noteBox}
                                                    onDragOver={(e) => e.preventDefault()}
                                                    onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files); }}
                                                >
                                                    <textarea
                                                        value={a.note}
                                                        onChange={(e) => set("note", e.target.value)}
                                                        onPaste={(e) => {
                                                            const pasted = Array.from(e.clipboardData.files || []);
                                                            if (pasted.length) { e.preventDefault(); addFiles(pasted); }
                                                        }}
                                                        rows={4}
                                                        maxLength={1800}
                                                        aria-label="Anything else"
                                                        placeholder="Dream brands, your best video. A screenshot of your last 30 days of analytics helps a lot. Paste it or drop it here."
                                                    />
                                                    <div className={styles.noteFoot}>
                                                        <button type="button" className={styles.attach} onClick={() => fileInput.current?.click()}><Paperclip size={15} /> Attach</button>
                                                        <span className={styles.attachHint}>Screenshots or a media kit. Up to 3.</span>
                                                        <input ref={fileInput} type="file" accept={ACCEPT} multiple hidden onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
                                                    </div>
                                                    {files.length > 0 && (
                                                        <ul className={styles.fileList}>
                                                            {files.map((f, i) => (
                                                                <li key={i}>
                                                                    <span>{f.name}</span>
                                                                    <em>{fmtSize(f.size)}</em>
                                                                    <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}><X size={14} /></button>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                                {fileError && <p className={styles.err}>{fileError}</p>}
                                            </div>
                                            <input className={styles.honey} tabIndex={-1} autoComplete="off" aria-hidden value={honey} onChange={(e) => setHoney(e.target.value)} name="website_url_2" />
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {error && <p className={styles.err} role="alert">{error}</p>}

                            <div className={styles.nav}>
                                {step > 0 ? (
                                    <button type="button" className={styles.back} onClick={() => go(step - 1)}><ArrowLeft size={16} /> Back</button>
                                ) : <span />}
                                {last ? (
                                    <button type="button" className={styles.primary} disabled={sending} onClick={send}>
                                        {sending ? "Sending…" : "Send it to us"} {!sending && <ArrowUpRight size={18} />}
                                    </button>
                                ) : (
                                    <button type="button" className={styles.primary} onClick={next}>
                                        {!done[key] && !missing(key) ? "Skip" : "Continue"} <ArrowRight size={18} />
                                    </button>
                                )}
                            </div>
                            <p className={styles.alt}>
                                <span>Rather email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span>
                            </p>
                        </>
                    )}
                </section>

                <aside className={styles.paperCol}>{card}</aside>
            </div>

            {/* Phone: the card lives in a bar along the bottom and opens over the page. */}
            {!sent && (
                <div className={styles.dock}>
                    <button type="button" className={styles.dockBar} onClick={() => setCardOpen(true)}>
                        <span>Your creator card</span>
                        <span className={styles.dockCount}>{doneCount} of {STEPS.length}</span>
                        <ChevronUp size={18} />
                    </button>
                </div>
            )}
            <AnimatePresence>
                {cardOpen && (
                    <motion.div className={styles.sheet} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCardOpen(false)}>
                        <motion.div className={styles.sheetInner} initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} onClick={(e) => e.stopPropagation()}>
                            <button type="button" className={styles.sheetClose} onClick={() => setCardOpen(false)} aria-label="Close"><X size={18} /></button>
                            {card}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            {sent && <div className={styles.sentPaperPhone}>{card}</div>}
        </main>
    );
}

function Chips({ label, options, on, onPick, multi = false }: { label: string; options: string[]; on: string[]; onPick: (v: string) => void; multi?: boolean }) {
    return (
        <div className={styles.chips} role="group" aria-label={label}>
            {options.map((o) => {
                const active = on.includes(o);
                return (
                    <button key={o} type="button" aria-pressed={active} className={`${styles.chip} ${active ? styles.chipOn : ""}`} onClick={() => onPick(o)}>
                        {multi && <span className={styles.box}>{active && <Check size={12} strokeWidth={3} />}</span>}
                        {o}
                    </button>
                );
            })}
        </div>
    );
}

function CreatorCard({ a, pages, done }: { a: Answers; pages: { key: string; label: string; handle: string; count: string }[]; done: number }) {
    const name = a.name.trim() || (pages[0]?.handle ?? "");
    const reach = pages.reduce((n, p) => n + parseCount(p.count), 0);
    return (
        <div>
            <p className={own.label}>How brands would see you</p>
            <div className={own.card}>
                <div className={own.ring} style={{ ["--done" as string]: `${Math.round(done * 100)}%` }}>
                    <span className={name ? "" : own.empty}>{(Array.from(name)[0] || "?").toUpperCase()}</span>
                </div>
                <p className={`${own.name} ${name ? "" : own.empty}`}>{name || "Your name"}</p>
                <div className={own.handles}>
                    {pages.length ? pages.map((p) => <span key={p.key}><b>{p.label}</b>@{p.handle}</span>) : <span className={own.empty}>@yourname</span>}
                </div>
                <dl className={own.stats}>
                    <div><dt>Followers</dt><dd className={reach ? "" : own.empty}>{reach ? short(reach) : "0"}</dd></div>
                    <div><dt>Usual views</dt><dd className={a.views ? "" : own.empty}>{a.views || "0"}</dd></div>
                </dl>
                {a.niches.length > 0 && <div className={own.tags}>{a.niches.map((n) => <span key={n}>{n}</span>)}</div>}
            </div>
            <p className={own.under}>Nothing to pay. We earn a share of the deals we bring you.</p>
        </div>
    );
}
