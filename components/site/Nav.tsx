"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { site } from "@/content/site"
import { Wordmark } from "./Wordmark"

export function Nav() {
  const pathname = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)

  // Close the phone menu after navigating.
  useEffect(() => {
    if (menu.current) menu.current.open = false
  }, [pathname])

  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined)

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link href="/" aria-label="Peak Emulsions, home" style={{ textDecoration: "none" }}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="nav__primary">
          <ul className="nav__links">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.href)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href={site.navAction.href} className="btn btn--primary btn--sm nav__action">
          {site.navAction.label}
        </Link>
        <details className="nav__menu" ref={menu}>
          <summary>Menu</summary>
          <nav className="nav__sheet" aria-label="Main, phone">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={current(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}
