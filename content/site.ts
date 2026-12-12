// content/site.ts
// All copy for the v2 site lives here. Edit words here, not in components.
//
// Rules this copy follows (Hallmark floor + Unslop pass):
// - No invented numbers, customer names, logos or quotes. Where a real fact is
//   still missing, the field holds a `slot` and renders as a visible stand-in.
// - Short, concrete sentences. No "revolutionary", "seamless", "cutting-edge".
// - Sentence case everywhere. No eyebrow labels above headings.

export type MediaSlot = {
  kind: "photo" | "video"
  /** What should go here, written for the person supplying the file. */
  brief: string
  /** Aspect ratio as "w / h". */
  ratio: string
  /** Final path once the file exists, e.g. /media/chip-macro.jpg. Leave empty for a stand-in. */
  src?: string
  alt: string
}

export const site = {
  name: "Peak Emulsions",
  email: "info@peakemulsions.com",
  founderEmail: "co@peakemulsions.com",
  linkedin: "https://www.linkedin.com/company/peak-emulsions", // TODO: confirm URL
  nav: [
    { label: "Technology", href: "/technology" },
    { label: "Applications", href: "/applications" },
    { label: "About", href: "/about" },
  ],
  navAction: { label: "Contact", href: "/contact" },
}

export const home = {
  hero: {
    headline: "Every droplet the same size.",
    sentence: "We build microfluidic chips that make uniform droplets, then scale them up.",
    primary: { label: "Discuss your formulation", href: "/contact" },
    secondary: { label: "How it works", href: "/technology" },
    media: {
      kind: "video",
      brief: "High-speed microscope clip of the chip junction making droplets. 6–10 s loop, no audio, muted colour.",
      ratio: "4 / 3",
      alt: "Droplets forming at a microfluidic junction, seen under a microscope",
    } satisfies MediaSlot,
  },

  how: {
    title: "One junction, one droplet size",
    lede: "Two liquids meet in a channel narrower than a hair. The flow pinches the inner liquid off at the same point every time, so each droplet comes out the same size.",
    steps: [
      { title: "Two phases meet", body: "Oil and water phases enter the chip through separate channels." },
      { title: "The flow pinches", body: "At the junction, the outer flow squeezes the inner one until it breaks off." },
      { title: "Droplets leave uniform", body: "Size is set by channel geometry and flow rates, not by how hard you mix." },
    ],
  },

  why: {
    title: "Why uniform matters",
    lede: "Conventional high-shear and high-pressure mixers tear liquids apart. They produce a wide spread of droplet sizes, generate heat, and rely on stabilisers to hold the result together.",
    points: [
      { title: "Predictable behaviour", body: "A narrow size distribution means the emulsion ages, releases and feels the same from batch to batch." },
      { title: "Less energy in", body: "Droplets are formed by geometry, not brute force, so there is no high-pressure stage and far less heat." },
      { title: "Fewer additives", body: "Uniform droplets are more stable on their own, which can reduce how much stabiliser a formulation needs." },
    ],
    chartNote: "Illustrative shapes, not measured data.",
  },

  scale: {
    title: "Scaling by the chip, not the pump",
    lede: "One junction makes droplets slowly. Our background is large-area imprinting, so we pattern many junctions side by side on a single plate and run them in parallel.",
    note: "This is the part we are building now: the prototype runs today, and the parallel plate is in active development.",
    figureLabel: "An array of parallel junctions on one plate. Move the pointer over it.",
  },

  work: {
    title: "What we are working on",
    lede: "We run commercial projects and research collaborations while the prototype matures. Partner names appear here once they agree to be listed.",
    // TODO(Conor): replace each slot with a real project. `kind` is one of
    // "Commercial project" | "Research collaboration" | "Internal R&D".
    items: [
      { kind: "Commercial project", title: "Project title", field: "Field, e.g. cosmetics", slot: true },
      { kind: "Commercial project", title: "Project title", field: "Field, e.g. food & supplements", slot: true },
      { kind: "Research collaboration", title: "Project title", field: "Field, e.g. pharmaceuticals", slot: true },
      { kind: "Internal R&D", title: "Parallel junction plate", field: "Scale-up", slot: false },
    ],
  },

  status: {
    title: "Where we are",
    // TODO(Conor): add dates (month + year) when you are happy to publish them.
    stages: [
      { name: "Working prototype", state: "now", body: "Single-chip droplet generation running in the lab." },
      { name: "Use-case research", state: "now", body: "Testing formulations with partners to find where uniformity pays off most." },
      { name: "Parallel plate", state: "next", body: "Many junctions on one imprinted plate, for production volumes." },
      { name: "Pilot systems", state: "later", body: "Bench-top units placed with early customers." },
    ],
  },

  cta: {
    title: "Have a formulation that needs tighter droplets?",
    body: "Tell us what you make and what goes wrong with it today. We will tell you honestly whether our chips can help.",
    action: { label: "Start a conversation", href: "/contact" },
  },
}

