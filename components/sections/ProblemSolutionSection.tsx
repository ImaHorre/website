import Image from "next/image"
import { Container } from "@/components/layout/Container"
import { cn } from "@/lib/utils"

interface SideContent {
  title: string
  description: string
  image?: string
}

interface ProblemSolutionSectionProps {
  problem: SideContent
  solution: SideContent
  layout?: "side-by-side" | "stacked"
}

export function ProblemSolutionSection({
  problem,
  solution,
  layout = "side-by-side",
}: ProblemSolutionSectionProps) {
  const isStacked = layout === "stacked"

  return (
    <section className="py-section bg-white">
      <Container>
        <div
          className={cn(
            "grid gap-8 lg:gap-12",
            isStacked ? "grid-cols-1" : "lg:grid-cols-2"
          )}
        >
          {/* Problem */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-semibold">
              The Problem
            </div>

            <h2 className="text-h3 font-bold text-brand-neutral-900">
              {problem.title}
            </h2>

            <p className="text-body text-brand-neutral-700 leading-relaxed">
              {problem.description}
            </p>

            {problem.image && (
              <div className="relative h-64 rounded-lg overflow-hidden bg-brand-neutral-100">
                <Image
                  src={problem.image}
                  alt={problem.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* Solution */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-brand-primary-100 text-brand-primary-700 rounded-lg text-sm font-semibold">
              Our Solution
            </div>

            <h2 className="text-h3 font-bold text-brand-neutral-900">
              {solution.title}
            </h2>

            <p className="text-body text-brand-neutral-700 leading-relaxed">
              {solution.description}
            </p>

            {solution.image && (
              <div className="relative h-64 rounded-lg overflow-hidden bg-brand-neutral-100">
                <Image
                  src={solution.image}
                  alt={solution.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
