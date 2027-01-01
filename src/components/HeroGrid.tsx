"use client";

// Homepage hero wall (Xander, 2026-11-16): real posted BV campaigns behind the
// headline. Every clip is one continuous shot (no scene cut inside it), 2.5 to
// 8 seconds, silent, fading up from dark and back down at its ends, so a loop
// is a soft dip, never a jump. Columns flow continuously, alternating up and
// down. Clips live in /public/hero-clips: 5 MB for computers, and a "-sm" copy of
// each for phones (1.4 MB). Each clip downloads once and every tile shares it.

import { useEffect, useRef, useState } from "react";

const CLIP = (name: string) => `/hero-clips/${name}.webm`;

// Ten deals, at most two clips each, ordered so brands alternate.
const DEALS: string[][] = [
    [CLIP("temu-aknation444-s1"), CLIP("temu-aknation444-s2")],
    [CLIP("polybuzz-nikscopes-s1"), CLIP("polybuzz-nikscopes-s2")],
    [CLIP("darryring-ayeshaad-s1"), CLIP("darryring-ayeshaad-s2")],
    [CLIP("aliexpress-africanamericanfam-s1"), CLIP("aliexpress-africanamericanfam-s2")],
    [CLIP("polybuzz-baysolive-s1"), CLIP("polybuzz-baysolive-s2")],
    [CLIP("temu-rodrivals-s1"), CLIP("temu-rodrivals-s2")],
    [CLIP("darryring-alixasmr-s1"), CLIP("darryring-alixasmr-s2")],
    [CLIP("polybuzz-ninjszn-s1"), CLIP("polybuzz-ninjszn-s2")],
    [CLIP("darryring-sandiec-s1"), CLIP("darryring-sandiec-s2")],
    [CLIP("polybuzz-slfcinz-s1")],
];

// Who is in each clip, shown next to the light: "temu-aknation444-s1" -> AKnation444 x Temu.
const CREATORS: Record<string, string> = {
    aknation444: "AKnation444", nikscopes: "Nikscopes", ayeshaad: "AyeeShaad", africanamericanfam: "Africanamericanfam", baysolive: "Baysolive",
    rodrivals: "RodRivals", alixasmr: "AlixASMR", ninjszn: "Ninjszn", sandiec: "SandieC", slfcinz: "Slfcinz",
};
const BRANDS: Record<string, string> = { temu: "Temu", polybuzz: "PolyBuzz", darryring: "DarryRing", aliexpress: "AliExpress" };
function clipLabel(src: string) {
    const [brand, creator] = (src.match(/hero-clips\/([a-z0-9]+)-([a-z0-9]+)-/) || []).slice(1);
    return brand && creator ? `${CREATORS[creator]} x ${BRANDS[brand]}` : "";
}

const COLUMNS = 6;
const PER_COLUMN = 4;
// The wall plays at full strength under a dark sheet; the light is a hole in it.
const DIM = "rgba(15,15,15,.835)";
const LOOP_SECONDS = 60;

// Four different deals per column; neighbouring columns share none. Each tile
// starts at its own point so the fades never pulse together.
function columnClips(c: number): string[] {
    return Array.from({ length: PER_COLUMN }, (_, r) => {
        const n = c * PER_COLUMN + r;
        const deal = DEALS[n % DEALS.length];
        return deal[Math.floor(n / DEALS.length) % deal.length];
    });
}

