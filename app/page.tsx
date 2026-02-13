import { Zap, Droplets, Shield, TrendingDown } from "lucide-react"
import HeroSection from "@/components/sections/HeroSection"
import { CredibilityRow } from "@/components/sections/CredibilityRow"
import { ApplicationsInteractiveRows } from "@/components/sections/ApplicationsInteractiveRows"
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection"
import { FeatureListV2 } from "@/components/sections/FeatureListV2"
import { NewsletterSignup } from "@/components/sections/NewsletterSignup"
import { homeContent } from "@/content/home"

export default function Home() {
  // Add icons to features
  const featuresWithIcons = {
    ...homeContent.features,
    items: homeContent.features.items.map((item) => {
      let icon
      switch (item.id) {
        case "monodispersity":
          icon = <Droplets className="w-6 h-6" />
          break
        case "energy-efficient":
          icon = <Zap className="w-6 h-6" />
          break
        case "fewer-additives":
          icon = <Shield className="w-6 h-6" />
          break
        case "scalable":
          icon = <TrendingDown className="w-6 h-6" />
          break
      }
      return { ...item, icon }
    }),
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Applications & Markets */}
      <ApplicationsInteractiveRows {...homeContent.applications} />

      {/* Problem/Solution Comparison */}
      <ProblemSolutionSection {...homeContent.problemSolution} />

      {/* Key Features */}
      <FeatureListV2
        title={featuresWithIcons.title}
        description={featuresWithIcons.description}
        features={featuresWithIcons.items}
      />

      {/* Newsletter Signup */}
      <NewsletterSignup />

      {/* Collaboration Logos */}
      <CredibilityRow {...homeContent.credibility} />
    </div>
  )
}
