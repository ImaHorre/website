"use client";

import { useState, useEffect } from 'react'
import { Container } from '@/components/layout/Container'
import { X, ArrowRight, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function StickyCTABar() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Check if user has dismissed it before
    const dismissed = localStorage.getItem('stickyCTADismissed')
    if (dismissed) {
      setIsDismissed(true)
      return
    }

    const handleScroll = () => {
      // Show after scrolling 50% of viewport height
      const scrolled = window.scrollY > window.innerHeight * 0.5
      setIsVisible(scrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDismiss = () => {
    setIsDismissed(true)
    localStorage.setItem('stickyCTADismissed', 'true')
  }

  if (isDismissed) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-brand-primary-500 to-brand-secondary-500 text-white shadow-2xl backdrop-blur-sm"
        >
          <Container>
            <div className="flex items-center justify-between py-4">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  <p className="font-semibold text-lg">Ready to transform your emulsion process?</p>
                </div>
                <p className="text-white/90 text-sm">
                  Get a custom analysis and see potential savings for your production
                </p>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden sm:flex items-center gap-2 px-6 py-3 bg-white/20 text-white rounded-lg hover:bg-white/30 font-medium transition-colors backdrop-blur-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-white text-brand-primary-600 rounded-lg hover:scale-105 font-semibold transition-transform shadow-lg"
                >
                  <span>Get Free Analysis</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <button
                  onClick={handleDismiss}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors ml-2"
                  aria-label="Dismiss"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  )
}