import type { Metadata } from "next"
import { technology, home } from "@/content/site"
import { Junction } from "@/components/site/Junction"
import { MediaSlot } from "@/components/site/MediaSlot"
import { ScaleFigure } from "@/components/site/ScaleFigure"
import { Cta } from "@/components/site/Cta"

export const metadata: Metadata = {
  title: "Technology",
  description: "How a microfluidic junction makes droplets of one size, and how we scale it with imprinted plates.",
}

export default function TechnologyPage() {
  const { hero, controls, compare, media } = technology
  return (
    <>
      <section className="hero hero--page" aria-labelledby="tech-title">
        <div className="container hero__grid">
          <div>
            <h1 id="tech-title">{hero.headline}</h1>
            <p className="hero__sentence">{hero.sentence}</p>
          </div>
          <MediaSlot slot={hero.media} priority />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="controls-title">
        <div className="container split split--even">
          <div>
            <div className="section-head">
              <h2 id="controls-title">{controls.title}</h2>
              <p className="lede">{controls.lede}</p>
            </div>
            <ul className="points">
              {controls.items.map((c) => (
                <li key={c.name}>
                  <h3>{c.name}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <Junction />
        </div>
      </section>

      <section className="section" aria-labelledby="compare-title">
        <div className="container">
          <div className="section-head">
            <h2 id="compare-title">{compare.title}</h2>
          </div>
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  {compare.head.map((h, i) => (
                    <th key={i} scope="col">{h || <span className="visually-hidden">Property</span>}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    <td>{r[1]}</td>
                    <td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="scale-title">
        <div className="container split">
          <div>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2 id="scale-title">{home.scale.title}</h2>
              <p className="lede">{home.scale.lede}</p>
            </div>
            <p className="note">{home.scale.note}</p>
          </div>
          <ScaleFigure label={home.scale.figureLabel} />
        </div>
      </section>

      <section className="section" aria-labelledby="lab-title">
        <div className="container">
          <div className="section-head">
            <h2 id="lab-title">{media.title}</h2>
          </div>
          <div className="media-grid">
            {media.slots.map((s) => (
              <MediaSlot key={s.brief} slot={s} />
            ))}
          </div>
        </div>
      </section>

      <Cta {...home.cta} />
    </>
  )
}
