"use client";

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Container } from "./Container"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Markets", href: "/markets" },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
]

export function HeaderV3() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  return (
    <>
      {/* V3 Styles */}
      <style jsx>{`
        .header-v3 {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          background: white;
          border-bottom: 1px solid #e5e5e5;
        }

        .header-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        .nav-link {
          text-decoration: none;
          font-size: 15px;
          font-weight: 400;
          color: #737373;
          transition: color 180ms ease-out;
        }

        .nav-link:hover {
          color: #262626;
        }

        .nav-link.active {
          color: #262626;
          border-bottom: 1px solid #262626;
          padding-bottom: 2px;
        }

        .contact-link {
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          color: #0066CC;
          border-bottom: 1px solid #0066CC;
          padding-bottom: 2px;
        }

        .contact-link:hover {
          opacity: 0.8;
        }

        .mobile-nav {
          display: none;
          position: fixed;
          top: 72px;
          left: 0;
          right: 0;
          bottom: 0;
          background: white;
          border-top: 1px solid #e5e5e5;
          padding: 24px;
        }

        .mobile-nav.open {
          display: block;
        }

        .mobile-nav-link {
          display: block;
          margin-bottom: 24px;
          text-decoration: none;
          font-size: 18px;
          color: #737373;
        }

        .mobile-nav-link.active {
          color: #262626;
          font-weight: 500;
        }

        .mobile-contact {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid #e5e5e5;
        }

        .desktop-nav {
          display: none;
          gap: 48px;
          align-items: center;
        }

        .desktop-cta {
          display: none;
        }

        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex;
          }
          .desktop-cta {
            display: block;
          }
          .mobile-nav {
            display: none !important;
          }
        }

        .menu-button {
          padding: 8px;
          color: #737373;
          background: none;
          border: none;
          cursor: pointer;
        }

        @media (min-width: 1024px) {
          .menu-button {
            display: none;
          }
        }
      `}</style>

      <header className="header-v3">
        <Container>
          <div className="header-nav">
            {/* Logo */}
            <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
              <Image
                src="/images/PEAK-logo.png"
                alt="Peak Emulsions"
                width={180}
                height={60}
                style={{ height: '40px', width: 'auto' }}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${pathname === item.href ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Contact Link - Desktop */}
            <div className="desktop-cta">
              <Link href="/contact" className="contact-link">
                Contact
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="menu-button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X style={{ width: '24px', height: '24px' }} />
              ) : (
                <Menu style={{ width: '24px', height: '24px' }} />
              )}
            </button>
          </div>
        </Container>

        {/* Mobile Menu */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <nav>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-nav-link ${pathname === item.href ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-contact">
            <Link href="/contact" className="contact-link">
              Contact
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}