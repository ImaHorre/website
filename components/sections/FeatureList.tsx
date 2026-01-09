import { Container } from "@/components/layout/Container"
import { cn } from "@/lib/utils"

interface Feature {
  id: string
  title: string
  description: string
  icon?: React.ReactNode
}

interface FeatureListProps {
  title: string
  description?: string
  features: Feature[]
  layout?: "grid" | "list"
}

export function FeatureList({
  title,
  description,
  features,
  layout = "grid",
}: FeatureListProps) {
  return (
    <section className="py-section bg-brand-neutral-50">
      <Container>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-h2 font-bold text-brand-neutral-900 mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-body-lg text-brand-neutral-600">
              {description}
            </p>
          )}
        </div>

        {/* Features */}
        <div
          className={cn(
            layout === "grid"
              ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              : "space-y-6 max-w-3xl mx-auto"
          )}
        >
          {features.map((feature) => (
            <div
              key={feature.id}
              className={cn(
                "bg-white p-6 rounded-xl transition-all duration-300",
                "hover:shadow-lg hover:-translate-y-1",
                layout === "list" && "flex gap-6"
              )}
            >
              {/* Icon */}
              {feature.icon && (
                <div
                  className={cn(
                    "flex-shrink-0 w-12 h-12 rounded-lg bg-brand-primary-100 flex items-center justify-center text-brand-primary-600",
                    layout === "list" ? "" : "mb-4"
                  )}
                >
                  {feature.icon}
                </div>
              )}

              <div className="flex-1">
                <h3 className="text-h5 font-semibold text-brand-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-body text-brand-neutral-600">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
