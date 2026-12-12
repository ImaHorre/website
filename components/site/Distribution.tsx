/**
 * Two droplet-size distributions, drawn as shapes only. No axis values: we do
 * not publish measured numbers until we have them (Hallmark 46a).
 * TODO(Conor): when you have a measured distribution, replace with real data
 * and put units on the x axis.
 */
function curve(mu: number, sigma: number, peak: number, w: number, h: number) {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const x = (i / 120) * w
    const y = h - peak * Math.exp(-((x - mu) ** 2) / (2 * sigma ** 2))
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return `M0,${h} L${pts.join(" L")} L${w},${h} Z`
}

export function Distribution({ note }: { note: string }) {
  const W = 520
  const H = 220
  return (
    <figure className="dist" style={{ margin: 0 }}>
      <svg viewBox={`-10 -10 ${W + 20} ${H + 44}`} role="img" aria-labelledby="dist-title">
        <title id="dist-title">
          Illustration: conventional mixing gives a low, wide spread of droplet sizes; microfluidic generation gives a tall,
          narrow peak.
        </title>
        <path className="dist__wide" d={curve(W * 0.5, 82, 92, W, H)} />
        <path className="dist__narrow" d={curve(W * 0.5, 13, 200, W, H)} />
        <line className="dist__axis" x1="0" y1={H} x2={W} y2={H} />
        <text className="dist__text" x="0" y={H + 22}>Smaller droplets</text>
        <text className="dist__text" x={W} y={H + 22} textAnchor="end">Larger droplets</text>
      </svg>
      <figcaption>
        <div className="dist__legend">
          <span><i className="dist__key dist__key--accent" aria-hidden="true" /> Microfluidic junction</span>
          <span><i className="dist__key" aria-hidden="true" /> High-shear mixing</span>
          <span>{note}</span>
        </div>
      </figcaption>
    </figure>
  )
}
