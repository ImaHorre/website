"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Container } from "./Container"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Markets", href: "/markets" },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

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
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      )}
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/PEAK-logo.png"
              alt="Peak Emulsions"
              width={180}
              height={60}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-body font-medium transition-colors relative group",
                  pathname === item.href
                    ? "text-brand-primary-500"
                    : "text-brand-neutral-700 hover:text-brand-primary-500"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-primary-500 transition-transform origin-left",
                    pathname === item.href
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* CTAs - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Primary CTA - Contact us */}
            <Link
              href="/contact"
              className="px-6 py-3 bg-brand-primary-500 text-white font-medium rounded-lg hover:bg-brand-primary-600 hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-brand-neutral-700 hover:text-brand-primary-500 transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-20 bg-black/50 backdrop-blur-sm transition-opacity duration-300",
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={cn(
            "bg-white h-full w-full max-w-sm ml-auto shadow-xl transition-transform duration-300 flex flex-col",
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Mobile Nav Items */}
          <nav className="flex flex-col p-6 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-3 text-body-lg font-medium rounded-lg transition-colors",
                  pathname === item.href
                    ? "bg-brand-primary-50 text-brand-primary-600"
                    : "text-brand-neutral-700 hover:bg-brand-neutral-50"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile CTAs */}
          <div className="mt-auto p-6 border-t border-brand-neutral-200 space-y-3">
            <Link
              href="/contact"
              className="block w-full px-6 py-3 text-center bg-brand-primary-500 text-white font-medium rounded-lg hover:bg-brand-primary-600 transition-colors shadow-md"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
