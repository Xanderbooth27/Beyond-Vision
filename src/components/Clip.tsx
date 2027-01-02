"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";

/** A silent loop from /public/reel: 720 wide on a computer, 540 on a phone. The
 *  still shows first; the video loads after the page has, and only when `on`. */
export default function Clip({ name, on = true }: { name: string; on?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!on || src) return;
    const load = () => setSrc(`/reel/${name}-${window.matchMedia("(max-width: 700px)").matches ? 540 : 720}.mp4`);
    if (document.readyState === "complete") {
      const t = window.setTimeout(load, 60);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, [name, on, src]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    if (on) v.play().catch(() => {});
    else v.pause();
  }, [on, src]);

  return (
    <>
      <img src={`/reel/${name}-720.webp`} alt="" />
      {src && <video ref={ref} src={src} autoPlay muted loop playsInline />}
    </>
  );
}
