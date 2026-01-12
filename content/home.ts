export const homeContent = {
  hero: {
    headline: "Precision mixing at scale",
    subheadline:
      "Peak Emulsions develops machines for emulsion manufacturing. Enabling consistent, stable, and energy-efficient production of advanced formulations.",
    primaryCta: {
      label: "Schedule a technical consultation",
      href: "/consultation",
    },
    hasDropletAnimation: true,
  },

  credibility: {
    title: "Trusted by industry leaders",
    // TODO: Replace placeholder partner logos with actual client logos once available
    logos: [
      {
        name: "Partner 1",
        imageUrl: "https://placehold.co/120x60/e5e5e5/666?text=Partner+1",
      },
      {
        name: "Partner 2",
        imageUrl: "https://placehold.co/120x60/e5e5e5/666?text=Partner+2",
      },
      {
        name: "Partner 3",
        imageUrl: "https://placehold.co/120x60/e5e5e5/666?text=Partner+3",
      },
      {
        name: "Partner 4",
        imageUrl: "https://placehold.co/120x60/e5e5e5/666?text=Partner+4",
      },
      {
        name: "Partner 5",
        imageUrl: "https://placehold.co/120x60/e5e5e5/666?text=Partner+5",
      },
      {
        name: "Partner 6",
        imageUrl: "https://placehold.co/120x60/e5e5e5/666?text=Partner+6",
      },
    ],
  },

  applications: {
    title: "Applications & Markets",
    description:
      "Our microfluidic technology delivers precise, scalable emulsion solutions across diverse industries, from pharmaceuticals to food production.",
    // TODO: Replace placeholder images with actual images:
    // - Cosmetics section: Consider using shutterstock cream images (shutterstock_1880683702.jpg, shutterstock_2123539064.jpg, shutterstock_389571997.jpg)
    // - Consider using "PE product - demo of emulsions.jpg" for product demonstrations
    items: [
      {
        id: "pharma",
        title: "Pharmaceuticals",
        shortDescription: "Precise drug delivery systems with controlled uniformity",
        fullDescription:
          "Completely monodisperse droplets enable exceptional control over dosage, drug release, and formulation reproducibility. Our microfluidic technology enables precise droplet formation suitable for drug delivery, encapsulation, and advanced pharmaceutical development",
        image: "https://placehold.co/600x400/1f7a83/ffffff?text=Pharmaceuticals",
        features: [
          "Uniform droplet size for precise dosing",
          "Gentle handling of sensitive biologics",
          "Reproducible formulation consistency",
          "Controlled encapsulation for drug delivery",
        ],
        caseStudyLink: "#",
      },
      {
        id: "cosmetics",
        title: "Cosmetics",
        shortDescription: "Superior texture and stability for beauty products",
        fullDescription:
          "Achieve exceptional texture stability while protecting active ingredients. Our technology enables the creation of emulsions with consistent texture and structural stability—without reliance on aggressive processing or excessive synthetic emulsifiers.",
        image: "https://placehold.co/600x400/1f7a83/ffffff?text=Cosmetics",
        features: [
          "Enhanced texture and product stability",
          "Protection of active ingredients, such as vitamins and plant extracts",
          "Cleaner formulations with fewer additives and alignment with clean beuaty expectations",
          //"Simpler ingredient lists which align with clean beauty expectations",
        ],
        caseStudyLink: "1",
      },
      {
        id: "food",
        title: "Food & Supplements",
        shortDescription: "Preserve nutrients with gentle processing",
        fullDescription:
          "Gentle processing preserves vitamins and micronutrients while enabling cleaner formulations with fewer synthetic stabilizers. Our low-energy approach maintains ingredient integrity, delivering products high in nutrients and low in unnecessary additives.",
        image: "https://placehold.co/600x400/1f7a83/ffffff?text=Food+%26+Supplements",
        features: [
          "Preservation of vitamins and micronutrients",
          "Reduced need for synthetic stabilizers",
          "Clean label compatibility",
          "Energy-efficient processing",
        ],
        caseStudyLink: "#",
      },
      {
        id: "chemicals",
        title: "Chemicals & Materials",
        shortDescription: "Precision particle control for industrial applications",
        fullDescription:
          "In industrial chemistry and materials production, control over particle size and distribution plays a critical role in performance and reliability. Our precision emulsification systems enable tightly controlled dispersions and emulsions suitable for coatings, lubricants, adhesives, and other functional materials.",
        image: "https://placehold.co/600x400/1f7a83/ffffff?text=Chemicals",
        features: [
          "Precise particle size control",
          "Predictable material behavior across operating conditions",
          "Reduced waste through improved size and quality control",
          "Energy efficient processing suitable for industrial-scale production",
        ],
        caseStudyLink: "#",
      },
    ],
  },

  problemSolution: {
    problem: {
      title: "Traditional mixing methods fall short",
      description:
        "Traditional mixing technologies rely on high pressure and shear to break droplets apart. While effective, this process is inherently uncontrolled, often producing a wide range of droplet sizes and exposing formulations to localized heat and stress. To compensate for this variability at the microstructural level, manufacturers typically rely on higher energy input and more complex stabilizer systems.",
      // TODO: Consider using "Emulsion separation 2.png" or "stock formualtion.jpg" for problem visualization
      image: "https://placehold.co/600x400/dc2626/ffffff?text=Traditional+Methods",
    },
    solution: {
      title: "Microfluidic precision changes everything",
      description:
        " Our microfluidic technology enables gentle, highly controlled emulsification, producing droplets with exceptionally narrow size distributions. By reducing variability at the structural level, formulations can achieve improved stability with more efficient use of emulsifiers, lower energy input, and reduced thermal stress on sensitive ingredients. Unlike conventional high-pressure homogenization, which produces a broad range of droplet sizes, microfluidic emulsification generates uniform droplets under controlled flow conditions. This tighter size distribution reduces the physical driving forces behind coalescence and ripening, supporting formulation stability through structure rather than excess additives.",
      // TODO: Consider using "droplet distribution 2.png" to show the precision/solution
      image: "https://placehold.co/600x400/1f7a83/ffffff?text=Peak+Technology",
    },
  },

  features: {
    title: "Why Peak Emulsions?",
    description:
      "Our modular, scalable systems deliver consistent results from lab to full production.",
    items: [
      {
        id: "monodispersity",
        title: "Monodispersity",
        description:
          "Uniform droplet sizes ensure consistent product quality and predictable performance across every batch.",
      },
      {
        id: "energy-efficient",
        title: "Energy Efficient",
        description:
          "Significant energy savings compared to traditional high-pressure systems, reducing operational costs and environmental impact.",
      },
      {
        id: "fewer-additives",
        title: "Fewer Additives",
        description:
          "Naturally stable emulsions reduce dependency on chemical stabilizers, enabling cleaner formulations.",
      },
      {
        id: "scalable",
        title: "Scalable Design",
        description:
          "Modular architecture scales seamlessly from laboratory R&D to full industrial production volumes.",
      },
    ],
  },
}
