import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { DesignProvider } from "@/lib/design-context"
import { StickyCTABar } from "@/components/ui/StickyCTABar"
import { ToastProvider } from "@/components/ui/Toast"
import { MainContent } from "@/components/layout/MainContent"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Peak Emulsions | Precision Mixing at Scale",
  description: "Peak Emulsions develops machines for emulsion manufacturing. Enabling consistent, stable, and energy-efficient production of advanced formulations.",
  keywords: ["emulsion", "microfluidic", "mixing", "manufacturing", "precision", "droplet technology"],
  authors: [{ name: "Peak Emulsions" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://peakemulsions.com",
    title: "Peak Emulsions | Precision Mixing at Scale",
    description: "Peak Emulsions develops machines for emulsion manufacturing. Enabling consistent, stable, and energy-efficient production of advanced formulations.",
    siteName: "Peak Emulsions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peak Emulsions | Precision Mixing at Scale",
    description: "Peak Emulsions develops machines for emulsion manufacturing.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <ToastProvider>
          <DesignProvider>
            {/* Skip to content link for accessibility */}
            <a href="#main-content" className="skip-to-content">
              Skip to content
            </a>

            <Header />

            <MainContent>
              {children}
            </MainContent>

            <Footer />

            {/* Sticky CTA for conversion */}
            <StickyCTABar />
          </DesignProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
