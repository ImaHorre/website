import { Zap, Droplets, Shield, TrendingDown } from "lucide-react"
import { HeroSection } from "@/components/sections/HeroSection"
import HeroSectionV2New from "@/components/sections/HeroSectionV2New"
import HeroSectionV21 from "@/components/sections/HeroSectionV21"
import HeroSectionV3 from "@/components/sections/HeroSectionV3"
import { CredibilityRow } from "@/components/sections/CredibilityRow"
import { ApplicationsInteractiveRows } from "@/components/sections/ApplicationsInteractiveRows"
import { ApplicationsV3 } from "@/components/sections/ApplicationsV3"
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection"
import { FeatureList } from "@/components/sections/FeatureList"
import { FeatureListV2 } from "@/components/sections/FeatureListV2"
import { NewsletterSignup } from "@/components/sections/NewsletterSignup"
import { NewsletterSignupV3 } from "@/components/sections/NewsletterSignupV3"
import { DesignVariant } from "@/lib/design-context"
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
      {/* Hero Section - Switch between versions */}
      <DesignVariant
        current={<HeroSection {...homeContent.hero} />}
        v2={<HeroSectionV2New />}
        v21={<HeroSectionV21 />}
        v3={<HeroSectionV3 />}
      />

      {/* Credibility Row - Partner Logos */}
      <DesignVariant
        current={<CredibilityRow {...homeContent.credibility} />}
        v2={<CredibilityRow {...homeContent.credibility} />}
        v21={<CredibilityRow {...homeContent.credibility} />}
        v3={null}
      />

      {/* Applications & Markets */}
      <DesignVariant
        current={<ApplicationsInteractiveRows {...homeContent.applications} />}
        v2={<ApplicationsInteractiveRows {...homeContent.applications} />}
        v21={<ApplicationsInteractiveRows {...homeContent.applications} />}
        v3={<ApplicationsV3 {...homeContent.applications} />}
      />

      {/* Problem/Solution Comparison */}
      <DesignVariant
        current={<ProblemSolutionSection {...homeContent.problemSolution} />}
        v2={<ProblemSolutionSection {...homeContent.problemSolution} />}
        v21={<ProblemSolutionSection {...homeContent.problemSolution} />}
        v3={null}
      />

      {/* Key Features - Switch between versions */}
      <DesignVariant
        current={
          <FeatureList
            title={featuresWithIcons.title}
            description={featuresWithIcons.description}
            features={featuresWithIcons.items}
          />
        }
        v2={
          <FeatureListV2
            title={featuresWithIcons.title}
            description={featuresWithIcons.description}
            features={featuresWithIcons.items}
          />
        }
        v21={
          <FeatureListV2
            title={featuresWithIcons.title}
            description={featuresWithIcons.description}
            features={featuresWithIcons.items}
          />
        }
        v3={null}
      />

      {/* Newsletter Signup */}
      <DesignVariant
        current={<NewsletterSignup />}
        v2={<NewsletterSignup />}
        v21={<NewsletterSignup />}
        v3={<div className="section-padding"><div className="container-narrow"><NewsletterSignupV3 /></div></div>}
      />
    </div>
  )
}
