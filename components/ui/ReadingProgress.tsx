"use client";

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      const progress = Math.min((scrolled / documentHeight) * 100, 100)
      setProgress(progress)
    }

    // Only show on longer pages
    const isLongPage = document.documentElement.scrollHeight > window.innerHeight * 2

    if (isLongPage) {
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Only render if there's meaningful progress to show
  if (progress === 0) return null

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      className="fixed top-20 left-0 right-0 z-40 h-1 bg-brand-neutral-200/50"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-brand-primary-500 to-brand-secondary-500 origin-left"
        style={{ scaleX: progress / 100 }}
        transition={{ duration: 0.1 }}
      />
    </motion.div>
  )
}