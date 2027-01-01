"use client";

// "Send a brief" (Xander + Cory, 2026-12-16). Replaces Contact for brands.
// One question at a time on the left; on the right the brief writes itself
// as a document, so the brand sees exactly what lands with us. It posts to
// the BV dashboard (/api/site-brief), which puts it on Potential deals and
// buzzes Xander's and Cory's phones.

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronUp, Paperclip, Upload, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import { driveCreators } from "@/lib/drive-content";
import { CONTACT_EMAIL } from "@/lib/content-defaults";
import { clearShortlist } from "@/lib/shortlist";
import { track } from "@/lib/track";
import styles from "./brief.module.css";

const ENDPOINT = process.env.NEXT_PUBLIC_BRIEF_ENDPOINT || "https://dash.beyondvisionltd.org/api/site-brief";

const PLATFORMS = ["TikTok", "Instagram", "YouTube Shorts", "Not sure yet"];
const GOALS = ["Launch something new", "Drive sales or downloads", "Get the brand known", "Content for our own ads", "Something else"];
const REGIONS = ["UK", "US", "Europe", "Worldwide"];
const COUNTS = ["1", "2 to 5", "6 to 15", "15+", "Not sure"];
const TIMINGS = ["As soon as possible", "This month", "Next month", "In 2 to 3 months", "Not sure yet"];
const BUDGETS = ["Under 2k", "2k to 5k", "5k to 15k", "15k to 50k", "50k+"];
const NOT_SURE_BUDGET = "Not sure, tell us what it costs";
const MAX_FILES = 3;
const MAX_BYTES = 12 * 1024 * 1024;
const ACCEPT = ".pdf,.png,.jpg,.jpeg,.gif,.webp,.docx,.pptx,.xlsx";

const ROSTER = driveCreators
    .filter((c) => c.id !== "realglorious-500k")
    .map((c) => ({ id: c.id, name: c.name, followers: c.followers, tiktok: c.tiktokUrl || "", img: `/drive-content/creators/${c.id}.webp` }));

type Attached = { name: string; size: number; data: string };

type Brief = {
    brand: string;
    website: string;
    platforms: string[];
    goal: string;
    regions: string[];
    audience: string;
    creatorCount: string;
    creators: string[];
    timing: string;
    currency: "$" | "£";
    budget: string;
    name: string;
    email: string;
    phone: string;
    message: string;
};

const EMPTY: Brief = {
    brand: "", website: "", platforms: [], goal: "", regions: [], audience: "", creatorCount: "", creators: [],
    timing: "", currency: "$", budget: "", name: "", email: "", phone: "", message: "",
};

const STEPS = [
    { key: "brand", q: "Who's the brand?", hint: "The name you'd like creators to say out loud." },
    { key: "platforms", q: "Where should it run?", hint: "Pick as many as you like." },
    { key: "goal", q: "What's the campaign for?", hint: "The one thing it has to do." },
    { key: "audience", q: "Who do you want to reach?", hint: "Where they live, and anything else that matters." },
    { key: "creators", q: "How many creators?", hint: "Tap anyone from our roster you'd like us to check first." },
    { key: "timing", q: "When should it go live?", hint: "Roughly is fine." },
    { key: "budget", q: "What's the budget?", hint: "For the whole campaign. It tells us which creators fit, nothing else." },
    { key: "you", q: "Last bit. Where do we reply?", hint: "Add anything else, or attach a brief you already have." },
] as const;

