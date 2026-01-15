import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { Pill, Sparkles, Apple, Beaker, ArrowRight } from "lucide-react"

export function IndustryCards() {
  const industries = [
    {
      icon: <Pill className="w-12 h-12" />,
      title: "Pharmaceuticals",
      description: "Precise drug delivery systems and improved bioavailability",
      applications: [
        "Lipid nanoparticles",
        "Injectable emulsions",
        "Oral drug delivery",
        "Vaccine adjuvants"
      ],
      savings: "Up to 60% energy reduction",
      quality: "±2% droplet size control",
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Cosmetics & Personal Care",
      description: "Superior texture and stability for premium formulations",
      applications: [
        "Luxury creams & serums",
        "Color cosmetics",
        "Sunscreen formulations",
        "Anti-aging products"
      ],
      savings: "55% less processing time",
      quality: "Enhanced skin feel",
      color: "from-pink-500 to-rose-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: <Apple className="w-12 h-12" />,
      title: "Food & Beverage",
      description: "Natural emulsification for clean label products",
      applications: [
        "Plant-based alternatives",
        "Nutritional supplements",
        "Flavor encapsulation",
        "Functional beverages"
      ],
      savings: "40% waste reduction",
      quality: "Extended shelf life",
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50"
    },
    {
      icon: <Beaker className="w-12 h-12" />,
      title: "Specialty Chemicals",
      description: "Enhanced performance for advanced materials",
      applications: [
        "Adhesives & coatings",
        "Lubricant additives",
        "Polymer emulsions",
        "Electronic materials"
      ],
      savings: "65% energy efficiency",
      quality: "Improved performance",
      color: "from-orange-500 to-amber-600",
      bgColor: "bg-orange-50"
    }
  ]

  return (
    <section className="py-20 bg-brand-neutral-50">
      <Container>
        <RevealOnScroll className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-neutral-900 mb-4">
            Industries We Serve
          </h2>
          <p className="text-xl text-brand-neutral-600 max-w-3xl mx-auto">
            From pharmaceuticals to specialty chemicals, our microfluidic technology
            delivers measurable improvements across diverse applications.
          </p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((industry, i) => (
            <RevealOnScroll key={industry.title} delay={i * 0.1}>
              <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-brand-neutral-200 hover:border-brand-primary-200 relative overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className="relative">
                  {/* Icon and Title */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`p-4 ${industry.bgColor} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                      <div className={`bg-gradient-to-br ${industry.color} bg-clip-text text-transparent`}>
                        {industry.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-brand-neutral-900 mb-2">
                        {industry.title}
                      </h3>
                      <p className="text-brand-neutral-600 leading-relaxed">
                        {industry.description}
                      </p>
                    </div>
                  </div>

                  {/* Applications */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-brand-neutral-800 mb-3">
                      Key Applications:
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {industry.applications.map((app, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-brand-primary-500 rounded-full" />
                          <span className="text-sm text-brand-neutral-600">{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1 p-4 bg-brand-primary-50 rounded-xl">
                      <div className="text-sm text-brand-primary-600 font-medium mb-1">
                        Efficiency
                      </div>
                      <div className="font-bold text-brand-neutral-900">
                        {industry.savings}
                      </div>
                    </div>
                    <div className="flex-1 p-4 bg-brand-secondary-50 rounded-xl">
                      <div className="text-sm text-brand-secondary-600 font-medium mb-1">
                        Quality
                      </div>
                      <div className="font-bold text-brand-neutral-900">
                        {industry.quality}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-brand-neutral-100">
                    <button className="flex items-center gap-2 text-brand-primary-600 font-semibold hover:gap-3 transition-all group">
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-4 py-2 bg-brand-primary-500 text-white rounded-lg hover:bg-brand-primary-600 transition-colors text-sm font-medium">
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Bottom CTA */}
        <RevealOnScroll delay={0.6} className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-brand-neutral-900 mb-4">
              Don't See Your Industry?
            </h3>
            <p className="text-brand-neutral-600 mb-6">
              Our technology adapts to diverse applications. Contact our technical
              team to discuss your specific requirements and explore custom solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-brand-primary-500 text-white rounded-lg hover:bg-brand-primary-600 font-semibold transition-colors">
                Technical Consultation
              </button>
              <button className="px-6 py-3 border-2 border-brand-primary-500 text-brand-primary-600 rounded-lg hover:bg-brand-primary-50 font-semibold transition-colors">
                View All Applications
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  )
}