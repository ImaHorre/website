import type { Metadata } from "next"
import { Host_Grotesk, Atkinson_Hyperlegible_Mono } from "next/font/google"
import { Nav } from "@/components/site/Nav"
import { Footer } from "@/components/site/Footer"
import "./globals.css"

const host = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-host", display: "swap" })
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-atkinson-mono", display: "swap", adjustFontFallback: false })

const description =
  "Peak Emulsions builds microfluidic chips that make uniform droplets, and scales them by imprinting many junctions onto one plate."

export const metadata: Metadata = {
  metadataBase: new URL("https://peakemulsions.com"),
  title: { default: "Peak Emulsions · Uniform droplets, made to scale", template: "%s · Peak Emulsions" },
  description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://peakemulsions.com",
    siteName: "Peak Emulsions",
    title: "Peak Emulsions · Uniform droplets, made to scale",
    description,
    // TODO: add /og.png (1200x630) once the chip photo exists
  },
  twitter: { card: "summary_large_image", title: "Peak Emulsions", description },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${host.variable} ${mono.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