export const technology = {
  hero: {
    headline: "Droplets set by geometry",
    sentence: "Microfluidic droplet generation, made in plates instead of single chips.",
    media: {
      kind: "photo",
      brief: "Macro photo of a chip or imprinted plate on a dark bench, lit from the side so the channels show.",
      ratio: "4 / 3",
      alt: "A Peak Emulsions microfluidic chip",
    } satisfies MediaSlot,
  },
  controls: {
    title: "What sets the droplet size",
    lede: "Three things decide how big each droplet is. All three are fixed or metered, so the result repeats.",
    items: [
      { name: "Channel geometry", body: "The width and depth of the junction, fixed when the chip is made." },
      { name: "Flow rate ratio", body: "How fast the inner phase flows relative to the outer phase." },
      { name: "Fluid properties", body: "Viscosity and interfacial tension of the two phases." },
    ],
  },
  compare: {
    title: "Against conventional mixing",
    head: ["", "High-shear / high-pressure", "Microfluidic (Peak)"],
    rows: [
      ["How droplets form", "Liquids are torn apart by force", "Flow pinches off droplets at a junction"],
      ["Size spread", "Wide", "Narrow"],
      ["Heat in the product", "Significant", "Minimal"],
      ["Stabiliser load", "Often high, to hold a mixed population", "Can be lower"],
      ["How it scales", "Bigger machine, more pressure", "More junctions in parallel"],
    ],
  },
  media: {
    title: "In the lab",
    slots: [
      { kind: "video", brief: "Rig overview: pumps, chip holder and collection, 10–15 s pan.", ratio: "16 / 9", alt: "The droplet generation rig in the lab" },
      { kind: "photo", brief: "Microscope still of a collected emulsion showing uniform droplets.", ratio: "1 / 1", alt: "Microscope image of uniform droplets" },
      { kind: "photo", brief: "Hands loading a chip, or the cleanroom imprinting step.", ratio: "1 / 1", alt: "A chip being prepared" },
    ] satisfies MediaSlot[],
  },
}

export const applications = {
  hero: {
    headline: "Where uniform droplets pay off",
    sentence: "We are still learning which products benefit most. These are the fields we are testing in.",
  },
  // `status` is shown as a chip. TODO(Conor): set each one honestly:
  // "Commercial project" | "Research" | "Exploring"
  items: [
    {
      id: "pharma",
      title: "Pharmaceuticals",
      status: "Exploring",
      body: "Uniform droplets give tighter control of dose and release, and gentle processing protects sensitive actives and biologics.",
      uses: ["Encapsulation for drug delivery", "Reproducible formulations", "Low-heat processing of biologics"],
      media: { kind: "photo", brief: "Pharma context: a vial or syringe of emulsion, plain background.", ratio: "4 / 3", alt: "Pharmaceutical emulsion sample" } satisfies MediaSlot,
    },
    {
      id: "cosmetics",
      title: "Cosmetics",
      status: "Exploring",
      body: "Stable texture with fewer synthetic stabilisers, and actives that stay protected inside the droplet.",
      uses: ["Creams and serums", "Encapsulated actives", "Shorter ingredient lists"],
      media: { kind: "photo", brief: "Cream or serum sample, side lit, close up.", ratio: "4 / 3", alt: "Cosmetic emulsion sample" } satisfies MediaSlot,
    },
    {
      id: "food",
      title: "Food & supplements",
      status: "Exploring",
      body: "Low-energy processing keeps vitamins and micronutrients intact and supports cleaner labels.",
      uses: ["Nutrient delivery", "Clean-label emulsions", "Flavour encapsulation"],
      media: { kind: "photo", brief: "Supplement or food emulsion in a glass, lab context.", ratio: "4 / 3", alt: "Food emulsion sample" } satisfies MediaSlot,
    },
    {
      id: "chemicals",
      title: "Chemicals & materials",
      status: "Exploring",
      body: "Tight particle size control for coatings, lubricants and adhesives gives predictable behaviour and less waste.",
      uses: ["Coatings", "Lubricants", "Adhesives and polymer beads"],
      media: { kind: "photo", brief: "Coating or polymer bead sample under the microscope.", ratio: "4 / 3", alt: "Industrial emulsion sample" } satisfies MediaSlot,
    },
  ],
  cta: {
    title: "Your field is not on the list?",
    body: "We are actively looking for use cases. If droplet size matters in your product, we want to hear about it.",
    action: { label: "Tell us about it", href: "/contact" },
  },
}

export const about = {
  hero: {
    headline: "A small team from imprinting and microfluidics",
    sentence: "We are taking droplet generation out of the lab and into production.",
    media: {
      kind: "photo",
      brief: "Team photo in the lab, natural light, everyone in frame. Replaces /images/team/team.jpg.",
      ratio: "3 / 2",
      alt: "The Peak Emulsions team",
    } satisfies MediaSlot,
  },
  team: [
    { name: "Nastasia Okulova", role: "CEO, co-founder", detail: "PhD, nanotechnology", body: "Leads commercialisation, partnerships and product strategy.", email: "nao@peakemulsions.com", photo: "/images/team/Nastasia .jpg" },
    { name: "Conor O'Sullivan", role: "CTO, co-founder", detail: "MSc, chemical engineering", body: "Owns the technical roadmap, validation and R&D.", email: "co@peakemulsions.com", linkedin: "https://www.linkedin.com/in/conor-o-sullivan-462345b0", photo: "/images/team/conor.jpg" },
    { name: "Simon Craig", role: "Student engineer", detail: "Scale-up and automation", body: "Builds the rig automation and stability testing." },
    // TODO(Conor): surname
    { name: "Mikkel", role: "Student engineer", detail: "Cleanroom operations", body: "Runs chip fabrication in the cleanroom." },
  ],
  // Advisory board and directors are hidden until real names are supplied.
  // Add entries here and they will render.
  advisors: [] as { name: string; role: string; body: string }[],
}

export const contact = {
  headline: "Talk to the engineers",
  sentence: "Tell us about your formulation. A founder replies, usually within two working days.", // TODO(Conor): confirm the reply time you can keep
  industries: ["Pharmaceuticals", "Cosmetics", "Food & supplements", "Chemicals & materials", "Research / academic", "Other"],
  interests: ["Uniform droplet size", "Energy use", "Fewer stabilisers", "Scale-up", "A joint project", "Investment"],
  noBackendNote: "Sending opens your email app with the message filled in. Prefer plain email? Write to",
}
