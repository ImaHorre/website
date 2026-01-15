"use client";

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, TrendingUp, Zap, Shield, Droplets, ExternalLink, Quote } from "lucide-react"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/Button"

interface CaseStudyMetric {
  label: string
  before: string
  after: string
  improvement: string
  icon: React.ReactNode
}

interface CaseStudy {
  id: string
  title: string
  industry: string
  company: string
  companySize: string
  challenge: string
  solution: string
  results: string
  testimonial: {
    quote: string
    author: string
    position: string
    avatar?: string
  }
  metrics: CaseStudyMetric[]
  image: string
  tags: string[]
}

interface CaseStudiesProps {
  title?: string
  description?: string
  caseStudies: CaseStudy[]
  showNavigation?: boolean
}

export function CaseStudies({
  title = "Customer Success Stories",
  description = "Discover how leading companies across industries have transformed their emulsion manufacturing with Peak Emulsions technology.",
  caseStudies,
  showNavigation = true
}: CaseStudiesProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const categories = ["all", ...Array.from(new Set(caseStudies.flatMap(cs => cs.tags)))]
  const filteredStudies = selectedCategory === "all"
    ? caseStudies
    : caseStudies.filter(cs => cs.tags.includes(selectedCategory))

  const currentStudy = filteredStudies[currentIndex]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredStudies.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredStudies.length) % filteredStudies.length)
  }

  if (!currentStudy) return null

  return (
    <section className="section-padding bg-gradient-to-br from-white to-brand-primary-50/20">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-section-title text-brand-neutral-900 mb-6">
            {title}
          </h2>
          <p className="text-xl text-brand-neutral-700 leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category)
                setCurrentIndex(0)
              }}
              className={`
                px-6 py-3 rounded-full font-semibold transition-all duration-300 capitalize
                ${selectedCategory === category
                  ? "bg-brand-primary-500 text-white shadow-lg scale-105"
                  : "bg-white text-brand-neutral-600 hover:bg-brand-primary-50 hover:text-brand-primary-600 border border-brand-neutral-200"
                }
              `}
            >
              {category === "all" ? "All Industries" : category}
            </button>
          ))}
        </motion.div>

        {/* Main Case Study Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStudy.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
            className="card-elevated overflow-hidden bg-white"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left Column - Content */}
              <div className="p-8 lg:p-12">
                {/* Company Info */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-brand-primary-100 rounded-lg flex items-center justify-center">
                    <span className="text-brand-primary-600 font-bold text-lg">
                      {currentStudy.company.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-neutral-900">
                      {currentStudy.company}
                    </h3>
                    <p className="text-brand-neutral-600">
                      {currentStudy.industry} • {currentStudy.companySize}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {currentStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-brand-primary-100 text-brand-primary-700 text-sm font-semibold rounded-full capitalize"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Challenge */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-brand-neutral-900 mb-3">
                    The Challenge
                  </h4>
                  <p className="text-brand-neutral-700 leading-relaxed">
                    {currentStudy.challenge}
                  </p>
                </div>

                {/* Solution */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-brand-neutral-900 mb-3">
                    Our Solution
                  </h4>
                  <p className="text-brand-neutral-700 leading-relaxed">
                    {currentStudy.solution}
                  </p>
                </div>

                {/* Results */}
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-brand-neutral-900 mb-3">
                    Results
                  </h4>
                  <p className="text-brand-neutral-700 leading-relaxed">
                    {currentStudy.results}
                  </p>
                </div>

                {/* Testimonial */}
                <div className="p-6 bg-brand-neutral-50 rounded-xl border-l-4 border-brand-primary-500">
                  <Quote className="w-8 h-8 text-brand-primary-400 mb-4" />
                  <p className="text-brand-neutral-700 italic mb-4 leading-relaxed">
                    "{currentStudy.testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-primary-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {currentStudy.testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-brand-neutral-900">
                        {currentStudy.testimonial.author}
                      </p>
                      <p className="text-sm text-brand-neutral-600">
                        {currentStudy.testimonial.position}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Metrics & Visual */}
              <div className="bg-gradient-to-br from-brand-primary-50 to-brand-secondary-50/30 p-8 lg:p-12">
                <h4 className="text-2xl font-bold text-brand-neutral-900 mb-8 text-center">
                  Key Improvements
                </h4>

                <div className="space-y-6">
                  {currentStudy.metrics.map((metric, index) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white p-6 rounded-xl card-hover-lift"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-brand-primary-100 rounded-lg flex items-center justify-center">
                          {metric.icon}
                        </div>
                        <h5 className="font-bold text-brand-neutral-900">
                          {metric.label}
                        </h5>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div>
                          <p className="text-sm text-brand-neutral-600 mb-1">Before</p>
                          <p className="font-bold text-brand-neutral-800">{metric.before}</p>
                        </div>
                        <div className="border-l border-r border-brand-neutral-200">
                          <p className="text-sm text-brand-neutral-600 mb-1">After</p>
                          <p className="font-bold text-brand-primary-600">{metric.after}</p>
                        </div>
                        <div>
                          <p className="text-sm text-brand-neutral-600 mb-1">Improvement</p>
                          <p className="font-bold text-green-600">{metric.improvement}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-8 text-center">
                  <Button
                    size="lg"
                    className="group bg-brand-primary-500 hover:bg-brand-primary-600 text-white"
                  >
                    <span>View Full Case Study</span>
                    <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {showNavigation && filteredStudies.length > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mt-8"
          >
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white border border-brand-neutral-300 rounded-full flex items-center justify-center hover:bg-brand-primary-50 hover:border-brand-primary-300 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-brand-neutral-600" />
            </button>

            <div className="flex gap-2">
              {filteredStudies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`
                    w-3 h-3 rounded-full transition-all duration-300
                    ${index === currentIndex
                      ? "bg-brand-primary-500 w-8"
                      : "bg-brand-neutral-300 hover:bg-brand-primary-300"
                    }
                  `}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white border border-brand-neutral-300 rounded-full flex items-center justify-center hover:bg-brand-primary-50 hover:border-brand-primary-300 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-brand-neutral-600" />
            </button>
          </motion.div>
        )}
      </Container>
    </section>
  )
}

// Sample case studies data
export const sampleCaseStudies: CaseStudy[] = [
  {
    id: "cosmetics-leader",
    title: "Premium Cosmetics Manufacturing",
    industry: "Cosmetics & Personal Care",
    company: "LuxCare Cosmetics",
    companySize: "Large Enterprise (500+ employees)",
    challenge: "LuxCare struggled with inconsistent droplet sizes in their premium skincare emulsions, leading to product quality issues and high rejection rates. Their traditional high-shear mixing process was energy-intensive and caused temperature spikes that degraded heat-sensitive ingredients.",
    solution: "We implemented our precision microfluidic system with real-time particle size monitoring. The solution included temperature-controlled processing and automated quality control integration to maintain consistent product specifications.",
    results: "LuxCare achieved 95% monodispersity with complete temperature control, eliminating heat damage to sensitive ingredients. Production efficiency increased by 40% with near-zero batch rejections.",
    testimonial: {
      quote: "Peak Emulsions transformed our manufacturing process. We've eliminated quality issues and reduced energy costs significantly while maintaining the luxury quality our customers expect.",
      author: "Sarah Chen",
      position: "Head of Manufacturing"
    },
    metrics: [
      {
        label: "Droplet Uniformity",
        before: "60% CV",
        after: "5% CV",
        improvement: "92% Better",
        icon: <Droplets className="w-5 h-5 text-brand-primary-600" />
      },
      {
        label: "Energy Consumption",
        before: "2.5 kWh/L",
        after: "1.0 kWh/L",
        improvement: "60% Reduction",
        icon: <Zap className="w-5 h-5 text-green-600" />
      },
      {
        label: "Batch Rejection Rate",
        before: "15%",
        after: "<1%",
        improvement: "93% Reduction",
        icon: <Shield className="w-5 h-5 text-blue-600" />
      },
      {
        label: "Production Throughput",
        before: "500 L/day",
        after: "700 L/day",
        improvement: "40% Increase",
        icon: <TrendingUp className="w-5 h-5 text-purple-600" />
      }
    ],
    image: "/images/hero-equipment.jpg",
    tags: ["cosmetics", "quality", "energy-efficiency"]
  },
  {
    id: "pharmaceutical-innovation",
    title: "Pharmaceutical Emulsion Development",
    industry: "Pharmaceutical",
    company: "BioPharma Solutions",
    companySize: "Medium Enterprise (100-500 employees)",
    challenge: "BioPharma needed to develop stable emulsions for a new drug delivery system requiring precise droplet sizes between 1-5 microns. Traditional methods couldn't achieve the required specifications for FDA approval.",
    solution: "Our microfluidic platform enabled precise control over droplet formation with real-time monitoring. We provided custom formulation development support and scalable manufacturing protocols.",
    results: "Successfully achieved consistent 2.5μm ±0.2μm droplets meeting FDA requirements. The project moved from development to clinical trials 6 months ahead of schedule.",
    testimonial: {
      quote: "The precision and consistency of Peak Emulsions technology was crucial for our FDA approval. We couldn't have achieved these specifications with conventional equipment.",
      author: "Dr. Michael Rodriguez",
      position: "VP of Product Development"
    },
    metrics: [
      {
        label: "Size Precision",
        before: "±2μm",
        after: "±0.2μm",
        improvement: "90% Better",
        icon: <Droplets className="w-5 h-5 text-brand-primary-600" />
      },
      {
        label: "Development Time",
        before: "18 months",
        after: "12 months",
        improvement: "33% Faster",
        icon: <TrendingUp className="w-5 h-5 text-purple-600" />
      },
      {
        label: "Batch Consistency",
        before: "75%",
        after: "99%",
        improvement: "24% Better",
        icon: <Shield className="w-5 h-5 text-blue-600" />
      },
      {
        label: "Material Waste",
        before: "25%",
        after: "5%",
        improvement: "80% Reduction",
        icon: <Zap className="w-5 h-5 text-green-600" />
      }
    ],
    image: "/images/hero-equipment.jpg",
    tags: ["pharmaceutical", "precision", "development"]
  },
  {
    id: "food-beverage-scale",
    title: "Food & Beverage Production Scale-up",
    industry: "Food & Beverage",
    company: "NutriBlend Industries",
    companySize: "Large Enterprise (1000+ employees)",
    challenge: "NutriBlend needed to scale their specialty emulsion production from pilot to industrial scale while maintaining product consistency. Their existing process couldn't handle the required throughput without quality degradation.",
    solution: "We designed a modular microfluidic system that could scale linearly while maintaining droplet size distribution. The system included automated cleaning protocols and 24/7 monitoring capabilities.",
    results: "Successfully scaled production from 50L/day to 5000L/day with identical product specifications. Reduced processing time per batch by 65% while improving product stability.",
    testimonial: {
      quote: "Peak Emulsions made our scale-up seamless. We maintained the same quality at 100x the volume, which seemed impossible with traditional equipment.",
      author: "Jennifer Park",
      position: "Operations Director"
    },
    metrics: [
      {
        label: "Production Scale",
        before: "50 L/day",
        after: "5000 L/day",
        improvement: "100x Scale",
        icon: <TrendingUp className="w-5 h-5 text-purple-600" />
      },
      {
        label: "Processing Time",
        before: "4 hours/batch",
        after: "1.4 hours/batch",
        improvement: "65% Faster",
        icon: <Zap className="w-5 h-5 text-green-600" />
      },
      {
        label: "Product Stability",
        before: "30 days",
        after: "90 days",
        improvement: "200% Better",
        icon: <Shield className="w-5 h-5 text-blue-600" />
      },
      {
        label: "Quality Consistency",
        before: "85%",
        after: "98%",
        improvement: "15% Better",
        icon: <Droplets className="w-5 h-5 text-brand-primary-600" />
      }
    ],
    image: "/images/hero-equipment.jpg",
    tags: ["food-beverage", "scale-up", "automation"]
  }
]