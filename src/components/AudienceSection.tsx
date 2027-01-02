import { audienceOf, homeMarket, pct } from "@/lib/audience";
import s from "./AudienceSection.module.css";

function Bars({ title, rows, main }: { title: string; rows: [string, number][]; main?: string }) {
  return (
    <div>
      <h3>{title}</h3>
      <dl>
        {rows.map(([label, n]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{pct(n)}</dd>
            <i aria-hidden><b style={{ width: `${n}%` }} data-main={label === main || undefined} /></i>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Who watches this creator. Nothing at all when they are under the line (lib/audience). */
export default function AudienceSection({ id, name }: { id: string; name: string }) {
  const a = audienceOf(id);
  const home = homeMarket(id);
  if (!a || !home) return null;
  // The two always add up to 100, whichever way they round.
  const female = Math.round(a.female);
  return (
    <section className={s.box}>
      <div className={s.head}>
        <h2 className="h-l">{pct(home.share)} of {name}&apos;s audience is in the {home.country}</h2>
        <p>Audience estimates from HypeAuditor.</p>
      </div>
      <div className={s.cols}>
        <Bars title="Country" rows={a.countries} main={home.country} />
        <Bars title="Gender" rows={[["Female", female], ["Male", 100 - female]]} />
        <Bars title="Age" rows={a.ages} />
      </div>
    </section>
  );
}
