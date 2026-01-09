import { Zap, Droplets, Shield, TrendingDown } from "lucide-react"
import { HeroSection } from "@/components/sections/HeroSection"
import { CredibilityRow } from "@/components/sections/CredibilityRow"
import { ApplicationsInteractiveRows } from "@/components/sections/ApplicationsInteractiveRows"
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection"
import { FeatureList } from "@/components/sections/FeatureList"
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
      <HeroSection {...homeContent.hero} />

      {/* Credibility Row - Partner Logos */}
      <CredibilityRow {...homeContent.credibility} />

      {/* Applications & Markets - Interactive Expandable Rows */}
      <ApplicationsInteractiveRows {...homeContent.applications} />

      {/* Problem/Solution Comparison */}
      <ProblemSolutionSection {...homeContent.problemSolution} />

      {/* Key Features */}
      <FeatureList
        title={featuresWithIcons.title}
        description={featuresWithIcons.description}
        features={featuresWithIcons.items}
      />
    </div>
  )
}
