"use client"

import { useEffect, useRef, useState } from "react"
import type { MediaSlot as Slot } from "@/content/site"

/**
 * A photo or video slot. With `src` empty it shows a dashed stand-in that says
 * what belongs there, so the page reads as finished-in-progress, never broken.
 * Drop the file into /public/media and set `src` in content/site.ts.
 */
export function MediaSlot({ slot, priority = false }: { slot: Slot; priority?: boolean }) {
  const filled = Boolean(slot.src)
  return (
    <div className={`slot${filled ? " slot--filled" : ""}`} style={{ aspectRatio: slot.ratio }}>
      {filled && slot.kind === "photo" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={slot.src} alt={slot.alt} loading={priority ? "eager" : "lazy"} />
      )}
      {filled && slot.kind === "video" && <LoopVideo src={slot.src!} label={slot.alt} />}
      {!filled && (
        <>
          <svg className="slot__mark" viewBox="0 0 28 28" aria-hidden="true">
            {slot.kind === "video" ? (
              <path d="M4 6h14v16H4zM18 11l6-3v12l-6-3" fill="none" stroke="currentColor" strokeWidth="1.25" />
            ) : (
              <path d="M3 6h22v16H3zM3 18l6-5 5 4 4-3 7 5" fill="none" stroke="currentColor" strokeWidth="1.25" />
            )}
          </svg>
          <div className="slot__brief">
            <span className="slot__kind">{slot.kind === "video" ? "Video to come" : "Photo to come"}</span>
            <span>{slot.brief}</span>
            <span className="visually-hidden">{slot.alt}</span>
          </div>
        </>
      )}
    </div>
  )
}

function LoopVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause()
      setPlaying(false)
    }
  }, [])
  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      void v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }
  return (
    <>
      <video ref={ref} src={src} autoPlay muted loop playsInline aria-label={label} />
      <button
        type="button"
        className="btn btn--sm"
        onClick={toggle}
        style={{ position: "absolute", right: "var(--space-sm)", bottom: "var(--space-sm)" }}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </>
  )
}
