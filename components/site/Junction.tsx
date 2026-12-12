/**
 * The signature: a flow-focusing junction drawn from the method itself.
 * The dispersed phase (teal) is pinched by the continuous phase from above and
 * below, and leaves as a train of equal droplets. Pure SVG + CSS; it holds
 * still under prefers-reduced-motion and reads fine with scripts off.
 */
const DROPS = [262, 322, 382, 442, 502, 562]

export function Junction({ caption = true }: { caption?: boolean }) {
  return (
    <figure className="junction" style={{ margin: 0 }}>
      <svg viewBox="0 0 560 360" role="img" aria-labelledby="junction-title">
        <title id="junction-title">
          Schematic of a flow-focusing junction: one liquid enters from the left, a second liquid squeezes it from above
          and below, and it leaves on the right as a row of droplets that are all the same size.
        </title>
        <defs>
          <clipPath id="outlet-clip">
            <rect x="244" y="156" width="296" height="48" />
          </clipPath>
        </defs>

        {/* channel network */}
        <path
          className="j-wall"
          d="M20 166 H196 V30 H224 V172 H244 V156 H540 V204 H244 V188 H224 V330 H196 V194 H20 Z"
        />

        {/* continuous phase flowing in from top and bottom */}
        <path className="j-flow" d="M210 36 V160" />
        <path className="j-flow" d="M210 324 V200" />

        {/* dispersed phase */}
        <rect className="j-inner" x="20.6" y="167" width="176" height="26" />
        <path className="j-neck" d="M196 170 H228 a12 10 0 0 1 0 20 H196 Z" />

        {/* droplets */}
        <g clipPath="url(#outlet-clip)" style={{ ["--j-travel" as string]: "60px" }}>
          {DROPS.map((cx) => (
            <circle key={cx} className="j-drop" cx={cx} cy="180" r="15" />
          ))}
        </g>

        {/* labels, set in the body face */}
        <line className="j-tick" x1="100" y1="160" x2="100" y2="128" />
        <text className="j-label" x="100" y="120" textAnchor="middle">Dispersed phase</text>
        <line className="j-tick" x1="230" y1="60" x2="262" y2="60" />
        <text className="j-label" x="268" y="64">Continuous phase</text>
        <line className="j-tick" x1="230" y1="300" x2="262" y2="300" />
        <text className="j-label" x="268" y="304">Continuous phase</text>
        <line className="j-tick" x1="440" y1="210" x2="440" y2="236" />
        <text className="j-label" x="440" y="252" textAnchor="middle">Uniform droplets</text>
      </svg>
      {caption && (
        <figcaption className="junction__caption">
          <span>Flow-focusing junction, schematic</span>
          <span className="measured">size = f(geometry, flow ratio)</span>
        </figcaption>
      )}
    </figure>
  )
}
