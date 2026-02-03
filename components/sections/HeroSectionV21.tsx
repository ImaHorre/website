"use client";

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/layout/Container"
import { VideoModal } from "@/components/ui/VideoModal"
import { ArrowRight, Play, ChevronDown } from "lucide-react"
import { motion } from "framer-motion"

/* =========================================================
   V2.1 HERO BACKGROUND VIDEO – SAME AS V2
   ========================================================= */
const HERO_BG_V21 = {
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

  // Visual styling (applied to the video element) - Same as V2
  scale: 1.05,
  grayscale: 0.25, // Less grayscale than V1
  blurPx: 0.5, // Less blur than V1
  baseOpacity: 0.70, // Different opacity than V1

  // Readability wash (overlay) - Same as V2
  washWhenPaused: 0.65, // Different wash than V1
  washWhenPlaying: 0.45, // Different wash than V1
  washFadeMs: 250,

   // Visuals when PAUSED (still frame) - Same as V2
   paused: {
    contrast: 1.10,
    saturate: 1.05,
    blurPx: 0,
    wash: 0.5,
    edgeShadow: true
  },

  // Visuals when PLAYING (motion background) - Same as V2
  playing: {
    contrast: 1.05,
    saturate: 1.02,
    blurPx: 0.5,
    wash: 0.45,
  },
}

