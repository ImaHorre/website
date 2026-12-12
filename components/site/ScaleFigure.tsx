"use client"

import { Terrain } from "@lucasmarkes/hairline/react"

/**
 * Hairline's Terrain figure stands in for the parallel junction plate: a field
 * of identical units that respond together. Colours come from the --hairline-*
 * tokens in app/tokens.css.
 * TODO: replace with a custom figure of the plate made with /hairline-create.
 */
export function ScaleFigure({ label }: { label: string }) {
  return (
    <figure className="figure-frame" style={{ margin: 0 }}>
      <Terrain intensity={0.55} play theme="light" label={label} />
      <figcaption>{label}</figcaption>
    </figure>
  )
}
