import Link from "next/link"
import { site } from "@/content/site"
import { Wordmark } from "./Wordmark"

export function Footer() {
  return (
    <footer className="deep footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Wordmark />
            <p style={{ marginTop: "var(--space-md)", maxWidth: "34ch" }}>
              Microfluidic droplet generation, scaled by imprinting many junctions onto one plate.
            </p>
          </div>
          <div>
            <p className="footer__head">Site</p>
            <ul>
              <li><Link href="/">Home</Link></li>
              {site.nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__head">Contact</p>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Link href="/contact">Contact form</Link></li>
              <li><a href={site.linkedin} rel="noopener">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <p>© {new Date().getFullYear()} Peak Emulsions</p>
          {/* TODO: add privacy policy link and company registration number before launch */}
          <p>Privacy policy coming soon</p>
        </div>
      </div>
    </footer>
  )
}
