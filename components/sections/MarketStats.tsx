import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { TrendingUp, Globe, Users, Zap } from "lucide-react"

export function MarketStats() {
  const stats = [
    {
      icon: <Globe className="w-8 h-8" />,
      value: "$42B",
      label: "Global Emulsions Market",
      subtext: "Growing at 8.2% CAGR",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: "500+",
      label: "Companies Served",
      subtext: "Across 25 countries",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      value: "60%",
      label: "Average Energy Savings",
      subtext: "Compared to traditional methods",
      color: "from-yellow-500 to-orange-600"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      value: "15%",
      label: "Quality Improvement",
      subtext: "Typical product enhancement",
      color: "from-purple-500 to-purple-600"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <Container>
        <RevealOnScroll className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-neutral-900 mb-4">
            Market Impact & Results
          </h2>
          <p className="text-xl text-brand-neutral-600 max-w-3xl mx-auto">
            Our technology is transforming emulsion manufacturing across industries worldwide
          </p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 0.1}>
              <div className="text-center group">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${stat.color} rounded-3xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-brand-neutral-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-brand-neutral-800 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-brand-neutral-600">
                  {stat.subtext}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  )
}