export default function HeroSectionV21() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isActive, setIsActive] = useState(false) // hover/focus active
  const [isPlaying, setIsPlaying] = useState(false) // actual playing state

  // Helper: safe play/pause + state
  const playVideo = async () => {
    const v = videoRef.current
    if (!v) return
    try {
      v.playbackRate = HERO_BG_V21.playbackRate
      // Some browsers need a second assignment
      requestAnimationFrame(() => {
        if (videoRef.current) videoRef.current.playbackRate = HERO_BG_V21.playbackRate
      })
      await v.play()
      setIsPlaying(true)
    } catch {
      // autoplay/tap restrictions can still block; ignore quietly
      setIsPlaying(false)
    }
  }

  const pauseVideo = () => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    setIsPlaying(false)
  }

  // Ensure the video shows a "still" at rest:
  // - keep it paused by default
  // - nudge loading so the first frame is available
  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    // Start paused -> still
    v.pause()
    setIsPlaying(false)

    // Respect reduced motion: keep paused always
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      v.pause()
      return
    }

    const onLoadedData = () => {
      // When data is loaded, the first frame can render
      // Keep it paused so it behaves like a still.
      v.playbackRate = HERO_BG_V21.playbackRate
      v.pause()
      setIsPlaying(false)
    }

    v.addEventListener("loadeddata", onLoadedData)

    return () => {
      v.removeEventListener("loadeddata", onLoadedData)
    }
  }, [])

  // Desktop hover/focus behavior: play on enter, pause on leave
  useEffect(() => {
    if (!HERO_BG_V21.playOnHover) return

    const v = videoRef.current
    if (!v) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      pauseVideo()
      return
    }

    if (isActive) {
      playVideo()
    } else if (HERO_BG_V21.pauseOnLeave) {
      pauseVideo() // freezes current frame
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive])

  // Touch: tap toggles play/pause
  const handlePointerDown = () => {
    if (!HERO_BG_V21.tapToToggleOnTouch) return

    // Heuristic: only toggle on touch pointers
    // (mouse will still use hover)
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

  const visualState = isPlaying ? HERO_BG_V21.playing : HERO_BG_V21.paused

  const mediaStyle: React.CSSProperties = {
    transform: `scale(${HERO_BG_V21.scale})`,
    opacity: HERO_BG_V21.baseOpacity,
    filter: `
      grayscale(${HERO_BG_V21.grayscale})
      blur(${visualState.blurPx}px)
      contrast(${visualState.contrast})
      saturate(${visualState.saturate})
    `,
    transition: "filter 250ms ease, opacity 250ms ease",
  }

  const washOpacity = isPlaying
    ? visualState.wash
    : visualState.wash

  return (
    <>
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc="/images/hero_video.mp4"
        title="Peak Emulsions Technology Demo"
      />
      <section
        className="relative min-h-screen flex items-center bg-gradient-to-br from-brand-primary-50 via-white to-brand-secondary-50"
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
        onPointerDown={handlePointerDown}
      >
        {/* V1-Style Background video: paused = still, playing = motion */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover min-h-full min-w-full"
            style={mediaStyle}
            muted
            loop={HERO_BG_V21.loop}
            playsInline
            preload={HERO_BG_V21.preload}
            aria-hidden="true"
          >
            <source src={HERO_BG_V21.videoSrc} type="video/mp4" />
          </video>

          {/* Readability wash overlay - ensure full coverage */}
          <div
            className="absolute inset-0 pointer-events-none w-full h-full"
            style={{
              backgroundColor: `rgba(255,255,255,${washOpacity})`,
              transition: `background-color ${HERO_BG_V21.washFadeMs}ms ease`,
            }}
            aria-hidden="true"
          />
        </div>

        {/* Background decoration blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-brand-primary-100 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-secondary-100 rounded-full blur-3xl opacity-20" />
        </div>

        <Container className="relative z-10">
          <div className="flex items-center justify-center min-h-screen">
            {/* V2.1 NEW: Translucent background box around all content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-white/20 backdrop-blur-md rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl border border-white/30"
            >
              {/* Centered Content - Same as V2 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="text-center max-w-5xl mx-auto"
              >

                {/* Headline Options - Toggle by commenting/uncommenting */}

                {/* Option 1: Current (Active) */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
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

                {/* Option 2: Droplet Focus
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-6xl lg:text-7xl font-bold leading-none tracking-tight mb-6"
                >
                  <span className="text-brand-neutral-900">Precision</span>
                  <br />
                  <span className="bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 bg-clip-text text-transparent">
                    Droplets
                  </span>
                  <br />
                  <span className="text-brand-neutral-900">at Scale</span>
                </motion.h1>
                */}

                {/* Option 3: Platform Focus
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-6xl lg:text-7xl font-bold leading-none tracking-tight mb-6"
                >
                  <span className="text-brand-neutral-900">Scalable</span>
                  <br />
                  <span className="bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 bg-clip-text text-transparent">
                    Microfluidics
                  </span>
                  <br />
                  <span className="text-brand-neutral-900">Platform</span>
                </motion.h1>
                */}

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-xl text-brand-neutral-700 leading-relaxed mb-8 max-w-3xl mx-auto"
                >
                  Transform your production processes with our scalable microfluidic droplet platform.
                  Unlike traditional microfluidic systems, we deliver precision droplet formation from lab-scale through industrial manufacturing.
                  Whether you&apos;re developing specialized chemicals, processing materials for further refinement, or creating precise formulations,
                  our platform maintains <strong className="text-brand-primary-600">95% monodispersity</strong> across any scale.
                </motion.p>

                {/* Enhanced CTA Section */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="flex flex-col sm:flex-row gap-4 mb-12 justify-center"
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

                {/* Live Metrics Strip - Keep this trio of specs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="grid grid-cols-3 gap-6 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-brand-neutral-200 shadow-lg max-w-2xl mx-auto"
                >
                  <div className="text-center">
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
                  <div className="text-center border-l border-brand-neutral-200">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 1.1 }}
                      className="text-xl font-bold text-brand-secondary-600 mb-1"
                    >
                      mL/min → L/hr
                    </motion.div>
                    <div className="text-sm text-brand-neutral-600">Scale Flexibility</div>
                  </div>
                  <div className="text-center border-l border-brand-neutral-200">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 1.2 }}
                      className="text-3xl font-bold text-green-600 mb-1"
                    >
                      1-100μm
                    </motion.div>
                    <div className="text-sm text-brand-neutral-600">Size Range</div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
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