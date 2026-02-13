"use client";

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/layout/Container"
import { ArrowRight, Play } from "lucide-react"
import { motion } from "framer-motion"

/* =========================================================
   HERO BACKGROUND VIDEO CONFIGURATION
   ========================================================= */
const HERO_BG = {
  // Asset
  videoSrc: "/images/hero_video.mp4",

  // Interaction
  // Desktop: hover/focus plays, leaving pauses (freezes frame)
  playOnHover: true,
  pauseOnLeave: true,

  // Mobile/touch: tap toggles play/pause (because there is no hover)
  tapToToggleOnTouch: true,

  // Playback feel
  playbackRate: 0.85, // avoid < ~0.7 if your source is low FPS (jitter)
  loop: true,
  preload: "metadata" as const, // "metadata" | "auto" | "none"

  // Visual styling (applied to the video element)
  scale: 1.05,
  grayscale: 0.25,
  blurPx: 0.5,
  baseOpacity: 0.70,

  // Readability wash (overlay)
  washWhenPaused: 0.65,
  washWhenPlaying: 0.45,
  washFadeMs: 250,

  // Visuals when PAUSED (still frame)
  paused: {
    contrast: 1.10,
    saturate: 1.05,
    blurPx: 0,
    wash: 0.5,
    edgeShadow: true
  },

  // Visuals when PLAYING (motion background)
  playing: {
    contrast: 1.05,
    saturate: 1.02,
    blurPx: 0.5,
    wash: 0.45,
  },
}

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isCircleHovered, setIsCircleHovered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  // Helper: safe play/pause + state
  const playVideo = async () => {
    const v = videoRef.current
    if (!v) return
    try {
      v.playbackRate = HERO_BG.playbackRate
      requestAnimationFrame(() => {
        if (videoRef.current) videoRef.current.playbackRate = HERO_BG.playbackRate
      })
      await v.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }

  const pauseVideo = () => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    setIsPlaying(false)
  }

  // Ensure the video shows a "still" at rest
  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    v.pause()
    setIsPlaying(false)

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      v.pause()
      return
    }

    const onLoadedData = () => {
      v.playbackRate = HERO_BG.playbackRate
      v.pause()
      setIsPlaying(false)
    }

    v.addEventListener("loadeddata", onLoadedData)

    return () => {
      v.removeEventListener("loadeddata", onLoadedData)
    }
  }, [])

  // Circle hover behavior: play when hovering circle, pause when leaving
  useEffect(() => {
    if (!HERO_BG.playOnHover) return

    const v = videoRef.current
    if (!v) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      pauseVideo()
      return
    }

    if (isCircleHovered) {
      playVideo()
    } else if (HERO_BG.pauseOnLeave) {
      pauseVideo()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCircleHovered])

  // Touch: tap toggles play/pause
  const handlePointerDown = () => {
    if (!HERO_BG.tapToToggleOnTouch) return

    // @ts-ignore - PointerEvent exists in browsers
    const lastPointerType = (window as any).__lastPointerType
    if (lastPointerType !== "touch") return

    if (isPlaying) pauseVideo()
    else playVideo()
  }

  // Track pointer type (mouse vs touch)
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      ;(window as any).__lastPointerType = e.pointerType
    }
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    return () => window.removeEventListener("pointerdown", onPointerDown)
  }, [])

  const visualState = isPlaying ? HERO_BG.playing : HERO_BG.paused

  const mediaStyle: React.CSSProperties = {
    transform: `scale(${HERO_BG.scale})`,
    opacity: HERO_BG.baseOpacity,
    filter: `
      grayscale(${HERO_BG.grayscale})
      blur(${visualState.blurPx}px)
      contrast(${visualState.contrast})
      saturate(${visualState.saturate})
    `,
    transition: "filter 250ms ease, opacity 250ms ease",
  }

  const washOpacity = visualState.wash

  return (
    <section
      className="relative min-h-screen flex items-center bg-brand-primary-50"
    >
      {/* Background video: paused = still, playing = motion */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover min-h-full min-w-full"
          style={mediaStyle}
          muted
          loop={HERO_BG.loop}
          playsInline
          preload={HERO_BG.preload}
          aria-hidden="true"
        >
          <source src={HERO_BG.videoSrc} type="video/mp4" />
        </video>

        {/* Readability wash overlay */}
        <div
          className="absolute inset-0 pointer-events-none w-full h-full"
          style={{
            backgroundColor: `rgba(255,255,255,${washOpacity})`,
            transition: `background-color ${HERO_BG.washFadeMs}ms ease`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Interactive circle zone - hover to play video (hidden below lg breakpoint) */}
      <div
        className="hidden lg:flex absolute left-16 bottom-24 px-6 py-4 rounded-2xl cursor-pointer items-center justify-center bg-white/15 backdrop-blur-lg hover:bg-white/25 shadow-[0_18px_45px_rgba(15,23,42,0.35)] ring-1 ring-white/40 hover:ring-white/60 transition-all z-20"
        onMouseEnter={() => setIsCircleHovered(true)}
        onMouseLeave={() => setIsCircleHovered(false)}
        onPointerDown={handlePointerDown}
      >
        <Play className={`w-16 h-16 text-brand-primary-600 transition-transform ${isCircleHovered ? 'scale-110' : ''}`} />
      </div>

      <Container className="relative z-10">
        <div className="flex items-center justify-center min-h-screen">
          {/* Translucent background box around all content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-white/20 backdrop-blur-md rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl border border-white/30"
          >
            {/* Centered Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="text-center max-w-5xl mx-auto"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-6xl lg:text-7xl font-bold leading-none tracking-tight mb-6"
              >
                <span className="text-brand-neutral-900">Precision</span>
                <br />
                <span className="text-brand-primary-600">
                  Mixing
                </span>
                <br />
                <span className="text-brand-neutral-900">at Scale</span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-2xl font-semibold text-brand-neutral-800 mb-4 max-w-3xl mx-auto"
              >
                Transform your production processes with our scalable microfluidic droplet platform.
              </motion.p>

              {/* Body copy */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="text-lg text-brand-neutral-600 leading-relaxed mb-8 max-w-3xl mx-auto"
              >
                [Placeholder: Still discovering applications - edit this copy later]
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 mb-12 justify-center"
              >
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="group relative overflow-hidden bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Schedule Consultation
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </Link>

                <Link href="/how-it-works">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="group relative overflow-hidden bg-white hover:bg-brand-primary-50 text-brand-primary-600 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-none"
                  >
                    <span className="relative z-10">
                      How It Works
                    </span>
                  </Button>
                </Link>
              </motion.div>

              {/* Live Metrics Strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="grid grid-cols-3 gap-6 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-brand-neutral-200 shadow-lg max-w-2xl mx-auto"
              >
                <div className="text-center flex flex-col justify-between h-full">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.0 }}
                    className="text-3xl font-bold text-brand-primary-600 mb-1"
                  >
                    95%
                  </motion.div>
                  <div className="text-sm text-brand-neutral-600">Monodispersity</div>
                </div>
                <div className="text-center flex flex-col justify-between h-full border-l border-brand-neutral-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.1 }}
                    className="text-xl font-bold text-brand-primary-600 mt-1 mb-1"
                  >
                    mL/min → L/hr
                  </motion.div>
                  <div className="text-sm text-brand-neutral-600">Scale Flexibility</div>
                </div>
                <div className="text-center flex flex-col justify-between h-full border-l border-brand-neutral-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                    className="text-3xl font-bold text-brand-primary-600 mb-1"
                  >
                    1-100μm
                  </motion.div>
                  <div className="text-sm text-brand-neutral-600">Size Range</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
