"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Container } from "@/components/layout/Container"
import { cn } from "@/lib/utils"

interface HeroSectionProps {
  headline: string
  subheadline: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  hasDropletAnimation?: boolean
}

/* =========================================================
   HERO BACKGROUND VIDEO – EASY TUNING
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
  scale: 1.03,
  grayscale: 0.35, // 0..1
  blurPx: 1, // 0..3
  baseOpacity: 0.85, // 0..1

  // Readability wash (overlay)
  washWhenPaused: 0.52, // stronger = calmer when frozen
  washWhenPlaying: 0.40, // lighter = more video visible when moving
  washFadeMs: 200,

   // Visuals when PAUSED (still frame)
   paused: {
    contrast: 1.15,   // 1 = normal, 1.1–1.25 works well
    saturate: 1,   // subtle pop
    blurPx: 0,      // slightly sharper than playing
    wash: 0.4,
    edgeShadow: true       // LESS wash so image pops
  },

  // Visuals when PLAYING (motion background)
  playing: {
    contrast: 1,
    saturate: 1,
    blurPx: 1,
    wash: 0.40,       // your current value
  },
}

export function HeroSection({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  hasDropletAnimation = false,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isActive, setIsActive] = useState(false) // hover/focus active
  const [isPlaying, setIsPlaying] = useState(false) // actual playing state

  // Helper: safe play/pause + state
  const playVideo = async () => {
    const v = videoRef.current
    if (!v) return
    try {
      v.playbackRate = HERO_BG.playbackRate
      // Some browsers need a second assignment
      requestAnimationFrame(() => {
        if (videoRef.current) videoRef.current.playbackRate = HERO_BG.playbackRate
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
      v.playbackRate = HERO_BG.playbackRate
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
    if (!HERO_BG.playOnHover) return

    const v = videoRef.current
    if (!v) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      pauseVideo()
      return
    }

    if (isActive) {
      playVideo()
    } else if (HERO_BG.pauseOnLeave) {
      pauseVideo() // freezes current frame
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive])

  // Touch: tap toggles play/pause
  const handlePointerDown = () => {
    if (!HERO_BG.tapToToggleOnTouch) return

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


const washOpacity = isPlaying
  ? visualState.wash
  : visualState.wash


  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        "min-h-[600px] lg:min-h-[700px] flex items-center",
        "bg-gradient-to-br from-brand-primary-50 via-white to-brand-secondary-50"
      )}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      onPointerDown={handlePointerDown}
    >
      {/* Background video: paused = still, playing = motion */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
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
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: `rgba(255,255,255,${washOpacity})`,
            transition: `background-color ${HERO_BG.washFadeMs}ms ease`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Background decoration blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-brand-primary-100 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-secondary-100 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Optional droplet animation hook */}
      {hasDropletAnimation && <div className="absolute inset-0 pointer-events-none" />}

      {/* Content */}
      <Container className="relative z-20 w-full">
        <div className="max-w-4xl mx-auto text-center py-20 lg:py-32">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-neutral-900 mb-6 leading-tight">
            {headline}
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-brand-neutral-700 mb-10 leading-relaxed max-w-3xl mx-auto">
            {subheadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href={primaryCta.href}
              className={cn(
                "inline-flex items-center justify-center",
                "px-8 py-4 text-lg font-semibold",
                "bg-brand-primary-500 text-white rounded-lg",
                "hover:bg-brand-primary-600 hover:scale-105",
                "transition-all duration-200",
                "shadow-lg hover:shadow-xl",
                "focus:outline-none focus:ring-2 focus:ring-brand-primary-500 focus:ring-offset-2"
              )}
            >
              {primaryCta.label}
            </Link>

            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className={cn(
                  "inline-flex items-center justify-center",
                  "px-8 py-4 text-lg font-semibold",
                  "bg-white text-brand-primary-600 rounded-lg border-2 border-brand-primary-500",
                  "hover:bg-brand-primary-50 hover:scale-105",
                  "transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-brand-primary-500 focus:ring-offset-2"
                )}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
