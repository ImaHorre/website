import type { Metadata } from "next"
import { applications } from "@/content/site"
import { MediaSlot } from "@/components/site/MediaSlot"
import { Cta } from "@/components/site/Cta"

export const metadata: Metadata = {
  title: "Applications",
  description: "Pharmaceuticals, cosmetics, food and materials: where uniform droplets make a difference.",
}

export default function ApplicationsPage() {
  const { hero, items, cta } = applications
  return (
    <>
      <section className="hero hero--page" aria-labelledby="apps-title">
        <div className="container">
          <h1 id="apps-title">{hero.headline}</h1>
          <p className="hero__sentence">{hero.sentence}</p>
          <ul className="index-list" aria-label="Fields on this page">
            {items.map((m) => (
              <li key={m.id}>
                <a className="btn btn--sm" href={`#${m.id}`}>{m.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-label="Fields">
        <div className="container">
          {items.map((m) => (
            <article key={m.id} id={m.id} className="market" aria-labelledby={`${m.id}-title`}>
              <div>
                <div className="market__head">
                  <h2 id={`${m.id}-title`}>{m.title}</h2>
                  <span className={`chip${m.status === "Commercial project" ? " chip--live" : ""}`}>{m.status}</span>
                </div>
                <p className="lede">{m.body}</p>
                <ul className="market__uses">
                  {m.uses.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </div>
              <MediaSlot slot={m.media} />
            </article>
          ))}
        </div>
      </section>

      <Cta {...cta} />
    </>
  )
}
