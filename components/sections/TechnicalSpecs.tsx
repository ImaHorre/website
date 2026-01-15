import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { CheckCircle, Info } from "lucide-react"

export function TechnicalSpecs() {
  const specs = [
    {
      category: "Droplet Control",
      specs: [
        { param: 'Size Range', value: '1-100 μm', note: 'Adjustable via flow rates' },
        { param: 'Monodispersity (CV)', value: '<5%', note: 'Typically <2% in optimized conditions' },
        { param: 'Production Rate', value: '10-1000 L/h', note: 'Scalable with parallelization' },
      ]
    },
    {
      category: "Operating Conditions",
      specs: [
        { param: 'Pressure', value: '1-10 bar', note: 'Low pressure operation' },
        { param: 'Temperature', value: '5-80°C', note: 'Compatible with heat-sensitive materials' },
        { param: 'Viscosity Range', value: '1-1000 mPa·s', note: 'Both phases' },
      ]
    },
    {
      category: "System Performance",
      specs: [
        { param: 'Energy Consumption', value: '0.1 kWh/L', note: '60% reduction vs traditional' },
        { param: 'Maintenance', value: 'Monthly', note: 'Simple cleaning protocols' },
        { param: 'Uptime', value: '>95%', note: 'Continuous operation capability' },
      ]
    }
  ]

  const materials = [
    'Stainless Steel 316L',
    'PEEK',
    'PTFE',
    'Borosilicate Glass',
    'Silicon (food grade)',
    'Hastelloy (corrosive applications)'
  ]

  return (
    <section className="py-20 bg-white">
      <Container>
        <RevealOnScroll className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-neutral-900 mb-4">
            Technical Specifications
          </h2>
          <p className="text-xl text-brand-neutral-600 max-w-3xl mx-auto">
            Detailed performance parameters and operating ranges for our microfluidic systems
          </p>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Specifications Table */}
          <div>
            <div className="space-y-8">
              {specs.map((category, i) => (
                <RevealOnScroll key={category.category} delay={i * 0.2}>
                  <div className="bg-brand-neutral-50 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-brand-neutral-900 mb-4 flex items-center gap-2">
                      <div className="w-3 h-3 bg-brand-primary-500 rounded-full" />
                      {category.category}
                    </h3>

                    <div className="space-y-4">
                      {category.specs.map((spec, j) => (
                        <div key={spec.param} className="flex items-start justify-between group">
                          <div className="flex-1">
                            <div className="font-medium text-brand-neutral-800">
                              {spec.param}
                            </div>
                            <div className="text-sm text-brand-neutral-600">
                              {spec.note}
                            </div>
                          </div>
                          <div className="text-brand-primary-600 font-bold text-lg ml-4">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-8">
            {/* Materials */}
            <RevealOnScroll delay={0.4}>
              <div className="bg-gradient-to-br from-brand-primary-50 to-brand-secondary-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-brand-neutral-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Materials of Construction
                </h3>
                <p className="text-brand-neutral-600 mb-4">
                  Available in multiple materials to suit your application requirements:
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {materials.map((material, i) => (
                    <div key={material} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-brand-primary-500 rounded-full" />
                      <span className="text-sm font-medium">{material}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            {/* Standards */}
            <RevealOnScroll delay={0.6}>
              <div className="bg-white border-2 border-brand-neutral-200 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-brand-neutral-900 mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-brand-primary-500" />
                  Compliance & Standards
                </h3>
                <ul className="space-y-3">
                  {[
                    'FDA 21 CFR Part 210 & 211 (pharmaceutical)',
                    'EU GMP Annex 15 (qualification)',
                    'ISO 9001:2015 (quality management)',
                    'ATEX certified (explosion-proof options)',
                    'cGMP documentation package available'
                  ].map((standard, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-brand-neutral-700">{standard}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            {/* Download CTA */}
            <RevealOnScroll delay={0.8}>
              <div className="bg-gradient-to-br from-brand-primary-500 to-brand-secondary-500 rounded-2xl p-6 text-white text-center">
                <h4 className="text-lg font-bold mb-2">Need Detailed Specifications?</h4>
                <p className="mb-4 opacity-90">
                  Download our complete technical datasheet with CAD drawings,
                  P&ID diagrams, and material certificates.
                </p>
                <button className="px-6 py-3 bg-white text-brand-primary-600 rounded-lg font-semibold hover:scale-105 transition-transform">
                  Download Datasheet (PDF)
                </button>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Bottom CTA */}
        <RevealOnScroll delay={1.0} className="mt-16 text-center">
          <div className="bg-brand-neutral-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-brand-neutral-900 mb-4">
              Custom Configurations Available
            </h3>
            <p className="text-brand-neutral-600 mb-6">
              Our systems can be customized for specific applications, flow rates,
              and integration requirements. Contact our technical team to discuss
              your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-brand-primary-500 text-white rounded-lg hover:bg-brand-primary-600 font-semibold transition-colors">
                Technical Consultation
              </button>
              <button className="px-6 py-3 border-2 border-brand-primary-500 text-brand-primary-600 rounded-lg hover:bg-brand-primary-50 font-semibold transition-colors">
                Request Quote
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  )
}