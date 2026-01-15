"use client";

import { motion } from 'framer-motion'

export function DeviceAnimation() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-brand-neutral-100 to-brand-neutral-200 rounded-3xl overflow-hidden p-8">
      {/* Device Schematic */}
      <div className="relative w-full h-full flex items-center justify-center">

        {/* Input Streams */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 bg-blue-500 rounded-full"
              />
              <div className="w-12 h-0.5 bg-blue-500"></div>
              <span className="text-xs text-brand-neutral-600">Phase A</span>
            </div>
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="w-3 h-3 bg-green-500 rounded-full"
              />
              <div className="w-12 h-0.5 bg-green-500"></div>
              <span className="text-xs text-brand-neutral-600">Phase B</span>
            </div>
          </div>
        </div>

        {/* Microfluidic Device */}
        <div className="relative z-10">
          {/* Device Body */}
          <div className="w-32 h-20 bg-white rounded-lg border-2 border-brand-primary-300 shadow-lg">
            {/* Flow Channels */}
            <div className="relative h-full p-2">
              {/* Input Channels */}
              <div className="absolute left-1 top-2 w-6 h-1 bg-blue-300 rounded"></div>
              <div className="absolute left-1 bottom-2 w-6 h-1 bg-green-300 rounded"></div>

              {/* Junction Point */}
              <motion.div
                animate={{
                  backgroundColor: ['#3b82f6', '#22c55e', '#3b82f6'],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute left-8 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
              />

              {/* Output Channel */}
              <div className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-1.5 bg-gradient-to-r from-blue-300 to-green-300 rounded"></div>
            </div>

            {/* Device Label */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
              <span className="text-xs font-medium text-brand-primary-600">Microfluidic Chip</span>
            </div>
          </div>

          {/* Droplet Formation Animation */}
          <motion.div
            className="absolute right-8 top-1/2 -translate-y-1/2"
            animate={{ x: [0, 30], opacity: [1, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 0.5
            }}
          >
            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-green-400 rounded-full shadow-sm" />
          </motion.div>
        </div>

        {/* Output Collection */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-8 bg-white rounded border border-brand-neutral-300 relative overflow-hidden">
              {/* Animated Fill */}
              <motion.div
                animate={{ height: ['0%', '80%'] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatType: "reverse"
                }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-300 to-green-300 opacity-80"
              />

              {/* Droplets */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [-5, 20],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                  className="absolute left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-primary-500 rounded-full"
                />
              ))}
            </div>
            <span className="text-xs text-brand-neutral-600">Emulsion</span>
          </div>
        </div>

        {/* Process Labels */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-8 text-xs text-brand-neutral-600">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Continuous Phase</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Dispersed Phase</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"></div>
            <span>Uniform Droplets</span>
          </div>
        </div>

        {/* Title */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2">
          <h4 className="text-sm font-semibold text-brand-primary-600">
            Microfluidic Droplet Formation
          </h4>
        </div>
      </div>
    </div>
  )
}