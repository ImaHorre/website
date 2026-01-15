import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { ProcessDiagram } from "@/components/sections/ProcessDiagram"
import { TechnicalSpecs } from "@/components/sections/TechnicalSpecs"
import { CheckCircle, Zap, Droplets, Shield, Clock } from "lucide-react"

export default function TechnologyPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-primary-50 via-white to-brand-secondary-50">
        <Container>
          <RevealOnScroll className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary-100 text-brand-primary-700 rounded-full font-semibold mb-6">
              <div className="w-2 h-2 bg-brand-primary-500 rounded-full animate-pulse" />
              <span>The Science Behind Peak Emulsions</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-brand-neutral-900">Microfluidic</span>
              <br />
              <span className="bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 bg-clip-text text-transparent">
                Technology
              </span>
            </h1>

            <p className="text-xl text-brand-neutral-700 leading-relaxed mb-8 max-w-3xl mx-auto">
              Our proprietary microfluidic systems deliver unprecedented control over
              droplet formation, enabling consistent, energy-efficient emulsion production
              at industrial scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-brand-primary-500 text-white rounded-lg hover:bg-brand-primary-600 font-semibold transition-colors">
                Download Technical Specs
              </button>
              <button className="px-8 py-4 border-2 border-brand-primary-500 text-brand-primary-600 rounded-lg hover:bg-brand-primary-50 font-semibold transition-colors">
                Schedule Demo
              </button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-white">
        <Container>
          <RevealOnScroll className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-neutral-900 mb-4">
              Why Microfluidics?
            </h2>
            <p className="text-xl text-brand-neutral-600 max-w-3xl mx-auto">
              Traditional emulsification methods lack precision and efficiency.
              Our microfluidic approach revolutionizes the process.
            </p>
          </RevealOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Droplets className="w-8 h-8" />,
                title: "Precise Control",
                description: "±2% droplet size variation vs ±40% with traditional methods"
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Energy Efficient",
                description: "60% less energy consumption compared to high-pressure homogenizers"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Gentle Processing",
                description: "Low-shear environment preserves sensitive active ingredients"
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Continuous Flow",
                description: "Seamless integration into existing production lines"
              }
            ].map((benefit, i) => (
              <RevealOnScroll key={benefit.title} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-brand-primary-500 to-brand-secondary-500 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-brand-neutral-600">{benefit.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Process Diagram */}
      <ProcessDiagram />

      {/* Technical Specifications */}
      <TechnicalSpecs />

      {/* Comparison Section */}
      <section className="py-20 bg-brand-neutral-50">
        <Container>
          <RevealOnScroll className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-neutral-900 mb-4">
              Peak Emulsions vs Traditional Methods
            </h2>
            <p className="text-xl text-brand-neutral-600">
              See how our technology outperforms conventional approaches
            </p>
          </RevealOnScroll>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead>
                <tr className="bg-gradient-to-r from-brand-primary-500 to-brand-secondary-500 text-white">
                  <th className="text-left p-6 font-semibold">Parameter</th>
                  <th className="text-left p-6 font-semibold">Peak Emulsions</th>
                  <th className="text-left p-6 font-semibold">High-Pressure Homogenizer</th>
                  <th className="text-left p-6 font-semibold">Rotor-Stator</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    param: 'Droplet Size Control',
                    peak: '±2% CV',
                    highPressure: '±15-25% CV',
                    rotorStator: '±30-40% CV'
                  },
                  {
                    param: 'Energy Consumption',
                    peak: '0.1 kWh/L',
                    highPressure: '0.5-2 kWh/L',
                    rotorStator: '0.3-1 kWh/L'
                  },
                  {
                    param: 'Scale-up Predictability',
                    peak: 'Excellent',
                    highPressure: 'Moderate',
                    rotorStator: 'Poor'
                  },
                  {
                    param: 'Maintenance',
                    peak: 'Low',
                    highPressure: 'High',
                    rotorStator: 'Moderate'
                  }
                ].map((row, i) => (
                  <RevealOnScroll key={row.param} delay={i * 0.1}>
                    <tr className="border-b border-brand-neutral-100 hover:bg-brand-primary-50/30 transition-colors">
                      <td className="p-6 font-medium">{row.param}</td>
                      <td className="p-6 text-brand-primary-600 font-semibold flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        {row.peak}
                      </td>
                      <td className="p-6 text-brand-neutral-600">{row.highPressure}</td>
                      <td className="p-6 text-brand-neutral-600">{row.rotorStator}</td>
                    </tr>
                  </RevealOnScroll>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-primary-500 to-brand-secondary-500">
        <Container>
          <RevealOnScroll className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Transform Your Process?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Our technical team can help you evaluate if microfluidic technology
              is right for your application. Get a custom analysis today.
            </p>
            <button className="px-8 py-4 bg-white text-brand-primary-600 rounded-lg hover:scale-105 font-semibold transition-transform shadow-lg">
              Get Technical Consultation
            </button>
          </RevealOnScroll>
        </Container>
      </section>
    </div>
  )
}