// A function replacer: "$" + "$1" as a replace string is read as a literal "$1".
const withCur = (s: string, cur: string) => s.replace(/\d+k\+?/g, (m) => cur + m);
const budgetLabel = (b: Brief) =>
    !b.budget ? "" : b.budget === NOT_SURE_BUDGET ? "Not sure yet" : withCur(b.budget, b.currency);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function fmtSize(n: number) {
    return n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

export default function BriefPage() {
    return (
        <Suspense fallback={<div className={styles.page} />}>
            <BriefFlow />
        </Suspense>
    );
}

function BriefFlow() {
    const params = useSearchParams();
    const [step, setStep] = useState(0);
    const [dir, setDir] = useState(1);
    const [b, setB] = useState<Brief>(EMPTY);
    const [files, setFiles] = useState<Attached[]>([]);
    const [fileError, setFileError] = useState("");
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [paperOpen, setPaperOpen] = useState(false);
    // "Upload my brief" (2027-01-01): a brand with a finished brief sends it from one short screen.
    const [quick, setQuick] = useState(false);
    const [honey, setHoney] = useState("");
    const loadedAt = useRef<number>(0);
    const [ref, setRef] = useState("");
    const [today, setToday] = useState("");
    const fileInput = useRef<HTMLInputElement>(null);

    useEffect(() => {
        loadedAt.current = Date.now();
        const d = new Date();
        setToday(d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }));
        setRef(`BV-${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
        // Coming from a creator's page: they're already picked.
        const talent = params.get("talent");
        if (talent) {
            const hit = ROSTER.find((r) => r.name.toLowerCase() === decodeURIComponent(talent).toLowerCase());
            if (hit) setB((prev) => ({ ...prev, creators: [hit.id] }));
        }
        // From the shortlist (?creators=a,b) or the campaign planner (?budget=&count=).
        const creators = (params.get("creators") || "").split(",").filter((id) => ROSTER.some((r) => r.id === id));
        const budget = BUDGETS.find((x) => x === params.get("budget"));
        const count = COUNTS.find((x) => x === params.get("count"));
        if (creators.length || budget || count) {
            setB((prev) => ({ ...prev, creators: creators.length ? creators : prev.creators, budget: budget || prev.budget, creatorCount: count || prev.creatorCount }));
        }
    }, [params]);

    const set = <K extends keyof Brief>(k: K, v: Brief[K]) => { setError(""); setB((prev) => ({ ...prev, [k]: v })); };
    // "Not sure yet" and "Worldwide" stand alone: picking one clears the rest, and the other way round.
    const ALONE = ["Not sure yet", "Worldwide"];
    const toggle = (k: "platforms" | "regions" | "creators", v: string) =>
        setB((prev) => {
            const cur = prev[k];
            if (cur.includes(v)) return { ...prev, [k]: cur.filter((x) => x !== v) };
            const kept = ALONE.includes(v) ? [] : cur.filter((x) => !ALONE.includes(x));
            return { ...prev, [k]: [...kept, v] };
        });

    const go = (to: number) => {
        if (to > 0 && b.brand.trim()) track("Started a brief");
        setDir(to > step ? 1 : -1);
        setStep(Math.max(0, Math.min(STEPS.length - 1, to)));
        setError("");
    };
    const next = () => go(step + 1);
    const pickAndNext = (k: "goal" | "creatorCount" | "timing" | "budget", v: string, advance = true) => {
        set(k, v);
        if (advance) window.setTimeout(() => go(step + 1), 320);
    };

    const filled = useMemo(() => {
        return {
            brand: !!b.brand.trim(),
            platforms: b.platforms.length > 0,
            goal: !!b.goal,
            audience: b.regions.length > 0 || !!b.audience.trim(),
            creators: !!b.creatorCount || b.creators.length > 0,
            timing: !!b.timing,
            budget: !!b.budget,
            you: !!b.name.trim() && EMAIL_RE.test(b.email.trim()),
        } as Record<string, boolean>;
    }, [b]);
    const doneCount = Object.values(filled).filter(Boolean).length;
    const canContinue = step === 0 ? filled.brand : true;
    const canSend = filled.brand && filled.you && !sending;
    const stepKey = STEPS[step].key;
    const optionalEmpty = step > 0 && step < STEPS.length - 1 && !filled[stepKey];

    const addFiles = async (list: FileList | File[]) => {
        setFileError("");
        setError("");
        const incoming = Array.from(list);
        const room = MAX_FILES - files.length;
        if (room <= 0) return setFileError(`Up to ${MAX_FILES} files.`);
        const take = incoming.slice(0, room);
        const total = files.reduce((n, f) => n + f.size, 0) + take.reduce((n, f) => n + f.size, 0);
        if (total > MAX_BYTES) return setFileError("Files are over 12 MB together. Put a link in your note instead.");
        const read = await Promise.all(
            take.map(
                (f) =>
                    new Promise<Attached>((resolve, reject) => {
                        const r = new FileReader();
                        r.onload = () => resolve({ name: f.name || "screenshot.png", size: f.size, data: String(r.result) });
                        r.onerror = () => reject(r.error);
                        r.readAsDataURL(f);
                    })
            )
        ).catch(() => null);
        if (!read) return setFileError("Couldn't read that file. Try another.");
        setFiles((prev) => [...prev, ...read]);
        if (incoming.length > room) setFileError(`Up to ${MAX_FILES} files.`);
    };

    const openQuick = () => {
        setQuick(true);
        setError("");
        track("Opened Upload my brief");
    };

    const send = async () => {
        if (quick && !files.length && !b.message.trim()) return setError("Add your brief, or paste a link to it.");
        if (quick && !filled.brand) return setError("Add your brand name.");
        if (!canSend) {
            setError(!filled.you ? "Add your name and an email we can reply to." : "Add your brand name on the first step.");
            return;
        }
        setSending(true);
        setError("");
        const picked = ROSTER.filter((r) => b.creators.includes(r.id)).map((r) => ({ name: r.name, tiktok: r.tiktok }));
        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    kind: "brief",
                    brand: b.brand, website: b.website, platforms: b.platforms, goal: b.goal, regions: b.regions,
                    audience: b.audience, creatorCount: b.creatorCount, creators: picked, timing: b.timing,
                    budget: budgetLabel(b), name: b.name, email: b.email, phone: b.phone, message: b.message,
                    files, website_url_2: honey, t: Date.now() - loadedAt.current,
                }),
            });
            const out = await res.json().catch(() => ({}));
            if (!res.ok || !out.ok) throw new Error(out.error || "");
            setSent(true);
            clearShortlist();
            track("Sent a brief");
            setPaperOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (e) {
            const msg = e instanceof Error && e.message ? e.message : "";
            setError(msg || `That didn't send. Email it to ${CONTACT_EMAIL} and we'll pick it up.`);
        } finally {
            setSending(false);
        }
    };

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
            e.preventDefault();
            if (quick || step === STEPS.length - 1) send();
            else if (canContinue) next();
        }
    };

    const pasteFiles = (e: React.ClipboardEvent) => {
        const pasted = Array.from(e.clipboardData.files || []);
        if (pasted.length) { e.preventDefault(); addFiles(pasted); }
    };
    // Used by both ways in: the questions and "Upload my brief".
    const nameAndEmail = (
        <div className={styles.twoUp}>
            <label className={styles.field}>
                <span>Your name</span>
                <input value={b.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" maxLength={80} />
            </label>
            <label className={styles.field}>
                <span>Work email</span>
                <input type="email" value={b.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" maxLength={120} />
            </label>
        </div>
    );
    const fileList = files.length > 0 && (
        <ul className={styles.fileList}>
            {files.map((f, i) => (
                <li key={i}>
                    <span>{f.name}</span>
                    <em>{fmtSize(f.size)}</em>
                    <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}><X size={14} /></button>
                </li>
            ))}
        </ul>
    );
    const trap = <input className={styles.honey} tabIndex={-1} autoComplete="off" aria-hidden value={honey} onChange={(e) => setHoney(e.target.value)} name="website_url_2" />;

    const paper = (
        <Paper b={b} filled={filled} refNo={ref} today={today} sent={sent} files={files} short={quick} onJump={sent || quick ? undefined : (i) => { go(i); setPaperOpen(false); }} />
    );

    return (
        <main className={styles.page}>
            <Navbar />
            <input ref={fileInput} type="file" accept={ACCEPT} multiple hidden aria-label="Add a file" onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
            <div className={styles.shell}>
                <section className={styles.ask} onKeyDown={onKey}>
                    {sent ? (
                        <motion.div className={styles.done} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                            <span className={styles.kicker}>Brief sent</span>
                            <h1 className={styles.q}>We&apos;ve got it.</h1>
                            <p className={styles.lead}>
                                It&apos;s with Cory and Xander now. We&apos;ll reply to <strong>{b.email}</strong> with creators who fit, their rates and when they can post.
                            </p>
                            <div className={styles.doneActions}>
                                <Link href="/case-studies" className={styles.primary}>See our work <ArrowUpRight size={18} /></Link>
                                <Link href="/roster" className={styles.ghost}>Browse the roster</Link>
                            </div>
                        </motion.div>
                    ) : quick ? (
                        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                            <h1 className={styles.q}>Upload your brief</h1>
                            <p className={styles.hint}>We&apos;ll read it and reply with creators who fit, their rates and dates.</p>
                            <div className={styles.fields}>
                                <div>
                                    <button type="button" className={`${styles.drop} ${styles.dropBig}`} onClick={() => fileInput.current?.click()}
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files); }}>
                                        <Upload size={20} />
                                        <span><strong>{files.length ? "Add another file" : "Choose a file"}</strong><em>or drop it here. PDF, deck, Word, Excel or image, up to 12 MB.</em></span>
                                    </button>
                                    {fileList}
                                    {fileError && <p className={styles.err}>{fileError}</p>}
                                </div>
                                <label className={styles.field}>
                                    <span>Brand</span>
                                    <input value={b.brand} onChange={(e) => set("brand", e.target.value)} placeholder="e.g. Glow Labs" maxLength={80} />
                                </label>
                                {nameAndEmail}
                                <div className={styles.field}>
                                    <span>Anything else, or a link to your brief <em>optional</em></span>
                                    <div className={styles.noteBox}>
                                        <textarea value={b.message} onChange={(e) => set("message", e.target.value)} onPaste={pasteFiles} rows={3} maxLength={3000} aria-label="Anything else, or a link to your brief" placeholder="Budget, dates, a Google Drive link. You can paste a screenshot too." />
                                    </div>
                                </div>
                                {trap}
                            </div>
                            {error && <p className={styles.err} role="alert">{error}</p>}
                            <div className={styles.nav}>
                                <button type="button" className={styles.back} onClick={() => { setQuick(false); setError(""); }}><ArrowLeft size={16} /> Back</button>
                                <button type="button" className={styles.primary} disabled={sending} onClick={send}>
                                    {sending ? "Sending…" : "Send brief"} {!sending && <ArrowUpRight size={18} />}
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <>
                            <div className={styles.meter} aria-hidden>
                                {STEPS.map((s, i) => (
                                    <button key={s.key} type="button" tabIndex={-1} onClick={() => go(i)}
                                        className={`${styles.tick} ${i === step ? styles.tickNow : ""} ${filled[s.key] ? styles.tickDone : ""}`} />
                                ))}
                            </div>
                            <span className={styles.kicker}>{String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}</span>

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

                                    {stepKey === "brand" && (
                                        <div className={styles.fields}>
                                            <button type="button" className={styles.drop} onClick={openQuick}>
                                                <Upload size={20} />
                                                <span><strong>Upload my brief</strong><em>Already have one? Send it and skip the questions.</em></span>
                                                <ArrowRight size={18} />
                                            </button>
                                            <label className={styles.field}>
                                                <span>Brand</span>
                                                <input autoFocus value={b.brand} onChange={(e) => set("brand", e.target.value)} placeholder="e.g. Glow Labs" maxLength={80} />
                                            </label>
                                            <label className={styles.field}>
                                                <span>Website or socials <em>optional</em></span>
                                                <input value={b.website} onChange={(e) => set("website", e.target.value)} placeholder="glowlabs.com" maxLength={160} />
                                            </label>
                                        </div>
                                    )}

                                    {stepKey === "platforms" && (
                                        <Chips options={PLATFORMS} on={b.platforms} onPick={(v) => toggle("platforms", v)} multi />
                                    )}

                                    {stepKey === "goal" && <Chips options={GOALS} on={[b.goal]} onPick={(v) => pickAndNext("goal", v)} />}

                                    {stepKey === "audience" && (
                                        <>
                                            <Chips options={REGIONS} on={b.regions} onPick={(v) => toggle("regions", v)} multi />
                                            <label className={`${styles.field} ${styles.fieldGap}`}>
                                                <span>Anyone in particular? <em>optional</em></span>
                                                <input value={b.audience} onChange={(e) => set("audience", e.target.value)} placeholder="e.g. women 18 to 24 who are into skincare" maxLength={300} />
                                            </label>
                                        </>
                                    )}

                                    {stepKey === "creators" && (
                                        <>
                                            <Chips options={COUNTS} on={[b.creatorCount]} onPick={(v) => set("creatorCount", v)} />
                                            <div className={styles.rosterHead}>
                                                <span>From our roster <em>optional</em></span>
                                                {b.creators.length > 0 && <span className={styles.pickedCount}>{b.creators.length} picked</span>}
                                            </div>
                                            <div className={styles.roster}>
                                                {ROSTER.map((r) => {
                                                    const on = b.creators.includes(r.id);
                                                    return (
                                                        <button key={r.id} type="button" className={`${styles.face} ${on ? styles.faceOn : ""}`} onClick={() => toggle("creators", r.id)} aria-pressed={on} title={`${r.name}, ${r.followers}`}>
                                                            <span className={styles.faceImg}>
                                                                <Image src={r.img} alt="" fill sizes="96px" />
                                                                {on && <span className={styles.faceCheck}><Check size={14} strokeWidth={3} /></span>}
                                                            </span>
                                                            <span className={styles.faceName}>{r.name}</span>
                                                            <span className={styles.faceMeta}>{r.followers}</span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </>
                                    )}

                                    {stepKey === "timing" && <Chips options={TIMINGS} on={[b.timing]} onPick={(v) => pickAndNext("timing", v)} />}

                                    {stepKey === "budget" && (
                                        <>
                                            <div className={styles.currency} role="group" aria-label="Currency">
                                                {(["$", "£"] as const).map((c) => (
                                                    <button key={c} type="button" className={b.currency === c ? styles.curOn : ""} onClick={() => set("currency", c)}>
                                                        {c === "$" ? "$ USD" : "£ GBP"}
                                                    </button>
                                                ))}
                                            </div>
                                            <Chips
                                                options={[...BUDGETS.map((x) => withCur(x, b.currency)), NOT_SURE_BUDGET]}
                                                on={[b.budget === NOT_SURE_BUDGET ? NOT_SURE_BUDGET : withCur(b.budget, b.currency)]}
                                                onPick={(v) => pickAndNext("budget", v === NOT_SURE_BUDGET ? v : v.replace(/[$£]/g, ""))}
                                            />
                                        </>
                                    )}

                                    {stepKey === "you" && (
                                        <div className={styles.fields}>
                                            {nameAndEmail}
                                            <label className={styles.field}>
                                                <span>Phone or WhatsApp <em>optional</em></span>
                                                <input type="tel" value={b.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" maxLength={40} />
                                            </label>
                                            <div className={styles.field}>
                                                <span>Anything else <em>optional</em></span>
                                                <div
                                                    className={styles.noteBox}
                                                    onDragOver={(e) => e.preventDefault()}
                                                    onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files); }}
                                                >
                                                    <textarea
                                                        value={b.message}
                                                        onChange={(e) => set("message", e.target.value)}
                                                        onPaste={pasteFiles}
                                                        rows={4}
                                                        maxLength={3000}
                                                        placeholder="The product, must-haves, creators you like, links. Paste a screenshot or drop your brief here."
                                                    />
                                                    <div className={styles.noteFoot}>
                                                        <button type="button" className={styles.attach} onClick={() => fileInput.current?.click()}>
                                                            <Paperclip size={15} /> Attach
                                                        </button>
                                                        <span className={styles.attachHint}>PDF, deck, image. Up to 3.</span>
                                                    </div>
                                                    {fileList}
                                                </div>
                                                {fileError && <p className={styles.err}>{fileError}</p>}
                                            </div>
                                            {trap}
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {error && <p className={styles.err}>{error}</p>}

                            <div className={styles.nav}>
                                {step > 0 ? (
                                    <button type="button" className={styles.back} onClick={() => go(step - 1)}><ArrowLeft size={16} /> Back</button>
                                ) : <span />}
                                {step < STEPS.length - 1 ? (
                                    <button type="button" className={styles.primary} disabled={!canContinue} onClick={next}>
                                        {optionalEmpty ? "Skip" : "Continue"} <ArrowRight size={18} />
                                    </button>
                                ) : (
                                    <button type="button" className={styles.primary} disabled={sending} onClick={send}>
                                        {sending ? "Sending…" : "Send brief"} {!sending && <ArrowUpRight size={18} />}
                                    </button>
                                )}
                            </div>
                            <p className={styles.alt}>
                                <span>Rather email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span>
                                <span className={styles.dot}>·</span>
                                <span>Creator? <Link href="/contact?type=creator">Join the roster</Link></span>
                            </p>
                        </>
                    )}
                </section>

                <aside className={styles.paperCol}>{paper}</aside>
            </div>

            {/* Phone: the brief lives in a bar along the bottom and opens over the page. */}
            {!sent && !quick && (
                <div className={styles.dock}>
                    <button type="button" className={styles.dockBar} onClick={() => setPaperOpen(true)}>
                        <span>Your brief</span>
                        <span className={styles.dockCount}>{doneCount} of {STEPS.length}</span>
                        <ChevronUp size={18} />
                    </button>
                </div>
            )}
            <AnimatePresence>
                {paperOpen && (
                    <motion.div className={styles.sheet} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPaperOpen(false)}>
                        <motion.div className={styles.sheetInner} initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} onClick={(e) => e.stopPropagation()}>
                            <button type="button" className={styles.sheetClose} onClick={() => setPaperOpen(false)} aria-label="Close"><X size={18} /></button>
                            {paper}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            {sent && <div className={styles.sentPaperPhone}>{paper}</div>}
        </main>
    );
}

function Chips({ options, on, onPick, multi = false }: { options: string[]; on: string[]; onPick: (v: string) => void; multi?: boolean }) {
    return (
        <div className={styles.chips} role={multi ? "group" : "radiogroup"}>
            {options.map((o) => {
                const active = on.includes(o);
                return (
                    <button key={o} type="button" role={multi ? undefined : "radio"} aria-checked={multi ? undefined : active} aria-pressed={multi ? active : undefined}
                        className={`${styles.chip} ${active ? styles.chipOn : ""}`} onClick={() => onPick(o)}>
                        {multi && <span className={styles.box}>{active && <Check size={12} strokeWidth={3} />}</span>}
                        {o}
                    </button>
                );
            })}
        </div>
    );
}

function Paper({ b, filled, refNo, today, sent, files, short = false, onJump }: {
    b: Brief; filled: Record<string, boolean>; refNo: string; today: string; sent: boolean; files: Attached[]; short?: boolean; onJump?: (i: number) => void;
}) {
    const picked = ROSTER.filter((r) => b.creators.includes(r.id)).map((r) => r.name);
    const rows: { k: string; label: string; value: string; i: number }[] = [
        { k: "brand", label: "Brand", value: [b.brand.trim(), b.website.trim()].filter(Boolean).join(", "), i: 0 },
        { k: "platforms", label: "On", value: b.platforms.join(", "), i: 1 },
        { k: "goal", label: "For", value: b.goal, i: 2 },
        { k: "audience", label: "Reaching", value: [b.regions.join(", "), b.audience.trim()].filter(Boolean).join("; "), i: 3 },
        { k: "creators", label: "Creators", value: b.creatorCount && picked.length ? `${b.creatorCount}, incl. ${picked.join(", ")}` : b.creatorCount || picked.join(", "), i: 4 },
        { k: "timing", label: "Live", value: b.timing, i: 5 },
        { k: "budget", label: "Budget", value: budgetLabel(b), i: 6 },
        { k: "you", label: "From", value: [b.name.trim(), b.email.trim()].filter(Boolean).join(", "), i: 7 },
    ];
    return (
        <div className={`${styles.paper} ${sent ? styles.paperSent : ""}`}>
            <div className={styles.paperHead}>
                <span className={styles.paperMark}>BEYOND VISION</span>
                <span>CAMPAIGN BRIEF</span>
            </div>
            <div className={styles.paperMeta}>
                <span>{refNo || "BV-0000-0000"}</span>
                <span>{today}</span>
            </div>
            <ol className={styles.paperRows}>
                {rows.filter((r) => !short || r.value || r.k === "brand" || r.k === "you").map((r) => (
                    <li key={r.k}>
                        <button type="button" disabled={!onJump} onClick={() => onJump?.(r.i)} className={styles.paperRow}>
                            <span className={styles.paperLabel}>{r.label}</span>
                            {filled[r.k] || r.value ? (
                                <span className={styles.paperValue}><mark>{r.value}</mark></span>
                            ) : (
                                <span className={styles.paperBlank} />
                            )}
                        </button>
                    </li>
                ))}
            </ol>
            {(b.message.trim() || files.length > 0) && (
                <div className={styles.paperNote}>
                    {b.message.trim() && <p>{b.message.trim().slice(0, 220)}{b.message.trim().length > 220 ? "…" : ""}</p>}
                    {files.length > 0 && <p className={styles.paperFiles}>{files.length} attached: {files.map((f) => f.name).join(", ")}</p>}
                </div>
            )}
            <div className={styles.paperFoot}>
                <span>To: Cory &amp; Xander</span>
                <span>Reply with creators, rates, dates</span>
            </div>
            <AnimatePresence>
                {sent && (
                    <motion.div className={styles.stamp} initial={{ scale: 2.2, opacity: 0, rotate: -24 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}>
                        RECEIVED
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