export default function HeroGrid() {
    const [motionOk, setMotionOk] = useState(true);
    // Speed (2026-11-18): the clips start after the page has loaded, so the
    // headline shows first, and phones skip the two edge columns they hide
    // anyway (they used to download them regardless).
    const [ready, setReady] = useState(false);
    const [wide, setWide] = useState(false);
    const [clipUrls, setClipUrls] = useState<Record<string, string>>({});
    const root = useRef<HTMLDivElement>(null);
    const label = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 761px)");
        const update = () => setWide(mq.matches);
        update();
        mq.addEventListener("change", update);
        let t: ReturnType<typeof setTimeout> | undefined;
        const go = () => { t = setTimeout(() => setReady(true), 300); };
        if (document.readyState === "complete") go();
        else window.addEventListener("load", go, { once: true });
        return () => {
            mq.removeEventListener("change", update);
            window.removeEventListener("load", go);
            if (t) clearTimeout(t);
        };
    }, []);

    // One download per clip (2027-01-01): the same clip sits in several tiles,
    // and each tile used to fetch its own copy.
    useEffect(() => {
        if (!ready) return;
        const stop = new AbortController();
        const made: string[] = [];
        const cols = Array.from({ length: COLUMNS }, (_, c) => c).filter((c) => wide || (c > 0 && c < COLUMNS - 1));
        const queue = [...new Set(cols.flatMap(columnClips))];
        const worker = async () => {
            for (let src = queue.shift(); src && !stop.signal.aborted; src = queue.shift()) {
                try {
                    const res = await fetch(wide ? src : src.replace(".webm", "-sm.webm"), { signal: stop.signal });
                    if (!res.ok) continue;
                    const url = URL.createObjectURL(await res.blob());
                    made.push(url);
                    const key = src;
                    setClipUrls((prev) => ({ ...prev, [key]: url }));
                } catch {
                    // That tile stays dark.
                }
            }
        };
        for (let i = 0; i < 3; i++) worker();
        return () => {
            stop.abort();
            made.forEach((u) => URL.revokeObjectURL(u));
            setClipUrls({});
        };
    }, [ready, wide]);

    // Nothing plays while the hero is off screen.
    useEffect(() => {
        const box = root.current;
        if (!box) return;
        const io = new IntersectionObserver(([e]) => {
            box.querySelectorAll("video").forEach((v) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
        });
        io.observe(box);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setMotionOk(!mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    // The light (2026-12-22): follows the mouse and names the clip under it.
    // Until the mouse moves, and after it leaves, it drifts along the sides on
    // its own. Mouse only, so phones keep the plain wall.
    useEffect(() => {
        const box = root.current;
        const tag = label.current;
        const hero = box?.closest("section");
        if (!box || !tag || !hero || !motionOk || !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return;
        let raf = 0;
        let over = false;
        let onText = false;
        let seen = 0;
        let x = box.clientWidth * 0.1;
        let y = box.clientHeight * 0.5;
        let tx = x;
        let ty = y;
        const nameClip = () => {
            const b = box.getBoundingClientRect();
            const px = tx + b.left;
            const py = ty + b.top;
            const hit = over && !onText && Array.from(box.querySelectorAll<HTMLElement>("[data-clip]")).find((el) => {
                const r = el.getBoundingClientRect();
                return px >= r.left && px <= r.right && py >= r.top && py <= r.bottom;
            });
            if (hit) tag.textContent = hit.dataset.clip || "";
            tag.style.opacity = hit ? "1" : "0";
            // Near the right edge the name sits on the other side of the mouse.
            tag.style.setProperty("--tx", tx + tag.offsetWidth + 32 > b.width ? `${-tag.offsetWidth - 20}px` : "20px");
        };
        const frame = (t: number) => {
            raf = requestAnimationFrame(frame);
            if (!over) {
                const a = t / 5200;
                tx = box.clientWidth * (0.5 + 0.41 * Math.cos(a));
                ty = box.clientHeight * (0.52 + 0.34 * Math.sin(a * 1.7));
            }
            const ease = over ? 0.16 : 0.03;
            x += (tx - x) * ease;
            y += (ty - y) * ease;
            box.style.setProperty("--lx", `${x.toFixed(1)}px`);
            box.style.setProperty("--ly", `${y.toFixed(1)}px`);
            if (t - seen > 90) { seen = t; nameClip(); }
        };
        const move = (e: PointerEvent) => {
            const b = box.getBoundingClientRect();
            tx = e.clientX - b.left;
            ty = e.clientY - b.top;
            over = true;
            // Quiet behind the headline and buttons.
            onText = Math.hypot((tx - b.width / 2) / (b.width * 0.27), (ty - b.height / 2) / (b.height * 0.36)) < 1;
        };
        const leave = () => { over = false; };
        const io = new IntersectionObserver(([e]) => {
            cancelAnimationFrame(raf);
            if (e.isIntersecting) raf = requestAnimationFrame(frame);
        });
        io.observe(hero);
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", leave);
        box.classList.add("bv-hero-lit");
        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            hero.removeEventListener("pointermove", move);
            hero.removeEventListener("pointerleave", leave);
            box.classList.remove("bv-hero-lit");
        };
    }, [motionOk]);

    return (
        <div ref={root} aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", overflow: "hidden" }}>
            <style>{`
                @keyframes bvHeroUp { from { transform: translateY(0); } to { transform: translateY(-50%); } }
                @keyframes bvHeroDown { from { transform: translateY(-50%); } to { transform: translateY(0); } }
                @media (max-width: 760px) { .bv-hero-edge { display: none; } }
                .bv-hero-dim { position: absolute; inset: 0; background: ${DIM}; }
                .bv-hero-lit .bv-hero-dim {
                    -webkit-mask-image: radial-gradient(circle 340px at var(--lx) var(--ly), rgba(0,0,0,.04) 0%, rgba(0,0,0,.14) 42%, #000 100%);
                    mask-image: radial-gradient(circle 340px at var(--lx) var(--ly), rgba(0,0,0,.04) 0%, rgba(0,0,0,.14) 42%, #000 100%);
                }
                .bv-hero-tag {
                    position: absolute; left: 0; top: 0; opacity: 0; white-space: nowrap;
                    transform: translate(calc(var(--lx, 0px) + var(--tx, 20px)), calc(var(--ly, 0px) + 20px));
                    padding: .5rem .85rem; border-radius: 100px; background: var(--accent); color: #000;
                    font-size: .8rem; font-weight: 750; line-height: 1.2; transition: opacity .2s ease;
                }
            `}</style>
            <div style={{ position: "absolute", inset: 0, display: "flex", gap: "10px", padding: "0 10px" }}>
                {Array.from({ length: COLUMNS }, (_, c) => {
                    const edge = c === 0 || c === COLUMNS - 1;
                    if (edge && !wide) return null;
                    const clips = columnClips(c);
                    const strip = [...clips, ...clips]; // twice, so the loop has no seam
                    const speed = Math.round(LOOP_SECONDS * (0.9 + (c % 3) * 0.1));
                    return (
                        <div
                            key={c}
                            className={edge ? "bv-hero-edge" : undefined}
                            style={{ flex: "1 1 0", minWidth: 0, position: "relative", overflow: "hidden" }}
                        >
                            <div
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    animation: motionOk ? `${c % 2 === 0 ? "bvHeroUp" : "bvHeroDown"} ${speed}s linear infinite` : "none",
                                    animationDelay: `-${c * 7}s`,
                                }}
                            >
                                {strip.map((src, i) => (
                                    <div
                                        key={i}
                                        data-clip={clipLabel(src)}
                                        style={{ position: "relative", aspectRatio: "9 / 16", marginBottom: "10px", borderRadius: "14px", overflow: "hidden", background: "#141414" }}
                                    >
                                        {clipUrls[src] && <video
                                            src={clipUrls[src]}
                                            onLoadedMetadata={(e) => { const v = e.currentTarget; v.currentTime = ((c * 3 + (i % PER_COLUMN) * 5) % 4) % (v.duration || 4); }}
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            preload="auto"
                                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                                        />}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="bv-hero-dim" />
            {/* A dark glow behind the headline so it always reads. */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "radial-gradient(ellipse 46% 52% at 50% 50%, rgba(11,11,11,.92) 0%, rgba(11,11,11,.66) 45%, rgba(11,11,11,0) 100%)",
                }}
            />
            <div ref={label} className="bv-hero-tag" />
        </div>
    );
}
