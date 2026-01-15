"use client";

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, ArrowRight } from "lucide-react"
import { Container } from "@/components/layout/Container"
import { cn } from "@/lib/utils"

interface ApplicationItem {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  image?: string
  features?: string[]
  caseStudyLink?: string
  icon?: React.ReactNode
}

interface ApplicationsInteractiveRowsProps {
  title: string
  description: string
  items: ApplicationItem[]
}

function ApplicationRow({ item, isExpanded, onToggle }: {
  item: ApplicationItem
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <div
      className={cn(
        "border border-brand-neutral-200 rounded-xl overflow-hidden transition-all duration-300",
        isExpanded
          ? "bg-white shadow-xl"
          : "bg-white hover:bg-brand-primary-50/30 hover:shadow-md hover:scale-[1.01]"
      )}
    >
      {/* Collapsed State - Always Visible */}
      <button
        onClick={onToggle}
        className="w-full p-6 lg:p-8 flex items-start gap-6 text-left transition-colors"
        aria-expanded={isExpanded}
      >
        {/* Icon/Number */}
        <div className={cn(
          "flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold transition-colors",
          isExpanded
            ? "bg-brand-primary-500 text-white"
            : "bg-brand-primary-100 text-brand-primary-600"
        )}>
          {item.icon || item.title.charAt(0)}
        </div>

        {/* Title & Short Description */}
        <div className="flex-1 min-w-0">
          <h3 className={cn(
            "text-xl lg:text-2xl font-semibold mb-2 transition-colors",
            isExpanded ? "text-brand-primary-600" : "text-brand-neutral-900"
          )}>
            {item.title}
          </h3>
          <p className="text-body text-brand-neutral-600">
            {item.shortDescription}
          </p>
        </div>

        {/* Expand indicator */}
        <ChevronDown
          className={cn(
            "flex-shrink-0 w-6 h-6 text-brand-neutral-400 transition-transform duration-300",
            isExpanded && "rotate-180"
          )}
        />
      </button>

      {/* Expanded Content */}
      <div
        className={cn(
          "grid transition-all duration-300 ease-out",
          isExpanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="p-6 lg:p-8 pt-0 border-t border-brand-neutral-100">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left: Details */}
              <div>
                <p className="text-body text-brand-neutral-700 mb-6 leading-relaxed">
                  {item.fullDescription}
                </p>

                {/* Features */}
                {item.features && item.features.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-brand-neutral-900 mb-3">
                      Key Benefits:
                    </h4>
                    <ul className="space-y-2">
                      {item.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-primary-100 flex items-center justify-center mt-0.5">
                            <span className="w-2 h-2 rounded-full bg-brand-primary-500" />
                          </span>
                          <span className="text-body-sm text-brand-neutral-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                {item.caseStudyLink && (
                  <a
                    href={item.caseStudyLink}
                    className="inline-flex items-center gap-2 mt-6 text-brand-primary-600 font-medium hover:text-brand-primary-700 transition-colors group"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                )}
              </div>

              {/* Right: Image */}
              {item.image && (
                <div className="relative h-64 lg:h-full min-h-[200px] rounded-lg overflow-hidden bg-brand-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ApplicationsInteractiveRows({
  title,
  description,
  items,
}: ApplicationsInteractiveRowsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <section className="py-section bg-white">
      <Container>
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-h2 font-bold text-brand-neutral-900 mb-4">
            {title}
          </h2>
          <p className="text-body-lg text-brand-neutral-600">
            {description}
          </p>
        </div>

        {/* Interactive Rows */}
        <div className="space-y-4">
          {items.map((item) => (
            <ApplicationRow
              key={item.id}
              item={item}
              isExpanded={expandedId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
