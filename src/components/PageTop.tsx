/* eslint-disable @next/next/no-img-element */
// The opening of every inside page: headline, one line, what to do next, and
// one photo of ours when it helps.
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { Mark } from "@/components/Logo";
import s from "./PageTop.module.css";

type Props = { title: ReactNode; text?: ReactNode; children?: ReactNode; photo?: { src: string; alt: string; note?: string; tall?: boolean }; side?: ReactNode };

export default function PageTop({ title, text, children, photo, side }: Props) {
  return (
    <>
      <Navbar />
      <section className={`${s.top} ${side ? s.half : photo ? "" : s.plain}`}>
        <Mark className={s.shape} />
        <div className={s.words}>
          <h1 className="h-xl">{title}</h1>
          {text && <div className={`lede ${s.text}`}>{text}</div>}
          {children && <div className={s.go}>{children}</div>}
        </div>
        {side}
        {photo && <figure className={photo.tall ? s.tall : undefined}><img src={photo.src} alt={photo.alt} />{photo.note && <figcaption>{photo.note}</figcaption>}</figure>}
      </section>
    </>
  );
}
