import Link from "next/link"
import { home } from "@/content/site"
import { Junction } from "@/components/site/Junction"
import { MediaSlot } from "@/components/site/MediaSlot"
import { Distribution } from "@/components/site/Distribution"
import { ScaleFigure } from "@/components/site/ScaleFigure"
import { Cta } from "@/components/site/Cta"

export default function Home() {
  const { hero, how, why, scale, work, status, cta } = home
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div>
            <h1 id="hero-title">{hero.headline}</h1>
            <p className="hero__sentence">{hero.sentence}</p>
            <div className="actions">
              <Link href={hero.primary.href} className="btn btn--primary">{hero.primary.label}</Link>
              <Link href={hero.secondary.href} className="btn">{hero.secondary.label}</Link>
            </div>
          </div>
          <Junction />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="how-title">
        <div className="container split split--flip">
          <MediaSlot slot={hero.media} />
          <div>
            <div className="section-head">
              <h2 id="how-title">{how.title}</h2>
              <p className="lede">{how.lede}</p>
            </div>
            <ol className="points">
              {how.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="panel__index" style={{ marginBottom: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <h2 id="why-title">{why.title}</h2>
            <p className="lede">{why.lede}</p>
          </div>
          <div className="split split--even" style={{ alignItems: "start" }}>
            <Distribution note={why.chartNote} />
            <ul className="points">
              {why.points.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="scale-title">
        <div className="container split">
          <div>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2 id="scale-title">{scale.title}</h2>
              <p className="lede">{scale.lede}</p>
            </div>
            <p className="note">{scale.note}</p>
          </div>
          <ScaleFigure label={scale.figureLabel} />
        </div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head">
            <h2 id="work-title">{work.title}</h2>
            <p className="lede">{work.lede}</p>
          </div>
          <div className="ledger" role="list">
            {work.items.map((w, i) => (
              <div key={i} role="listitem" className={`ledger__row${w.slot ? " ledger__row--slot" : ""}`}>
                <span className={`chip${w.kind === "Commercial project" ? " chip--live" : ""}`}>{w.kind}</span>
                <span className="ledger__title">{w.slot ? "Partner name to be confirmed" : w.title}</span>
                <span className="ledger__field">{w.field}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="status-title">
        <div className="container">
          <div className="section-head">
            <h2 id="status-title">{status.title}</h2>
          </div>
          <ol className="trail">
            {status.stages.map((s) => (
              <li key={s.name} data-state={s.state}>
                <span className={`chip${s.state === "now" ? " chip--live" : ""}`}>
                  {s.state === "now" ? "Now" : s.state === "next" ? "Next" : "Later"}
                </span>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Cta {...cta} />
    </>
  )
}
