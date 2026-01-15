"use client";

import { useState } from "react"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { motion } from "framer-motion"
import { Calculator, TrendingUp, Zap, DollarSign } from "lucide-react"

export function ROICalculator() {
  const [inputs, setInputs] = useState({
    industry: 'pharma',
    productionVolume: 1000, // liters/day
    currentEnergyCost: 0.15, // per kWh
    laborCost: 50, // per hour
    wasteRate: 10, // percentage
    additiveCost: 20, // per kg
    productValue: 100 // per liter
  })

  const [showResults, setShowResults] = useState(false)

  // Industry-specific multipliers and assumptions
  const industryData = {
    pharma: {
      label: 'Pharmaceuticals',
      energySavings: 0.6, // 60% energy reduction
      wasteReduction: 0.4, // 40% waste reduction
      qualityImprovement: 0.15, // 15% quality improvement value
      laborSavings: 0.2 // 20% labor reduction
    },
    cosmetics: {
      label: 'Cosmetics',
      energySavings: 0.55,
      wasteReduction: 0.35,
      qualityImprovement: 0.12,
      laborSavings: 0.25
    },
    food: {
      label: 'Food & Beverage',
      energySavings: 0.5,
      wasteReduction: 0.3,
      qualityImprovement: 0.08,
      laborSavings: 0.15
    },
    chemicals: {
      label: 'Specialty Chemicals',
      energySavings: 0.65,
      wasteReduction: 0.45,
      qualityImprovement: 0.1,
      laborSavings: 0.3
    }
  }

  const currentIndustry = industryData[inputs.industry as keyof typeof industryData]

  // Calculate savings
  const calculations = {
    energySavings: inputs.productionVolume * 0.5 * inputs.currentEnergyCost * currentIndustry.energySavings * 365, // Annual
    wasteSavings: inputs.productionVolume * (inputs.wasteRate / 100) * inputs.productValue * currentIndustry.wasteReduction * 365,
    laborSavings: 8 * inputs.laborCost * currentIndustry.laborSavings * 365, // 8 hours/day
    qualityValue: inputs.productionVolume * inputs.productValue * currentIndustry.qualityImprovement * 365,
  }

  const totalSavings = Object.values(calculations).reduce((sum, value) => sum + value, 0)
  const monthlySavings = totalSavings / 12
  const dailySavings = totalSavings / 365

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Calculator Inputs */}
        <RevealOnScroll>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="w-6 h-6 text-brand-primary-600" />
              <h3 className="text-2xl font-bold text-brand-neutral-900">
                Your Production Parameters
              </h3>
            </div>

            <div className="space-y-6">
              {/* Industry Selection */}
              <div>
                <label className="block text-sm font-medium text-brand-neutral-700 mb-2">
                  Industry
                </label>
                <select
                  value={inputs.industry}
                  onChange={(e) => setInputs({ ...inputs, industry: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-brand-primary-500"
                >
                  {Object.entries(industryData).map(([key, data]) => (
                    <option key={key} value={key}>{data.label}</option>
                  ))}
                </select>
              </div>

              {/* Production Volume */}
              <div>
                <label className="block text-sm font-medium text-brand-neutral-700 mb-2">
                  Daily Production Volume (L/day)
                </label>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  value={inputs.productionVolume}
                  onChange={(e) => setInputs({ ...inputs, productionVolume: parseInt(e.target.value) })}
                  className="w-full h-2 bg-brand-neutral-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-brand-neutral-600 mt-1">
                  <span>100L</span>
                  <span className="font-semibold text-brand-primary-600">
                    {inputs.productionVolume.toLocaleString()}L
                  </span>
                  <span>10,000L</span>
                </div>
              </div>

              {/* Energy Cost */}
              <div>
                <label className="block text-sm font-medium text-brand-neutral-700 mb-2">
                  Energy Cost ($/kWh)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={inputs.currentEnergyCost}
                  onChange={(e) => setInputs({ ...inputs, currentEnergyCost: parseFloat(e.target.value) })}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-brand-primary-500"
                />
              </div>

              {/* Labor Cost */}
              <div>
                <label className="block text-sm font-medium text-brand-neutral-700 mb-2">
                  Labor Cost ($/hour)
                </label>
                <input
                  type="number"
                  value={inputs.laborCost}
                  onChange={(e) => setInputs({ ...inputs, laborCost: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-brand-primary-500"
                />
              </div>

              {/* Product Value */}
              <div>
                <label className="block text-sm font-medium text-brand-neutral-700 mb-2">
                  Product Value ($/L)
                </label>
                <input
                  type="number"
                  value={inputs.productValue}
                  onChange={(e) => setInputs({ ...inputs, productValue: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-brand-primary-500"
                />
              </div>

              <button
                onClick={() => setShowResults(true)}
                className="w-full px-6 py-4 bg-gradient-to-r from-brand-primary-500 to-brand-secondary-500 text-white rounded-lg font-semibold hover:scale-105 transition-transform shadow-lg"
              >
                Calculate My Savings
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Results */}
        <RevealOnScroll delay={0.2}>
          <div className="bg-gradient-to-br from-brand-primary-50 to-brand-secondary-50 rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-brand-primary-600" />
              <h3 className="text-2xl font-bold text-brand-neutral-900">
                Your Potential Savings
              </h3>
            </div>

            {showResults ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {/* Total Annual Savings */}
                <div className="text-center bg-white rounded-xl p-6 shadow-sm">
                  <div className="text-4xl font-bold text-brand-primary-600 mb-2">
                    {formatCurrency(totalSavings)}
                  </div>
                  <div className="text-brand-neutral-600 font-medium">
                    Total Annual Savings
                  </div>
                  <div className="text-sm text-brand-neutral-500 mt-1">
                    {formatCurrency(monthlySavings)}/month • {formatCurrency(dailySavings)}/day
                  </div>
                </div>

                {/* Breakdown */}
                <div className="space-y-4">
                  {[
                    {
                      label: 'Energy Savings',
                      value: calculations.energySavings,
                      icon: <Zap className="w-5 h-5" />,
                      color: 'text-yellow-600'
                    },
                    {
                      label: 'Waste Reduction',
                      value: calculations.wasteSavings,
                      icon: <TrendingUp className="w-5 h-5" />,
                      color: 'text-green-600'
                    },
                    {
                      label: 'Labor Efficiency',
                      value: calculations.laborSavings,
                      icon: <DollarSign className="w-5 h-5" />,
                      color: 'text-blue-600'
                    },
                    {
                      label: 'Quality Improvement',
                      value: calculations.qualityValue,
                      icon: <TrendingUp className="w-5 h-5" />,
                      color: 'text-purple-600'
                    }
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="bg-white rounded-lg p-4 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`${item.color}`}>
                          {item.icon}
                        </div>
                        <span className="font-medium text-brand-neutral-800">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-bold text-brand-primary-600">
                        {formatCurrency(item.value)}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* ROI Timeline */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h4 className="font-semibold text-brand-neutral-900 mb-3">
                    Estimated ROI Timeline
                  </h4>
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    12-18 months
                  </div>
                  <div className="text-sm text-brand-neutral-600">
                    Typical payback period for {currentIndustry.label.toLowerCase()}
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-neutral-200">
                  <button className="w-full px-6 py-3 bg-brand-primary-500 text-white rounded-lg font-semibold hover:bg-brand-primary-600 transition-colors">
                    Get Detailed ROI Analysis
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 bg-brand-primary-100 rounded-full flex items-center justify-center">
                  <Calculator className="w-12 h-12 text-brand-primary-600" />
                </div>
                <p className="text-brand-neutral-600">
                  Enter your production parameters on the left to see
                  your potential savings with Peak Emulsions technology.
                </p>
              </div>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </div>
  )
}