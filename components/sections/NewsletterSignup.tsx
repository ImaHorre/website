"use client";

import { useState } from "react"
import { Container } from "@/components/layout/Container"
import { RevealOnScroll } from "@/components/animations/RevealOnScroll"
import { motion } from "framer-motion"
import { Mail, CheckCircle, ArrowRight, Zap, FileText, TrendingUp } from "lucide-react"

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
    }, 1000)
  }

  const benefits = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      text: "Monthly industry insights & market trends"
    },
    {
      icon: <FileText className="w-5 h-5" />,
      text: "Technical case studies & application notes"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: "Early access to new technology releases"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-brand-primary-500 via-brand-primary-600 to-brand-secondary-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto">
          {!isSubmitted ? (
            <RevealOnScroll className="text-center text-white">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-16 h-16 mx-auto mb-6 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm"
              >
                <Mail className="w-8 h-8" />
              </motion.div>

              <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Stay Ahead of the
                <span className="block text-transparent bg-gradient-to-r from-white to-blue-100 bg-clip-text">
                  Emulsion Revolution
                </span>
              </h2>

              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
                Get exclusive insights, technical breakthroughs, and industry analysis
                delivered to your inbox monthly.
              </p>

              {/* Benefits */}
              <div className="grid md:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm"
                  >
                    <div className="text-white/80">
                      {benefit.icon}
                    </div>
                    <span className="text-sm text-left">{benefit.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Signup Form */}
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6"
              >
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@company.com"
                    required
                    className="w-full px-6 py-4 text-lg rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:bg-white/20 transition-all"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-brand-primary-600 font-semibold rounded-xl hover:scale-105 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-brand-primary-600 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </motion.button>
              </motion.form>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="text-sm text-white/75"
              >
                Join 2,500+ industry professionals. Unsubscribe anytime.
                <br />
                <span className="text-white/60">No spam, just valuable insights.</span>
              </motion.p>
            </RevealOnScroll>
          ) : (
            // Success State
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center text-white"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-20 h-20 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center"
              >
                <CheckCircle className="w-10 h-10" />
              </motion.div>

              <h2 className="text-4xl font-bold mb-6">
                Welcome to the Community!
              </h2>

              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Thanks for subscribing! You'll receive your first newsletter
                within the next week, packed with industry insights and technical updates.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto"
              >
                <h3 className="font-semibold mb-3">What's next?</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    <span>Check your email for a confirmation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    <span>Download our free emulsion guide</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    <span>Explore our technology resources</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-8"
              >
                <button className="px-6 py-3 bg-white text-brand-primary-600 rounded-lg font-semibold hover:scale-105 transition-transform">
                  Continue Browsing
                </button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  )
}