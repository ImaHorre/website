import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { cn } from "@/lib/utils"

interface Feature {
  id: string
  title: string
  description: string
  icon?: React.ReactNode
}

interface FeatureListV2Props {
  title: string
  description?: string
  features: Feature[]
  layout?: "grid" | "list"
}

export function FeatureListV2({
  title,
  description,
  features,
  layout = "grid",
}: FeatureListV2Props) {
  return (
    <section className="py-section-lg bg-gradient-to-br from-brand-neutral-50 via-white to-brand-primary-50/30">
      <Container>
        {/* Enhanced Header with Animation */}
        <RevealOnScroll className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary-100 text-brand-primary-700 rounded-full font-semibold mb-6">
            <div className="w-2 h-2 bg-brand-primary-500 rounded-full animate-pulse" />
            <span>Core Advantages</span>
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold text-brand-neutral-900 mb-6 leading-tight">
            <span className="bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 bg-clip-text text-transparent">
              Revolutionary
            </span>
            <br />
            Technology Benefits
          </h2>

          {description && (
            <p className="text-xl text-brand-neutral-600 leading-relaxed max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </RevealOnScroll>

        {/* Enhanced Features with Staggered Animation */}
        <div
          className={cn(
            layout === "grid"
              ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              : "space-y-6 max-w-3xl mx-auto"
          )}
        >
          {features.map((feature, index) => (
            <RevealOnScroll
              key={feature.id}
              delay={index * 0.1}
              className="h-full"
            >
              <div
                className={cn(
                  "group bg-white p-8 rounded-2xl transition-all duration-500 h-full",
                  "hover:shadow-2xl hover:-translate-y-2 border border-brand-neutral-200",
                  "hover:border-brand-primary-200 relative overflow-hidden",
                  layout === "list" && "flex gap-6"
                )}
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-50/0 to-brand-secondary-50/0 group-hover:from-brand-primary-50 group-hover:to-brand-secondary-50 transition-all duration-500" />

                {/* Icon with Enhanced Styling */}
                {feature.icon && (
                  <div
                    className={cn(
                      "relative flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary-500 to-brand-secondary-500 flex items-center justify-center text-white shadow-lg",
                      "group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300",
                      layout === "list" ? "" : "mb-6"
                    )}
                  >
                    {feature.icon}
                  </div>
                )}

                <div className="relative flex-1">
                  <h3 className="text-xl font-bold text-brand-neutral-900 mb-3 group-hover:text-brand-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-brand-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Subtle Arrow Indicator */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center text-brand-primary-600 text-sm font-medium">
                      Learn more →
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Optional Call-to-Action */}
        <RevealOnScroll delay={features.length * 0.1 + 0.2} className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white rounded-2xl shadow-lg border border-brand-neutral-200">
            <span className="text-brand-neutral-600">Want to see these benefits in action?</span>
            <button className="px-6 py-2 bg-brand-primary-500 text-white rounded-lg hover:bg-brand-primary-600 transition-colors font-medium">
              Schedule Demo
            </button>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  )
}