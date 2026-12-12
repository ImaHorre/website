import type { Metadata } from "next"
import { about, home } from "@/content/site"
import { MediaSlot } from "@/components/site/MediaSlot"
import { Cta } from "@/components/site/Cta"

export const metadata: Metadata = {
  title: "About",
  description: "The team behind Peak Emulsions.",
}

export default function AboutPage() {
  const { hero, team, advisors } = about
  return (
    <>
      <section className="hero hero--page" aria-labelledby="about-title">
        <div className="container hero__grid">
          <div>
            <h1 id="about-title">{hero.headline}</h1>
            <p className="hero__sentence">{hero.sentence}</p>
          </div>
          <MediaSlot slot={hero.media} priority />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head">
            <h2 id="team-title">Team</h2>
          </div>
          <div className="team">
            {team.map((p) => (
              <article key={p.name} className="person">
                {/* TODO: portraits. The old files under /public/images/team are not in the repo. */}
                <MediaSlot slot={{ kind: "photo", ratio: "4 / 5", brief: `Portrait of ${p.name.split(" ")[0]}, same light and crop as the others.`, alt: `Portrait of ${p.name}` }} />
                <h3>{p.name}</h3>
                <p className="person__role">{p.role}</p>
                <p className="person__detail">{p.detail}</p>
                <p className="person__body">{p.body}</p>
                {(p.email || p.linkedin) && (
                  <p className="person__links">
                    {p.email && <a className="text-link" href={`mailto:${p.email}`}>Email</a>}
                    {p.linkedin && <a className="text-link" href={p.linkedin} rel="noopener">LinkedIn</a>}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {advisors.length > 0 && (
        <section className="section" aria-labelledby="advisors-title">
          <div className="container">
            <div className="section-head">
              <h2 id="advisors-title">Advisors</h2>
            </div>
            <div className="team">
              {advisors.map((a) => (
                <article key={a.name} className="person">
                  <h3>{a.name}</h3>
                  <p className="person__role">{a.role}</p>
                  <p className="person__body">{a.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Cta {...home.cta} />
    </>
  )
}
