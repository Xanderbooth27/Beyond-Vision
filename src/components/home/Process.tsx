"use client";

/* eslint-disable @next/next/no-img-element */

// How a campaign runs, shown on the page brands really get from us (the
// dashboard's brand link: same layout, statuses and words). It can be pressed:
// open the draft, approve it or ask for a change. Nothing is sent anywhere.
import { useState } from "react";
import { Play } from "lucide-react";
import Clip from "@/components/Clip";
import s from "./Process.module.css";

const STEPS: [string, string][] = [
  ["Send a brief", "Eight short questions, or upload the one you already have."],
  ["Choose your creators", "We send people who fit, the views they usually get and their rate."],
  ["Approve the videos", "You watch every draft. Nothing is posted without your yes."],
  ["Get the results", "Views, likes and comments for every video, kept up to date."],
];

type Answer = "" | "approved" | "changes";
const STATUS = {
  "": ["review", "Ready for your review"],
  approved: ["approved", "Approved"],
  changes: ["review", "Changes requested"],
} as const;

const DRAFT = "/reel/darryring-sandiec-720.webp";

export default function Process({ title = "You approve every video before it goes live" }: { title?: string }) {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState<Answer>("");
  const [kind, label] = STATUS[answer];
  const waiting = answer === "";

  const sandie = (
    <div className={`${s.row} ${waiting ? s.wait : ""}`}>
      <img src={DRAFT} alt="" className={s.low} />
      <p><b>@sandiecameron</b><span>1x TikTok</span></p>
      <em data-kind={kind}>{label}</em>
      <button type="button" className={waiting ? s.dark : s.plain} onClick={() => setOpen(true)}>
        <Play size={13} fill="currentColor" strokeWidth={0} /> {waiting ? "Review draft" : "Draft 1"}
      </button>
    </div>
  );

  return (
    <section className={s.process}>
      <h2 className="h-l">{title}</h2>
      <ol className={s.steps}>
        {STEPS.map(([h, t], i) => <li key={h}><span>{i + 1}</span><h3 className="h-m">{h}</h3><p>{t}</p></li>)}
      </ol>

      <div className={s.app} role="group" aria-label="Example of the page you get for your campaign">
        <aside className={s.menu}>
          <p className={s.logo}>Beyond<b>Vision</b></p>
          <span className={s.here}>Campaigns</span>
          <span>Messages</span>
          <span>Briefs</span>
          <span className={s.start}>Start a new campaign</span>
        </aside>

        <div className={s.main}>
          {open ? (
            <>
              <button type="button" className={s.back} onClick={() => setOpen(false)}>← All creators</button>
              <h3>@sandiecameron</h3>
              <div className={s.review}>
                <div className={s.player}><Clip name="darryring-sandiec" /></div>
                <div className={s.panel}>
                  <div className={s.who}><img src={DRAFT} alt="" className={s.low} /><p><b>Draft 1</b><span>Sent today</span></p></div>
                  {answer === "approved" && <p className={s.good}>You approved this.</p>}
                  {answer === "changes" && <p className={s.asked}>You asked for changes. The new draft will show up here.</p>}
                  {waiting ? (
                    <div className={s.do}>
                      <button type="button" className={s.dark} onClick={() => setAnswer("approved")}>Approve draft</button>
                      <button type="button" className={s.plain} onClick={() => setAnswer("changes")}>Request changes</button>
                    </div>
                  ) : (
                    <div className={s.do}>
                      <button type="button" className={s.dark} onClick={() => setOpen(false)}>Back to the campaign</button>
                      <button type="button" className={s.undo} onClick={() => setAnswer("")}>Undo</button>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className={s.top}><h3>Your brand</h3><span>Example</span></div>
              <div className={s.nums}><p><b>3</b> Creators</p><p><b>1</b> Live</p><p><b>118K</b> Views</p></div>
              {waiting && <><h4>Waiting for you <i>1</i></h4>{sandie}</>}
              <h4>In progress <i>{waiting ? 1 : 2}</i></h4>
              {!waiting && sandie}
              <div className={s.row}>
                <img src="/drive-content/creators/jaden-dunn.webp" alt="" />
                <p><b>@jadendunn</b><span>2x TikTok</span></p>
                <em>Drafting</em>
              </div>
              <h4>Live <i>1</i></h4>
              <div className={s.row}>
                <img src="/drive-content/creators/nikeishalouise.webp" alt="" />
                <p><b>@nikeishalouise</b><span>1x Instagram</span></p>
                <em data-kind="live">Live</em>
                <span className={s.vid}>Instagram <b>118K views</b></span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
