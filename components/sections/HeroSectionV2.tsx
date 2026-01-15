"use client";

import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/layout/Container"
import { VideoModal } from "@/components/ui/VideoModal"
import { DeviceAnimation } from "@/components/animations/DeviceAnimation"
import { ArrowRight, Play, ChevronDown } from "lucide-react"
import { motion } from "framer-motion"

export default function HeroSectionV2() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <>
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc="/images/hero_video.mp4"
        title="Peak Emulsions Technology Demo"
      />
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-brand-primary-50 via-white to-brand-secondary-50">
        {/* Background Video */}
        <div className="absolute inset-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute min-w-full min-h-full object-cover opacity-20"
          >
            <source src="/videos/emulsion-process.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
        </div>

        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Enhanced Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary-100 text-brand-primary-700 rounded-full font-semibold mb-6"
              >
                <div className="w-2 h-2 bg-brand-primary-500 rounded-full animate-pulse" />
                <span>Next-Generation Emulsion Technology</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-6xl lg:text-7xl font-bold leading-none tracking-tight mb-6"
              >
                <span className="text-brand-neutral-900">Precision</span>
                <br />
                <span className="bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 bg-clip-text text-transparent">
                  Mixing
                </span>
                <br />
                <span className="text-brand-neutral-900">at Scale</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-brand-neutral-700 leading-relaxed mb-8 max-w-lg"
              >
                Transform your emulsion manufacturing with microfluidic precision.
                <strong className="text-brand-primary-600"> 95% monodispersity</strong> and
                <strong className="text-brand-secondary-600"> 60% energy savings</strong> guaranteed.
              </motion.p>

              {/* Enhanced CTA Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 mb-8"
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Schedule Consultation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setIsVideoOpen(true)}
                  className="group border-2 border-brand-neutral-300 hover:border-brand-primary-300 bg-white/80 backdrop-blur-sm"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </Button>
              </motion.div>

              {/* Live Metrics Strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-3 gap-6 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-brand-neutral-200 shadow-lg"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="text-3xl font-bold text-brand-primary-600 mb-1"
                  >
                    95%
                  </motion.div>
                  <div className="text-sm text-brand-neutral-600">Monodispersity</div>
                </div>
                <div className="text-center border-l border-brand-neutral-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="text-3xl font-bold text-brand-secondary-600 mb-1"
                  >
                    60%
                  </motion.div>
                  <div className="text-sm text-brand-neutral-600">Energy Savings</div>
                </div>
                <div className="text-center border-l border-brand-neutral-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.0 }}
                    className="text-3xl font-bold text-green-600 mb-1"
                  >
                    1-100μm
                  </motion.div>
                  <div className="text-sm text-brand-neutral-600">Size Range</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Enhanced Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              {/* Floating Cards - Static positioning */}
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute -top-4 -left-4 bg-white rounded-xl p-4 shadow-xl border border-brand-neutral-200 z-10"
                >
                  <div className="text-sm text-brand-neutral-600 mb-1">Droplet Size</div>
                  <div className="text-2xl font-bold text-brand-primary-600">25μm ±2%</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-xl border border-brand-neutral-200 z-10"
                >
                  <div className="text-sm text-brand-neutral-600 mb-1">Throughput</div>
                  <div className="text-2xl font-bold text-brand-secondary-600">500 L/h</div>
                </motion.div>

                {/* Device Animation */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="aspect-square shadow-2xl"
                >
                  <DeviceAnimation />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
          >
            <div className="text-sm text-brand-neutral-600 mb-2">Discover More</div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 text-brand-primary-500 opacity-60 mx-auto" />
            </motion.div>
          </motion.div>
        </Container>
      </section>
    </>
  )
}