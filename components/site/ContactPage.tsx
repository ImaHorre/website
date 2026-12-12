import { contact, site } from "@/content/site"
import { ContactForm } from "./ContactForm"

export function ContactPage({ topic }: { topic: "general" | "consultation" }) {
  return (
    <section className="hero hero--page" aria-labelledby="contact-title">
      <div className="container split" style={{ alignItems: "start" }}>
        <div className="contact-aside">
          <h1 id="contact-title">{topic === "consultation" ? "Book a technical call" : contact.headline}</h1>
          <p className="hero__sentence" style={{ marginTop: 0 }}>{contact.sentence}</p>
          <dl>
            <div>
              <dt>General</dt>
              <dd><a className="text-link" href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
            <div>
              <dt>Technical, Conor O&apos;Sullivan (CTO)</dt>
              <dd><a className="text-link" href={`mailto:${site.founderEmail}`}>{site.founderEmail}</a></dd>
            </div>
            <div>
              <dt>Partnerships, Nastasia Okulova (CEO)</dt>
              <dd><a className="text-link" href="mailto:nao@peakemulsions.com">nao@peakemulsions.com</a></dd>
            </div>
          </dl>
        </div>
        <ContactForm topic={topic} />
      </div>
    </section>
  )
}
