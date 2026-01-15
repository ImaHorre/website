"use client";

import { useState, useEffect } from "react"
import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { motion } from "framer-motion"
import { Play, Pause } from "lucide-react"

export function ProcessDiagram() {
  const [activeStep, setActiveStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const steps = [
    {
      title: "Inlet Flow Control",
      description: "Separate input streams for continuous and dispersed phases",
      details: "Precise flow rate control ensures consistent droplet formation. Our system handles viscosities from 1-1000 mPa·s.",
      color: "#3b82f6"
    },
    {
      title: "Microfluidic Junction",
      description: "Engineered channels force droplet breakup at controlled point",
      details: "T-junction or flow-focusing geometries create shear forces that break the dispersed phase into uniform droplets.",
      color: "#22c55e"
    },
    {
      title: "Droplet Formation",
      description: "Uniform droplets form with precise size control",
      details: "Droplet size is determined by flow rate ratios, channel geometry, and fluid properties - all precisely controlled.",
      color: "#a855f7"
    },
    {
      title: "Collection & Stabilization",
      description: "Stable emulsion output ready for downstream processing",
      details: "Optional inline mixing with surfactants or stabilizers ensures long-term emulsion stability.",
      color: "#f59e0b"
    }
  ]

  // Auto-advance through steps
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [isPlaying])

  return (
    <section className="py-20 bg-brand-neutral-900 text-white overflow-hidden">
      <Container>
        <RevealOnScroll className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-brand-neutral-300 max-w-3xl mx-auto">
            Step-by-step visualization of our microfluidic droplet formation process
          </p>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Process Visualization */}
          <div className="relative">
            {/* Background */}
            <div className="aspect-[4/3] bg-brand-neutral-800 rounded-2xl p-8 relative overflow-hidden">

              {/* Animated Background Particles */}
              <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      x: [0, 100, 0],
                      y: [0, 50, 0],
                      opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      delay: i * 0.4
                    }}
                    className="absolute w-1 h-1 bg-brand-primary-400 rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>

              {/* Main Process Flow */}
              <div className="relative h-full flex items-center">
                {/* Input Streams */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <div className="flex flex-col gap-6">
                    <motion.div
                      className="flex items-center gap-3"
                      animate={{ opacity: activeStep >= 0 ? 1 : 0.3 }}
                    >
                      <div className="w-4 h-4 bg-blue-400 rounded-full" />
                      <div className="w-16 h-2 bg-gradient-to-r from-blue-400 to-transparent rounded" />
                      <span className="text-xs">Continuous</span>
                    </motion.div>
                    <motion.div
                      className="flex items-center gap-3"
                      animate={{ opacity: activeStep >= 0 ? 1 : 0.3 }}
                    >
                      <div className="w-4 h-4 bg-green-400 rounded-full" />
                      <div className="w-16 h-2 bg-gradient-to-r from-green-400 to-transparent rounded" />
                      <span className="text-xs">Dispersed</span>
                    </motion.div>
                  </div>
                </div>

                {/* Microfluidic Device */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    className="w-24 h-16 bg-brand-neutral-700 rounded-lg border border-brand-primary-300"
                    animate={{
                      scale: activeStep === 1 ? 1.1 : 1,
                      borderColor: activeStep === 1 ? "#22c55e" : "#1f7a83"
                    }}
                  >
                    {/* Junction Point */}
                    <motion.div
                      animate={{
                        backgroundColor: steps[activeStep]?.color || "#3b82f6",
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                    />
                  </motion.div>
                  <div className="text-center mt-2 text-xs">Microfluidic Chip</div>
                </div>

                {/* Droplet Formation */}
                <div className="absolute right-1/3 top-1/2 -translate-y-1/2">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        x: [0, 60],
                        opacity: [1, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.5
                      }}
                      className="absolute w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: steps[activeStep]?.color || "#3b82f6",
                        top: `${i * 8}px`
                      }}
                    />
                  ))}
                </div>

                {/* Output Collection */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <motion.div
                    className="w-8 h-12 bg-brand-neutral-700 rounded border border-brand-primary-300 relative overflow-hidden"
                    animate={{ opacity: activeStep >= 3 ? 1 : 0.3 }}
                  >
                    <motion.div
                      animate={{ height: ['0%', '80%'] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-400 to-green-400 opacity-80"
                    />
                  </motion.div>
                  <div className="text-center mt-1 text-xs">Emulsion</div>
                </div>
              </div>

              {/* Step Progress */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    {steps.map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full cursor-pointer"
                        animate={{
                          backgroundColor: i === activeStep ? "#ffffff" : "#374151"
                        }}
                        onClick={() => setActiveStep(i)}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 text-white/70 hover:text-white transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Step Details */}
          <div>
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: steps[activeStep]?.color }}
                  />
                  <span className="text-brand-primary-400 text-sm font-medium">
                    Step {activeStep + 1} of {steps.length}
                  </span>
                </div>
                <h3 className="text-3xl font-bold mb-3">{steps[activeStep]?.title}</h3>
                <p className="text-xl text-brand-neutral-300 mb-4">
                  {steps[activeStep]?.description}
                </p>
                <p className="text-brand-neutral-400 leading-relaxed">
                  {steps[activeStep]?.details}
                </p>
              </div>

              {/* Manual Step Navigation */}
              <div className="flex gap-4">
                {steps.map((step, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      i === activeStep
                        ? 'bg-brand-primary-500 text-white'
                        : 'bg-brand-neutral-800 text-brand-neutral-300 hover:bg-brand-neutral-700'
                    }`}
                  >
                    {step.title}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}