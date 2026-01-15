import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Header } from "@/components/layout/Header"
import { HeaderV1 } from "@/components/layout/HeaderV1"
import { HeaderV3 } from "@/components/layout/HeaderV3"
import { Footer } from "@/components/layout/Footer"
import { DesignProvider, DesignVariant, VersionToggle } from "@/lib/design-context"
import { DesignToggle } from "@/components/ui/DesignToggle"
import { StickyCTABar } from "@/components/ui/StickyCTABar"
import { ToastProvider } from "@/components/ui/Toast"
import { MainContent } from "@/components/layout/MainContent"
import "./globals.css"
import "./globals-v3.css"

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

              <DesignVariant
                current={<HeaderV1 />}
                v2={<Header />}
                v3={<HeaderV3 />}
              />

              <MainContent>
                {children}
              </MainContent>

              <Footer />

              {/* Version toggle for testing V1/V2/V3 */}
              <VersionToggle />

              {/* Sticky CTA for conversion */}
              <StickyCTABar />
            </DesignProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
