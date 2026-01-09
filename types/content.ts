import { ReactNode } from "react"

export interface CtaLink {
  label: string
  href: string
}

export interface HeroContent {
  headline: string
  subheadline: string
  primaryCta: CtaLink
  secondaryCta?: CtaLink
  hasDropletAnimation?: boolean
}

export interface ApplicationItem {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  image?: string
  features?: string[]
  caseStudyLink?: string
  icon?: ReactNode
}

export interface ApplicationsContent {
  title: string
  description: string
  items: ApplicationItem[]
}

export interface CredibilityLogo {
  name: string
  imageUrl: string
  width?: number
  height?: number
}

export interface CredibilityContent {
  title?: string
  logos: CredibilityLogo[]
}

export interface PageContent {
  hero?: HeroContent
  credibility?: CredibilityContent
  applications?: ApplicationsContent
  [key: string]: any
}
