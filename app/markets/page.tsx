import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { ROICalculator } from "@/components/sections/ROICalculator"
import { IndustryCards } from "@/components/sections/IndustryCards"
import { MarketStats } from "@/components/sections/MarketStats"
import { Pill, Sparkles, Apple, Beaker } from "lucide-react"

export default function MarketsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-primary-50 via-white to-brand-secondary-50">
        <Container>
          <RevealOnScroll className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary-100 text-brand-primary-700 rounded-full font-semibold mb-6">
              <div className="w-2 h-2 bg-brand-primary-500 rounded-full animate-pulse" />
              <span>Transforming Industries Worldwide</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-brand-neutral-900">Precision Emulsions</span>
              <br />
              <span className="bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 bg-clip-text text-transparent">
                For Every Industry
              </span>
            </h1>

            <p className="text-xl text-brand-neutral-700 leading-relaxed mb-8 max-w-3xl mx-auto">
              From pharmaceuticals to cosmetics, food to chemicals - our microfluidic
              technology delivers superior emulsions that reduce costs, improve quality,
              and accelerate time-to-market.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-brand-primary-500 text-white rounded-lg hover:bg-brand-primary-600 font-semibold transition-colors">
                Calculate Your Savings
              </button>
              <button className="px-8 py-4 border-2 border-brand-primary-500 text-brand-primary-600 rounded-lg hover:bg-brand-primary-50 font-semibold transition-colors">
                Industry Case Studies
              </button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* Market Statistics */}
      <MarketStats />

      {/* Industry Cards */}
      <IndustryCards />

      {/* ROI Calculator */}
      <section id="roi-calculator" className="py-20 bg-brand-neutral-50">
        <Container>
          <RevealOnScroll className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-neutral-900 mb-4">
              Calculate Your Potential Savings
            </h2>
            <p className="text-xl text-brand-neutral-600 max-w-3xl mx-auto">
              See how Peak Emulsions technology can reduce your production costs
              and improve product quality in your specific application.
            </p>
          </RevealOnScroll>

          <ROICalculator />
        </Container>
      </section>

      {/* Benefits by Industry */}
      <section className="py-20 bg-white">
        <Container>
          <RevealOnScroll className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-neutral-900 mb-4">
              Why Leading Companies Choose Peak Emulsions
            </h2>
          </RevealOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Pill className="w-8 h-8" />,
                industry: "Pharmaceuticals",
                benefits: [
                  "Improved bioavailability",
                  "Consistent dosing",
                  "Reduced excipients",
                  "FDA compliance ready"
                ],
                color: "bg-blue-500"
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                industry: "Cosmetics",
                benefits: [
                  "Superior texture",
                  "Long-term stability",
                  "Clean beauty formulations",
                  "Premium feel"
                ],
                color: "bg-pink-500"
              },
              {
                icon: <Apple className="w-8 h-8" />,
                industry: "Food & Beverage",
                benefits: [
                  "Natural emulsification",
                  "Extended shelf life",
                  "Improved nutrition delivery",
                  "Clean label friendly"
                ],
                color: "bg-green-500"
              },
              {
                icon: <Beaker className="w-8 h-8" />,
                industry: "Specialty Chemicals",
                benefits: [
                  "Enhanced performance",
                  "Reduced waste",
                  "Improved mixing",
                  "Energy efficiency"
                ],
                color: "bg-orange-500"
              }
            ].map((item, i) => (
              <RevealOnScroll key={item.industry} delay={i * 0.1}>
                <div className="group bg-white border border-brand-neutral-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-brand-neutral-900 mb-4">
                    {item.industry}
                  </h3>
                  <ul className="space-y-2">
                    {item.benefits.map((benefit, j) => (
                      <li key={j} className="flex items-center gap-2 text-brand-neutral-600">
                        <div className="w-1.5 h-1.5 bg-brand-primary-500 rounded-full" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-brand-primary-600 text-sm font-medium">
                      Learn more →
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-primary-500 to-brand-secondary-500">
        <Container>
          <RevealOnScroll className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Transform Your Products?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join industry leaders who are already benefiting from precision
              microfluidic technology. Our team can help you evaluate the potential
              for your specific applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-brand-primary-600 rounded-lg hover:scale-105 font-semibold transition-transform shadow-lg">
                Schedule Consultation
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-brand-primary-600 font-semibold transition-colors">
                View Case Studies
              </button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>
    </div>
  )
}