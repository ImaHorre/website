import Link from "next/link"
import { site } from "@/content/site"

export function Cta({ title, body, action }: { title: string; body: string; action: { label: string; href: string } }) {
  return (
    <section className="deep cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__inner">
          <h2 id="cta-title">{title}</h2>
          <p>{body}</p>
          <div className="actions">
            <Link href={action.href} className="btn btn--primary">{action.label}</Link>
            <a href={`mailto:${site.founderEmail}`} className="btn btn--on-deep">Email a founder</a>
          </div>
        </div>
      </div>
    </section>
  )
}
