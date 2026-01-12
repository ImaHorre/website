# Peak Emulsions Website - Comprehensive Design Review

## Executive Summary

I've conducted a thorough analysis of your Peak Emulsions Next.js website. The site has a solid technical foundation with good accessibility practices, clean code architecture, and modern React patterns. However, there are significant opportunities to enhance visual appeal, user engagement, and conversion effectiveness. This review identifies 47 actionable recommendations across design, functionality, content presentation, and user experience.

**Current Strengths:**
- Clean, professional design foundation
- Good accessibility (skip links, ARIA labels, focus states)
- Responsive mobile-first approach
- Interactive hero video background
- Well-structured component architecture
- Modern tech stack (Next.js 15, React 19, TypeScript)

**Key Gaps:**
- Limited visual storytelling and scientific visualization
- Missing critical pages (Technology, Markets, Case Studies)
- Insufficient trust-building elements
- No data visualization or interactive demos
- Limited animation and micro-interactions
- Weak conversion optimization
- Missing video content beyond hero

---

## 1. DESIGN IMPROVEMENTS & VISUAL ENHANCEMENTS

### 1.1 Visual Hierarchy & Typography

**Issue:** The current design uses a conservative typography scale that doesn't create enough visual excitement for a cutting-edge technology company.

**Recommendations:**

**A. Enhanced Typography System**
```typescript
// tailwind.config.ts - Enhanced font sizes
fontSize: {
  'display-xl': ['5.5rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
  'display-lg': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
  'display': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
  'h1': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
  'h2': ['2.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
  // Add gradient text utilities
}
```

**B. Implement Gradient Text Accents**
Create a utility for eye-catching gradient text on key phrases:
```css
/* globals.css */
.text-gradient-primary {
  background: linear-gradient(135deg, #1f7a83 0%, #00a087 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.text-gradient-animate {
  background: linear-gradient(
    90deg,
    #1f7a83 0%,
    #00a087 25%,
    #1f7a83 50%,
    #00a087 75%,
    #1f7a83 100%
  );
  background-size: 200% 100%;
  animation: gradient-shift 8s ease infinite;
}
```

### 1.2 Color System Enhancement

**Issue:** The current color palette is functional but lacks depth and doesn't leverage color psychology for conversion.

**Recommendations:**

**A. Expanded Color Palette**
```typescript
// Add to tailwind.config.ts
colors: {
  brand: {
    // Add success/energy colors for CTAs and highlights
    energy: {
      50: '#fff7ed',
      500: '#f59e0b', // Amber for energy efficiency messaging
      700: '#b45309',
    },
    // Add visualization colors
    visualization: {
      blue: '#3b82f6',
      teal: '#14b8a6',
      purple: '#a855f7',
      pink: '#ec4899',
    }
  }
}
```

### 1.3 Spacing & Layout Improvements

**Issue:** Some sections feel cramped, especially on larger screens. The 1440px max-width is good, but internal spacing needs optimization.

**Recommendations:**

**A. Enhanced Spacing System**
```typescript
// Add to tailwind.config.ts
spacing: {
  'section': '6rem',
  'section-sm': '4rem',
  'section-lg': '8rem',
  'section-xl': '10rem', // NEW
  'content-gap': '3rem', // NEW - for content blocks
  'card-padding': '2rem', // NEW - consistent card padding
}
```

### 1.4 Card & Component Styling

**Issue:** The current card designs (FeatureList, ApplicationRows) are minimal. They need more visual depth and personality.

**Recommendations:**

**A. Enhanced Card Styling with Borders and Shadows**
Create sophisticated card variants:
```css
/* globals.css */
.card-elevated {
  @apply bg-white rounded-xl border border-brand-neutral-200 shadow-sm
         hover:shadow-xl hover:border-brand-primary-200
         transition-all duration-300;
}

.card-gradient-border {
  position: relative;
  background: white;
  border-radius: 12px;
}

.card-gradient-border::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 12px;
  padding: 1px;
  background: linear-gradient(135deg, #1f7a83, #00a087);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}
```

**B. Add Subtle Patterns/Textures**
Consider adding subtle noise or dot patterns to section backgrounds for depth:
```css
.section-textured {
  background-image:
    radial-gradient(circle at 1px 1px, rgba(31, 122, 131, 0.04) 1px, transparent 0);
  background-size: 32px 32px;
}
```

### 1.5 Hero Section Enhancements

**Issue:** While the video background is excellent, the hero lacks a strong visual anchor and call-to-action emphasis.

**Recommendations:**

**A. Add Animated Metrics Strip**
Insert a live-data style metrics bar below the hero CTAs:
```typescript
// components/sections/HeroMetrics.tsx
<div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
  <div className="text-center">
    <div className="text-3xl font-bold text-brand-primary-600">95%</div>
    <div className="text-sm text-brand-neutral-600">Energy Reduction</div>
  </div>
  {/* More metrics */}
</div>
```

**B. Add Floating Action Indicator**
Subtle animated arrow or scroll indicator:
```typescript
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
  <ChevronDown className="w-8 h-8 text-brand-primary-500 opacity-60" />
</div>
```

---

## 2. NEW FEATURES & FUNCTIONALITY RECOMMENDATIONS

### 2.1 Interactive Product Visualizations

**CRITICAL MISSING FEATURE:** The site needs visual demonstrations of the technology.

**A. Droplet Size Distribution Visualizer**
Location: Add as new section on homepage after ProblemSolution

**Implementation:**
```typescript
// components/sections/DropletVisualizer.tsx
"use client"

import { useState } from 'react'
import { Slider } from '@/components/ui/slider' // or build custom

export function DropletVisualizer() {
  const [monodispersity, setMonodispersity] = useState(95)

  return (
    <section className="py-section-lg bg-gradient-to-br from-brand-primary-50 to-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Interactive Canvas */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h3 className="text-h3 font-bold mb-4">
              See the Difference: Monodisperse vs Traditional
            </h3>

            {/* Canvas/SVG showing droplets */}
            <div className="aspect-square bg-brand-neutral-50 rounded-lg mb-6 relative overflow-hidden">
              {/* Render droplets with varying sizes based on slider */}
              <DropletCanvas monodispersity={monodispersity} />
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium">
                Adjust Monodispersity: {monodispersity}%
              </label>
              <Slider
                value={[monodispersity]}
                onValueChange={(v) => setMonodispersity(v[0])}
                min={50}
                max={100}
                step={1}
              />
            </div>
          </div>

          {/* Right: Explanatory content */}
          <div>
            <h2 className="text-h2 font-bold mb-6">
              Precision at the Microscale
            </h2>
            <p className="text-body-lg text-brand-neutral-700 mb-6">
              Our microfluidic technology achieves over 95% monodispersity,
              meaning nearly uniform droplet sizes throughout your emulsion.
            </p>
            {/* Benefits list */}
          </div>
        </div>
      </Container>
    </section>
  )
}
```

**Visual Design:**
- Show side-by-side comparison: Peak vs Traditional mixing
- Animate droplets forming and flowing
- Use color coding (green = uniform, red = inconsistent)
- Show real microscopy images alongside the visualization

### 2.2 Technology Deep-Dive Page

**CRITICAL MISSING PAGE:** There's a navigation link to `/technology` but no page exists.

**Create:** `app/technology/page.tsx`

**Sections to Include:**
1. **Hero:** "The Science Behind Peak Emulsions"
2. **How It Works:** Step-by-step animated process diagram
3. **Technical Specifications:** Expandable specs table
4. **Comparison Matrix:** Peak vs High-Pressure Homogenizers vs Rotor-Stator
5. **Scientific Validation:** Published research, white papers
6. **Video Demo:** Actual equipment in operation
7. **3D Product Viewer:** Interactive 3D model of the device

**Key Component:**
```typescript
// components/sections/ProcessDiagram.tsx
"use client"

export function ProcessDiagram() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      title: "Inlet Flow",
      description: "Separate input streams for each phase",
      visual: <InletFlowAnimation />
    },
    {
      title: "Microfluidic Channel",
      description: "Precision-engineered channels control droplet formation",
      visual: <ChannelAnimation />
    },
    {
      title: "Droplet Generation",
      description: "Uniform droplets form at controlled size",
      visual: <DropletFormationAnimation />
    },
    {
      title: "Collection",
      description: "Stable emulsion output",
      visual: <CollectionAnimation />
    }
  ]

  return (
    <div className="bg-brand-neutral-900 text-white py-section-lg">
      {/* Interactive step-by-step visualization */}
      {/* Progress indicator */}
      {/* Auto-advance or click-through */}
    </div>
  )
}
```

### 2.3 Markets/Applications Page

**CRITICAL MISSING PAGE:** Navigation link exists but page doesn't.

**Create:** `app/markets/page.tsx`

**Structure:**
1. **Hero:** Industry-specific hero based on visitor (if detectable) or generic
2. **Industry Deep Dives:** Dedicated sections per industry
   - Pharmaceuticals: Drug delivery, encapsulation, biologics
   - Cosmetics: Texture, stability, clean beauty
   - Food: Nutrient preservation, clean label
   - Chemicals: Coatings, adhesives, functional materials
3. **Case Studies Carousel**
4. **ROI Calculator:** Interactive tool to estimate cost savings
5. **Industry-Specific CTAs**

**Key Component:**
```typescript
// components/sections/ROICalculator.tsx
"use client"

export function ROICalculator() {
  const [inputs, setInputs] = useState({
    productionVolume: 1000, // liters/day
    currentEnergyCost: 0.15, // per kWh
    additiveCost: 50, // per kg
  })

  const calculations = {
    energySavings: inputs.productionVolume * 0.40 * inputs.currentEnergyCost,
    additiveSavings: inputs.productionVolume * 0.02 * inputs.additiveCost,
    qualityImprovement: 15, // % reduction in waste
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
      <h3 className="text-h3 font-bold mb-8">Calculate Your Savings</h3>

      {/* Input sliders */}
      {/* Real-time calculation display */}
      {/* Animated number counters */}

      <div className="mt-8 p-6 bg-brand-primary-50 rounded-xl">
        <div className="text-4xl font-bold text-brand-primary-600 mb-2">
          <AnimatedNumber value={calculations.energySavings + calculations.additiveSavings} />
          <span className="text-2xl">/day</span>
        </div>
        <p className="text-brand-neutral-700">Estimated daily savings</p>
      </div>

      <button className="mt-6 w-full btn-primary">
        Get Detailed ROI Analysis
      </button>
    </div>
  )
}
```

### 2.4 Case Studies & Social Proof

**MISSING FEATURE:** No case studies, testimonials, or detailed success stories.

**Create:**
- `app/case-studies/page.tsx` - Main listing
- `app/case-studies/[slug]/page.tsx` - Individual case study pages
- Database/CMS: Structure for case study content

**Case Study Template Structure:**
```typescript
interface CaseStudy {
  slug: string
  title: string
  client: string // or "Confidential Client"
  industry: 'pharma' | 'cosmetics' | 'food' | 'chemicals'
  hero_image: string
  challenge: string
  solution: string
  results: {
    metric: string
    value: string
    improvement: string
  }[]
  quote?: {
    text: string
    author: string
    role: string
    avatar?: string
  }
  images: string[]
  published_date: string
}
```

**Visual Design:**
- Hero image with overlay gradient
- Challenge/Solution side-by-side cards
- Animated metrics grid showing results
- Pull quote callout with client photo
- Before/After comparison images
- Related case studies carousel

### 2.5 Video Content Integration

**MISSING FEATURE:** Beyond the hero video, there's no video content showcasing the technology.

**Recommendations:**

**A. Create Video Gallery Section**
```typescript
// components/sections/VideoShowcase.tsx
"use client"

export function VideoShowcase() {
  const videos = [
    {
      id: 'process',
      title: 'Droplet Formation Process',
      thumbnail: '/images/video-thumbs/process.jpg',
      duration: '2:30',
      category: 'Technology'
    },
    {
      id: 'customer-testimonial',
      title: 'Customer Success: Pharma Application',
      thumbnail: '/images/video-thumbs/testimonial.jpg',
      duration: '3:45',
      category: 'Case Study'
    },
    // More videos
  ]

  return (
    <section className="py-section bg-brand-neutral-900">
      <Container>
        <h2 className="text-h2 font-bold text-white mb-12 text-center">
          See Peak Emulsions in Action
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </Container>
    </section>
  )
}

function VideoCard({ video }) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="group cursor-pointer" onClick={() => setIsPlaying(true)}>
      <div className="relative aspect-video rounded-xl overflow-hidden">
        <Image src={video.thumbnail} alt={video.title} fill className="object-cover" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-brand-primary-600 ml-1" />
            </div>
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 rounded text-xs text-white">
          {video.duration}
        </div>
      </div>

      <h3 className="mt-3 font-semibold text-white group-hover:text-brand-primary-400 transition-colors">
        {video.title}
      </h3>
      <p className="text-sm text-brand-neutral-400">{video.category}</p>
    </div>
  )
}
```

**B. Embed Video in Strategic Locations**
- Technology page: Manufacturing process video
- Applications: Industry-specific demos
- About page: Team introduction video
- Homepage: Add "Watch Demo" modal

### 2.6 Live Data Dashboard (Optional Advanced Feature)

**ASPIRATIONAL FEATURE:** For clients with deployed systems, show real-time performance data.

```typescript
// components/sections/LiveDashboard.tsx
export function LiveDashboard() {
  return (
    <section className="py-section bg-gradient-to-br from-brand-neutral-900 to-brand-primary-900">
      <Container>
        <h2 className="text-h2 font-bold text-white mb-12 text-center">
          Real-Time Performance: Client Systems Worldwide
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Live metrics */}
          <MetricCard
            icon={<Activity />}
            label="Systems Online"
            value="24"
            trend="+2 this week"
            pulse
          />
          <MetricCard
            icon={<Zap />}
            label="Energy Saved Today"
            value="1,247 kWh"
            trend="+12% vs avg"
          />
          <MetricCard
            icon={<Droplets />}
            label="Liters Processed"
            value="85,392"
            trend="Last 24 hours"
          />
        </div>

        {/* World map with ping animations showing active systems */}
        <div className="mt-12">
          <WorldMapVisualization />
        </div>
      </Container>
    </section>
  )
}
```

### 2.7 Resource Library

**MISSING FEATURE:** No downloadable resources, white papers, or technical documentation.

**Create:** `app/resources/page.tsx`

**Content Types:**
- White Papers (PDF downloads with form gate)
- Technical Datasheets
- Application Notes
- Webinar Recordings
- Industry Reports
- FAQ Database

**Component:**
```typescript
// components/sections/ResourceGrid.tsx
export function ResourceGrid() {
  const resources = [
    {
      type: 'whitepaper',
      title: 'Microfluidic Emulsification: A Comprehensive Guide',
      description: '24-page technical overview of microfluidic principles',
      thumbnail: '/images/resources/whitepaper-1.jpg',
      downloadUrl: '/downloads/whitepaper-1.pdf',
      gated: true, // Requires form fill
    },
    // More resources
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {resources.map(resource => (
        <ResourceCard key={resource.title} resource={resource} />
      ))}
    </div>
  )
}

function ResourceCard({ resource }) {
  return (
    <div className="bg-white rounded-xl border border-brand-neutral-200 overflow-hidden hover:shadow-xl transition-all group">
      <div className="relative aspect-[4/3]">
        <Image src={resource.thumbnail} alt={resource.title} fill className="object-cover" />
        <div className="absolute top-3 left-3 px-3 py-1 bg-brand-primary-500 text-white text-xs font-semibold rounded">
          {resource.type.toUpperCase()}
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-semibold text-lg mb-2 group-hover:text-brand-primary-600 transition-colors">
          {resource.title}
        </h3>
        <p className="text-sm text-brand-neutral-600 mb-4">
          {resource.description}
        </p>

        <button className="w-full btn-secondary">
          <Download className="w-4 h-4 mr-2" />
          {resource.gated ? 'Get Free Copy' : 'Download'}
        </button>
      </div>
    </div>
  )
}
```

### 2.8 Email Capture & Lead Magnet

**MISSING FEATURE:** No newsletter signup or exit-intent popups.

**Recommendations:**

**A. Newsletter Signup Component**
```typescript
// components/sections/NewsletterSignup.tsx
export function NewsletterSignup() {
  return (
    <section className="py-section bg-gradient-to-br from-brand-primary-500 to-brand-secondary-500">
      <Container>
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-h2 font-bold mb-4">
            Stay Updated on Emulsion Technology
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Get monthly insights, case studies, and technical updates delivered to your inbox.
          </p>

          <form className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg text-brand-neutral-900"
            />
            <button type="submit" className="px-6 py-3 bg-white text-brand-primary-600 font-semibold rounded-lg hover:scale-105 transition-transform">
              Subscribe
            </button>
          </form>

          <p className="mt-4 text-sm opacity-75">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </Container>
    </section>
  )
}
```

**B. Exit-Intent Popup**
```typescript
// components/ExitIntentModal.tsx
"use client"

import { useEffect, useState } from 'react'

export function ExitIntentModal() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        // Mouse leaving top of viewport
        const hasSeenPopup = localStorage.getItem('exitPopupSeen')
        if (!hasSeenPopup) {
          setIsVisible(true)
          localStorage.setItem('exitPopupSeen', 'true')
        }
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => document.removeEventListener('mouseleave', handleMouseLeave)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg p-8 relative animate-scale-in">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4"
        >
          <X className="w-6 h-6" />
        </button>

        <h3 className="text-2xl font-bold mb-4">
          Before You Go...
        </h3>
        <p className="text-brand-neutral-700 mb-6">
          Download our free guide: "5 Ways to Reduce Emulsion Production Costs"
        </p>

        <form className="space-y-4">
          <input type="email" placeholder="Email" className="w-full px-4 py-3 border rounded-lg" />
          <button type="submit" className="w-full btn-primary">
            Send Me the Guide
          </button>
        </form>
      </div>
    </div>
  )
}
```

---

## 3. ANIMATION & INTERACTION SUGGESTIONS

### 3.1 Scroll-Based Animations

**Issue:** The site feels static. Adding scroll-triggered animations will significantly improve engagement.

**Recommendations:**

**A. Install Framer Motion**
```bash
npm install framer-motion
```

**B. Create Reveal Animation Wrapper**
```typescript
// components/animations/RevealOnScroll.tsx
"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface RevealOnScrollProps {
  children: React.ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
}

export function RevealOnScroll({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6
}: RevealOnScrollProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const directions = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 }
  }

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        ...directions[direction]
      }}
      animate={isInView ? {
        opacity: 1,
        x: 0,
        y: 0
      } : {}}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {children}
    </motion.div>
  )
}
```

**Usage:**
```typescript
// Wrap sections for staggered reveal
<RevealOnScroll direction="up" delay={0}>
  <h2>Applications</h2>
</RevealOnScroll>

<div className="grid md:grid-cols-3 gap-8">
  {features.map((feature, i) => (
    <RevealOnScroll key={feature.id} delay={i * 0.1}>
      <FeatureCard feature={feature} />
    </RevealOnScroll>
  ))}
</div>
```

### 3.2 Number Counters

**Implementation:**
```typescript
// components/animations/AnimatedNumber.tsx
"use client"

import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

export function AnimatedNumber({
  value,
  duration = 2,
  suffix = '',
  prefix = ''
}: {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)

      // Easing function
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(eased * value)

      if (ref.current) {
        ref.current.textContent = `${prefix}${current.toLocaleString()}${suffix}`
      }

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isInView, value, duration, prefix, suffix])

  return <span ref={ref}>0</span>
}
```

### 3.3 Micro-Interactions

**A. Button Hover Effects**
```css
/* globals.css */
.btn-primary {
  @apply relative overflow-hidden;
}

.btn-primary::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.btn-primary:hover::before {
  width: 300px;
  height: 300px;
}
```

**B. Card Tilt Effect**
```typescript
// components/ui/TiltCard.tsx
"use client"

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative"
    >
      {children}
    </motion.div>
  )
}
```

### 3.4 Particle Effects

**A. Floating Droplets Background**
```typescript
// components/animations/FloatingDroplets.tsx
"use client"

import { useEffect, useRef } from 'react'

export function FloatingDroplets() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Particle[] = []

    class Particle {
      x: number
      y: number
      size: number
      speedY: number
      opacity: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 4 + 2
        this.speedY = Math.random() * 0.5 + 0.2
        this.opacity = Math.random() * 0.3 + 0.1
      }

      update() {
        this.y -= this.speedY
        if (this.y < -10) {
          this.y = canvas.height + 10
          this.x = Math.random() * canvas.width
        }
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(31, 122, 131, ${this.opacity})`
        ctx.fill()
      }
    }

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push(new Particle())
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(particle => {
        particle.update()
        particle.draw()
      })
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}
```

### 3.5 Loading States & Skeletons

**Issue:** No loading states for async content.

```typescript
// components/ui/Skeleton.tsx
export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn(
      "animate-pulse bg-brand-neutral-200 rounded",
      className
    )} />
  )
}

// Usage for card loading
export function FeatureCardSkeleton() {
  return (
    <div className="bg-white p-6 rounded-xl">
      <Skeleton className="w-12 h-12 rounded-lg mb-4" />
      <Skeleton className="h-6 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  )
}
```

---

## 4. CONTENT PRESENTATION IMPROVEMENTS

### 4.1 Scientific Credibility

**Issue:** The site doesn't sufficiently establish scientific credibility for a deep-tech company.

**Recommendations:**

**A. Add Research Publications Section**
```typescript
// components/sections/Publications.tsx
export function Publications() {
  const publications = [
    {
      title: "Monodisperse Emulsion Formation via Microfluidic Flow-Focusing",
      authors: "Smith, J., et al.",
      journal: "Lab on a Chip",
      year: 2023,
      doi: "10.1039/...",
      citation_count: 45,
    },
    // More publications
  ]

  return (
    <section className="py-section bg-white">
      <Container>
        <h2 className="text-h2 font-bold mb-12">Published Research</h2>

        <div className="space-y-6">
          {publications.map(pub => (
            <div key={pub.doi} className="bg-brand-neutral-50 p-6 rounded-lg border-l-4 border-brand-primary-500">
              <h3 className="font-semibold text-lg mb-2">{pub.title}</h3>
              <p className="text-sm text-brand-neutral-600 mb-2">
                {pub.authors} • {pub.journal} ({pub.year})
              </p>
              <div className="flex items-center gap-4 text-sm">
                <a href={`https://doi.org/${pub.doi}`} className="text-brand-primary-600 hover:underline">
                  View Publication →
                </a>
                <span className="text-brand-neutral-500">
                  Cited by {pub.citation_count}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
```

**B. Add Technical Specifications Table**
```typescript
// components/sections/TechSpecs.tsx
export function TechSpecs() {
  const specs = [
    { param: 'Droplet Size Range', value: '1-100 μm', industry: '5-200 μm' },
    { param: 'Monodispersity (CV)', value: '<5%', industry: '15-40%' },
    { param: 'Energy Consumption', value: '0.1 kWh/L', industry: '0.5-2 kWh/L' },
    { param: 'Throughput', value: '10-1000 L/h', industry: 'Varies widely' },
  ]

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-brand-primary-500">
            <th className="text-left p-4">Parameter</th>
            <th className="text-left p-4">Peak Emulsions</th>
            <th className="text-left p-4">Industry Standard</th>
            <th className="text-left p-4">Advantage</th>
          </tr>
        </thead>
        <tbody>
          {specs.map(spec => (
            <tr key={spec.param} className="border-b border-brand-neutral-200 hover:bg-brand-neutral-50">
              <td className="p-4 font-medium">{spec.param}</td>
              <td className="p-4 text-brand-primary-600 font-semibold">{spec.value}</td>
              <td className="p-4 text-brand-neutral-600">{spec.industry}</td>
              <td className="p-4">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

### 4.2 Visual Storytelling

**Issue:** Too text-heavy. Need more visual metaphors and diagrams.

**Recommendations:**

**A. Add Infographic-Style Sections**
```typescript
// components/sections/ProcessInfographic.tsx
export function ProcessInfographic() {
  return (
    <section className="py-section-lg bg-gradient-to-br from-brand-primary-50 via-white to-brand-secondary-50">
      <Container>
        <h2 className="text-h2 font-bold text-center mb-16">
          From Lab to Production: Seamless Scaling
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-primary-500 to-brand-secondary-500 hidden lg:block" />

          {/* Steps */}
          <div className="space-y-24">
            {[
              {
                phase: 'Lab R&D',
                volume: '1-10 L',
                icon: <Flask />,
                description: 'Develop formulation, optimize parameters',
                image: '/images/lab-setup.jpg'
              },
              {
                phase: 'Pilot Scale',
                volume: '100-500 L',
                icon: <Beaker />,
                description: 'Validate process, refine for production',
                image: '/images/pilot-setup.jpg'
              },
              {
                phase: 'Production',
                volume: '1000+ L',
                icon: <Factory />,
                description: 'Full-scale manufacturing',
                image: '/images/production-setup.jpg'
              }
            ].map((step, i) => (
              <div key={step.phase} className={cn(
                "grid lg:grid-cols-2 gap-12 items-center",
                i % 2 === 1 && "lg:flex-row-reverse"
              )}>
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-primary-100 text-brand-primary-700 rounded-full font-semibold mb-4">
                    {step.icon}
                    <span>{step.phase}</span>
                  </div>
                  <h3 className="text-h3 font-bold mb-4">{step.volume}</h3>
                  <p className="text-body-lg text-brand-neutral-700">
                    {step.description}
                  </p>
                </div>

                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <Image src={step.image} alt={step.phase} fill className="object-cover" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
```

**B. Before/After Visual Comparisons**
```typescript
// components/ui/BeforeAfterSlider.tsx
"use client"

import { useState } from 'react'

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After"
}: {
  beforeImage: string
  afterImage: string
  beforeLabel?: string
  afterLabel?: string
}) {
  const [sliderPosition, setSliderPosition] = useState(50)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
    const percent = (x / rect.width) * 100
    setSliderPosition(percent)
  }

  return (
    <div
      className="relative aspect-[16/9] rounded-xl overflow-hidden cursor-ew-resize select-none"
      onMouseMove={handleMove}
    >
      {/* After image (full) */}
      <Image src={afterImage} alt={afterLabel} fill className="object-cover" />

      {/* Before image (clipped) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image src={beforeImage} alt={beforeLabel} fill className="object-cover" />
      </div>

      {/* Slider handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-xl"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <ArrowLeftRight className="w-5 h-5 text-brand-primary-600" />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 text-white text-sm rounded">
        {beforeLabel}
      </div>
      <div className="absolute top-4 right-4 px-3 py-1 bg-black/70 text-white text-sm rounded">
        {afterLabel}
      </div>
    </div>
  )
}
```

### 4.3 Iconography System

**Issue:** Limited use of icons. Need consistent icon system throughout.

```typescript
// Create custom icon set or extend lucide-react
// components/icons/CustomIcons.tsx

export const DropletIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    {/* Custom droplet SVG path */}
  </svg>
)

export const MonodisperseIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    {/* Uniform circles representing monodisperse droplets */}
  </svg>
)

// Create icon library object
export const PeakIcons = {
  droplet: DropletIcon,
  monodisperse: MonodisperseIcon,
  // More custom icons
}
```

### 4.4 Data Visualization

**Issue:** No charts or graphs to illustrate performance data.

**Install Chart Library:**
```bash
npm install recharts
```

**Example Usage:**
```typescript
// components/charts/PerformanceChart.tsx
"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function PerformanceChart() {
  const data = [
    { size: 0, traditional: 0, peak: 0 },
    { size: 10, traditional: 15, peak: 92 },
    { size: 20, traditional: 35, peak: 95 },
    { size: 30, traditional: 25, peak: 94 },
    { size: 40, traditional: 18, peak: 93 },
    { size: 50, traditional: 7, peak: 2 },
  ]

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Droplet Size Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="size" label={{ value: 'Droplet Size (μm)', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'Frequency (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="peak"
            stroke="#1f7a83"
            strokeWidth={3}
            name="Peak Emulsions"
          />
          <Line
            type="monotone"
            dataKey="traditional"
            stroke="#adb5bd"
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Traditional"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
```

---

## 5. USER EXPERIENCE ENHANCEMENTS

### 5.1 Navigation Improvements

**Issue:** Simple navigation works but could be more engaging and helpful.

**Recommendations:**

**A. Add Mega Menu for Complex Navigation**
```typescript
// components/layout/MegaMenu.tsx
"use client"

export function MegaMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  const menus = {
    products: {
      sections: [
        {
          title: "By Industry",
          links: [
            { label: "Pharmaceuticals", href: "/markets/pharma", icon: <Pill /> },
            { label: "Cosmetics", href: "/markets/cosmetics", icon: <Sparkles /> },
            // More
          ]
        },
        {
          title: "Technology",
          links: [
            { label: "How It Works", href: "/technology", icon: <Cog /> },
            { label: "Specifications", href: "/technology/specs", icon: <FileText /> },
          ]
        }
      ],
      featured: {
        title: "New: High-Throughput System",
        image: "/images/featured-product.jpg",
        href: "/products/ht-system"
      }
    }
  }

  return (
    <div className="relative">
      {/* Trigger */}
      <button
        onMouseEnter={() => setActiveMenu('products')}
        className="px-4 py-2"
      >
        Products
      </button>

      {/* Mega menu panel */}
      {activeMenu === 'products' && (
        <div
          className="absolute top-full left-0 w-screen bg-white shadow-2xl border-t"
          onMouseLeave={() => setActiveMenu(null)}
        >
          <Container>
            <div className="grid grid-cols-4 gap-8 py-8">
              {menus.products.sections.map(section => (
                <div key={section.title}>
                  <h3 className="font-semibold mb-4">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.links.map(link => (
                      <li key={link.href}>
                        <Link href={link.href} className="flex items-center gap-3 hover:text-brand-primary-600">
                          {link.icon}
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Featured card */}
              <div className="bg-brand-primary-50 p-6 rounded-xl">
                <Image src={menus.products.featured.image} alt="" width={200} height={150} className="rounded-lg mb-4" />
                <h4 className="font-semibold mb-2">{menus.products.featured.title}</h4>
                <Link href={menus.products.featured.href} className="text-brand-primary-600 text-sm">
                  Learn more →
                </Link>
              </div>
            </div>
          </Container>
        </div>
      )}
    </div>
  )
}
```

**B. Add Breadcrumbs**
```typescript
// components/ui/Breadcrumbs.tsx
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="flex items-center gap-2 text-sm mb-8">
      <Link href="/" className="text-brand-neutral-600 hover:text-brand-primary-600">
        Home
      </Link>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-brand-neutral-400" />
          {item.href ? (
            <Link href={item.href} className="text-brand-neutral-600 hover:text-brand-primary-600">
              {item.label}
            </Link>
          ) : (
            <span className="text-brand-neutral-900 font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  )
}
```

### 5.2 Search Functionality

**MISSING FEATURE:** No site search.

**Implementation:**
```typescript
// components/Search/SearchModal.tsx
"use client"

import { useState, useEffect } from 'react'
import { Search, X } from 'lucide-react'

export function SearchModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])

  // Keyboard shortcut: Cmd/Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Search logic (implement with Algolia, Meilisearch, or custom)
  useEffect(() => {
    if (query.length > 2) {
      // Fetch search results
      // setResults(...)
    }
  }, [query])

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-brand-neutral-100 rounded-lg hover:bg-brand-neutral-200"
      >
        <Search className="w-4 h-4" />
        <span className="text-sm text-brand-neutral-600">Search...</span>
        <kbd className="px-2 py-1 bg-white rounded text-xs">⌘K</kbd>
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[20vh]">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl">
        {/* Search input */}
        <div className="flex items-center gap-3 px-6 py-4 border-b">
          <Search className="w-5 h-5 text-brand-neutral-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation, case studies, applications..."
            className="flex-1 outline-none text-lg"
            autoFocus
          />
          <button onClick={() => setIsOpen(false)}>
            <X className="w-5 h-5 text-brand-neutral-400" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {results.length === 0 && query.length > 0 && (
            <div className="p-6 text-center text-brand-neutral-600">
              No results found for "{query}"
            </div>
          )}

          {results.map((result: any) => (
            <Link
              key={result.id}
              href={result.url}
              className="block px-6 py-4 hover:bg-brand-neutral-50 border-b last:border-0"
              onClick={() => setIsOpen(false)}
            >
              <div className="font-semibold mb-1">{result.title}</div>
              <div className="text-sm text-brand-neutral-600 line-clamp-2">
                {result.excerpt}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
```

### 5.3 Sticky CTA Bar

**Issue:** CTAs disappear as user scrolls. Need persistent conversion opportunities.

```typescript
// components/ui/StickyCTABar.tsx
"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'

export function StickyCTABar() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 50% of viewport height
      setIsVisible(window.scrollY > window.innerHeight * 0.5)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (isDismissed || !isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-brand-primary-500 text-white shadow-xl transform transition-transform duration-300">
      <Container>
        <div className="flex items-center justify-between py-4">
          <div className="flex-1">
            <p className="font-semibold">Ready to transform your emulsion process?</p>
            <p className="text-sm opacity-90">Schedule a consultation with our technical team</p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/consultation"
              className="px-6 py-3 bg-white text-brand-primary-600 font-semibold rounded-lg hover:scale-105 transition-transform"
            >
              Get Started
            </Link>
            <button
              onClick={() => setIsDismissed(true)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}
```

### 5.4 Progress Indicator

**Feature:** Show reading progress on long pages (like case studies or technical docs).

```typescript
// components/ui/ReadingProgress.tsx
"use client"

import { useEffect, useState } from 'react'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      const progress = (scrolled / documentHeight) * 100
      setProgress(Math.min(progress, 100))
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-20 left-0 right-0 z-40 h-1 bg-brand-neutral-200">
      <div
        className="h-full bg-gradient-to-r from-brand-primary-500 to-brand-secondary-500 transition-all duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
```

### 5.5 Toast Notifications

**Missing:** Feedback for user actions (form submissions, downloads, etc).

```typescript
// components/ui/Toast.tsx
"use client"

import { createContext, useContext, useState } from 'react'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: string
  type: ToastType
  message: string
}

const ToastContext = createContext<{
  addToast: (type: ToastType, message: string) => void
}>({
  addToast: () => {}
})

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (type: ToastType, message: string) => {
    const id = Math.random().toString(36)
    setToasts(prev => [...prev, { id, type, message }])

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 5000)
  }

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl min-w-[300px] animate-slide-in",
              toast.type === 'success' && "bg-green-500 text-white",
              toast.type === 'error' && "bg-red-500 text-white",
              toast.type === 'info' && "bg-blue-500 text-white"
            )}
          >
            {toast.type === 'success' && <CheckCircle className="w-5 h-5" />}
            {toast.type === 'error' && <XCircle className="w-5 h-5" />}
            {toast.type === 'info' && <Info className="w-5 h-5" />}

            <span className="flex-1">{toast.message}</span>

            <button onClick={() => removeToast(toast.id)}>
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
```

### 5.6 Comparison Tool

**Feature:** Allow users to compare different product configurations or solutions.

```typescript
// app/compare/page.tsx
"use client"

export default function ComparePage() {
  const [selectedProducts, setSelectedProducts] = useState([])

  const products = [
    {
      id: 'lab',
      name: 'Lab System',
      throughput: '1-10 L/h',
      dropletSize: '1-50 μm',
      price: '$$',
      // More specs
    },
    // More products
  ]

  return (
    <div className="min-h-screen pt-20">
      <Container>
        <h1 className="text-h1 font-bold mb-12">Compare Systems</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {selectedProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-h4 font-bold mb-4">{product.name}</h3>

              <dl className="space-y-3">
                <div>
                  <dt className="text-sm text-brand-neutral-600">Throughput</dt>
                  <dd className="font-semibold">{product.throughput}</dd>
                </div>
                {/* More specs */}
              </dl>

              <button className="mt-6 w-full btn-primary">
                Request Quote
              </button>
            </div>
          ))}

          {selectedProducts.length < 3 && (
            <div className="border-2 border-dashed border-brand-neutral-300 rounded-xl p-6 flex items-center justify-center">
              <button className="text-brand-primary-600 font-semibold">
                + Add Product to Compare
              </button>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}
```

---

## 6. MISSING FUNCTIONALITY FOR USER ENGAGEMENT

### 6.1 Chatbot / Live Chat

**CRITICAL MISSING:** No real-time communication option for prospects with questions.

**Options:**
1. **Integrate Intercom/Drift/Tawk.to** (easiest)
2. **Custom chat widget**

```typescript
// components/ChatWidget.tsx
"use client"

import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! How can I help you learn about Peak Emulsions?' }
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    setMessages(prev => [...prev, { role: 'user', text: input }])
    setInput('')

    // Simulate bot response (replace with actual logic)
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'bot',
        text: 'Thanks for your message. A team member will respond shortly.'
      }])
    }, 1000)
  }

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-brand-primary-500 text-white rounded-full shadow-xl hover:scale-110 transition-transform z-50"
        >
          <MessageCircle className="w-6 h-6 mx-auto" />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-xl shadow-2xl flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-brand-primary-500 text-white rounded-t-xl">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-brand-primary-600 font-bold text-sm">PE</span>
              </div>
              <div>
                <div className="font-semibold">Peak Emulsions</div>
                <div className="text-xs opacity-90">Typically replies in minutes</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={cn(
                "flex",
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              )}>
                <div className={cn(
                  "max-w-[80%] px-4 py-2 rounded-xl",
                  msg.role === 'user'
                    ? 'bg-brand-primary-500 text-white'
                    : 'bg-brand-neutral-100 text-brand-neutral-900'
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
              />
              <button
                onClick={handleSend}
                className="px-4 py-2 bg-brand-primary-500 text-white rounded-lg hover:bg-brand-primary-600"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
```

### 6.2 Product Configurator

**Feature:** Interactive tool to help users select the right system configuration.

```typescript
// app/configurator/page.tsx
"use client"

export default function ConfiguratorPage() {
  const [config, setConfig] = useState({
    industry: '',
    volume: 0,
    dropletSize: 0,
    features: []
  })

  return (
    <div className="min-h-screen pt-20">
      <Container>
        <h1 className="text-h1 font-bold mb-12">System Configurator</h1>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Configuration steps */}
          <div className="space-y-8">
            {/* Step 1: Industry */}
            <div>
              <h3 className="text-h4 font-semibold mb-4">1. Select Your Industry</h3>
              <div className="grid grid-cols-2 gap-4">
                {['Pharmaceuticals', 'Cosmetics', 'Food', 'Chemicals'].map(industry => (
                  <button
                    key={industry}
                    onClick={() => setConfig({ ...config, industry })}
                    className={cn(
                      "p-4 rounded-xl border-2 transition-all",
                      config.industry === industry
                        ? "border-brand-primary-500 bg-brand-primary-50"
                        : "border-brand-neutral-300 hover:border-brand-primary-300"
                    )}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Volume */}
            <div>
              <h3 className="text-h4 font-semibold mb-4">2. Production Volume</h3>
              <Slider
                value={[config.volume]}
                onValueChange={(v) => setConfig({ ...config, volume: v[0] })}
                min={1}
                max={1000}
                step={1}
              />
              <p className="mt-2 text-sm text-brand-neutral-600">
                {config.volume} L/hour
              </p>
            </div>

            {/* More configuration steps */}
          </div>

          {/* Right: Live preview and quote */}
          <div className="sticky top-24">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-h3 font-bold mb-6">Your Configuration</h3>

              {/* Visual representation of selected system */}
              <div className="aspect-square bg-brand-neutral-50 rounded-xl mb-6 flex items-center justify-center">
                <ProductVisualization config={config} />
              </div>

              {/* Summary */}
              <dl className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <dt className="text-brand-neutral-600">Industry</dt>
                  <dd className="font-semibold">{config.industry || '-'}</dd>
                </div>
                {/* More details */}
              </dl>

              {/* Estimated price */}
              <div className="p-4 bg-brand-primary-50 rounded-xl mb-6">
                <div className="text-sm text-brand-neutral-600 mb-1">Estimated Investment</div>
                <div className="text-3xl font-bold text-brand-primary-600">
                  {calculatePrice(config)}
                </div>
              </div>

              <button className="w-full btn-primary">
                Request Detailed Quote
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
```

### 6.3 Blog / Knowledge Base

**MISSING:** No content marketing or educational resources.

**Create:**
- `app/blog/page.tsx` - Blog listing
- `app/blog/[slug]/page.tsx` - Individual posts
- `app/knowledge-base/page.tsx` - Searchable KB

**Blog Post Template:**
```typescript
// app/blog/[slug]/page.tsx
export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)

  return (
    <article className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-12 bg-brand-neutral-50">
        <Container size="narrow">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-brand-primary-100 text-brand-primary-700 rounded-full text-sm font-semibold">
              {post.category}
            </span>
          </div>

          <h1 className="text-display font-bold mb-6">{post.title}</h1>

          <div className="flex items-center gap-4 text-brand-neutral-600">
            <div className="flex items-center gap-2">
              <Image src={post.author.avatar} alt={post.author.name} width={40} height={40} className="rounded-full" />
              <span className="font-medium">{post.author.name}</span>
            </div>
            <span>•</span>
            <time>{post.date}</time>
            <span>•</span>
            <span>{post.readTime} min read</span>
          </div>
        </Container>
      </section>

      {/* Featured image */}
      {post.image && (
        <div className="relative aspect-[21/9] bg-brand-neutral-100">
          <Image src={post.image} alt={post.title} fill className="object-cover" />
        </div>
      )}

      {/* Content */}
      <Container size="narrow" className="py-12">
        <div className="prose prose-lg max-w-none">
          {/* Render markdown/MDX content */}
          <MDXContent content={post.content} />
        </div>

        {/* Social share */}
        <div className="mt-12 pt-8 border-t">
          <h3 className="font-semibold mb-4">Share this article</h3>
          <div className="flex gap-4">
            <button className="btn-secondary">LinkedIn</button>
            <button className="btn-secondary">Twitter</button>
            <button className="btn-secondary">Email</button>
          </div>
        </div>

        {/* Related posts */}
        <div className="mt-16">
          <h3 className="text-h3 font-bold mb-8">Related Articles</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {post.relatedPosts.map(related => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        </div>
      </Container>
    </article>
  )
}
```

### 6.4 Webinar Registration

**Feature:** Capture leads through educational webinars.

```typescript
// app/webinars/page.tsx
export default function WebinarsPage() {
  const webinars = [
    {
      id: 'intro-microfluidics',
      title: 'Introduction to Microfluidic Emulsification',
      date: '2026-02-15',
      time: '2:00 PM EST',
      duration: '45 min',
      presenter: {
        name: 'Dr. Nastasia Okulova',
        role: 'CEO, Peak Emulsions',
        avatar: '/images/team/nastasia.jpg'
      },
      description: 'Learn the fundamentals of microfluidic technology and how it applies to emulsion manufacturing.',
      spots: 48,
      isUpcoming: true
    },
    // More webinars
  ]

  return (
    <div className="min-h-screen pt-20">
      <Container>
        <h1 className="text-h1 font-bold mb-12">Upcoming Webinars</h1>

        <div className="space-y-6">
          {webinars.map(webinar => (
            <div key={webinar.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="grid md:grid-cols-3 gap-6 p-8">
                <div className="md:col-span-2">
                  <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                    {webinar.isUpcoming ? 'Upcoming' : 'On-Demand'}
                  </div>

                  <h3 className="text-h3 font-bold mb-4">{webinar.title}</h3>
                  <p className="text-brand-neutral-700 mb-6">{webinar.description}</p>

                  <div className="flex items-center gap-6 text-sm text-brand-neutral-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{webinar.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{webinar.time} ({webinar.duration})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{webinar.spots} spots left</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src={webinar.presenter.avatar}
                      alt={webinar.presenter.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                    <div>
                      <div className="font-semibold">{webinar.presenter.name}</div>
                      <div className="text-sm text-brand-neutral-600">{webinar.presenter.role}</div>
                    </div>
                  </div>

                  <button className="w-full btn-primary">
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}
```

### 6.5 Customer Portal / Login

**FUTURE FEATURE:** For existing customers to access documentation, support, system data.

```typescript
// app/portal/page.tsx
export default function PortalPage() {
  return (
    <div className="min-h-screen pt-20 bg-brand-neutral-50">
      <Container>
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <nav className="bg-white rounded-xl p-6 space-y-2">
              <NavLink href="/portal" icon={<LayoutDashboard />}>Dashboard</NavLink>
              <NavLink href="/portal/systems" icon={<Server />}>My Systems</NavLink>
              <NavLink href="/portal/docs" icon={<FileText />}>Documentation</NavLink>
              <NavLink href="/portal/support" icon={<HelpCircle />}>Support</NavLink>
              <NavLink href="/portal/orders" icon={<Package />}>Orders</NavLink>
            </nav>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-3">
            <h1 className="text-h2 font-bold mb-8">Dashboard</h1>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <StatCard
                label="Active Systems"
                value="3"
                icon={<Activity />}
              />
              <StatCard
                label="Liters Processed"
                value="145,892"
                trend="+12%"
                icon={<Droplets />}
              />
              <StatCard
                label="Energy Saved"
                value="2,147 kWh"
                icon={<Zap />}
              />
            </div>

            {/* Recent activity, system status, etc. */}
          </div>
        </div>
      </Container>
    </div>
  )
}
```

---

## 7. OVERALL RECOMMENDATIONS

### 7.1 Priority Roadmap

**Phase 1: Quick Wins (1-2 weeks)**
1. Add scroll animations with Framer Motion
2. Enhance card styling with gradients and shadows
3. Implement sticky CTA bar
4. Add toast notifications
5. Create newsletter signup section
6. Add reading progress bar
7. Improve typography scale
8. Add more micro-interactions

**Phase 2: Content & Pages (2-4 weeks)**
9. Create Technology page with process diagrams
10. Create Markets page with ROI calculator
11. Build case studies structure and 2-3 case studies
12. Add video showcase section
13. Create resource library
14. Implement blog structure
15. Add testimonials section

**Phase 3: Interactive Features (4-6 weeks)**
16. Build droplet visualizer
17. Create product configurator
18. Implement comparison tool
19. Add search functionality
20. Build webinar registration system
21. Create interactive data charts

**Phase 4: Advanced Engagement (6-8 weeks)**
22. Integrate live chat
23. Build customer portal (if applicable)
24. Add personalization based on industry
25. Implement A/B testing framework
26. Create exit-intent popups with lead magnets

### 7.2 Design System Documentation

**Create:** `DESIGN_SYSTEM.md` documenting:
- Color usage guidelines
- Typography scale and when to use each
- Component variants
- Animation principles
- Spacing system
- Iconography
- Accessibility standards

### 7.3 Performance Optimization

**Current Analysis Needed:**
- Lighthouse scores
- Core Web Vitals
- Image optimization
- Code splitting

**Recommendations:**
```typescript
// next.config.js enhancements
module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440],
  },
  // Enable compression
  compress: true,
  // Enable SWC minification
  swcMinify: true,
}
```

### 7.4 Analytics & Tracking

**MISSING:** No analytics implementation visible.

**Implement:**
1. **Google Analytics 4** or **Plausible** (privacy-focused)
2. **Hotjar** or **Microsoft Clarity** for heatmaps
3. **Form analytics** to track drop-off
4. **Conversion tracking** for CTAs

```typescript
// app/layout.tsx - Add analytics
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### 7.5 SEO Enhancements

**Current:** Basic meta tags present.

**Enhancements:**
1. Add structured data (JSON-LD) for Organization, Product, FAQ
2. Generate XML sitemap
3. Implement robots.txt
4. Add canonical URLs
5. Create meta descriptions for all pages
6. Add Open Graph images

```typescript
// app/layout.tsx or individual pages
export const metadata: Metadata = {
  // ... existing
  metadataBase: new URL('https://peakemulsions.com'),
  openGraph: {
    images: ['/og-image.jpg'],
  },
  // Add structured data
  other: {
    'schema:organization': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Peak Emulsions',
      url: 'https://peakemulsions.com',
      logo: 'https://peakemulsions.com/images/logo.png',
      sameAs: [
        'https://www.linkedin.com/company/peak-emulsions',
        // Other social profiles
      ]
    })
  }
}
```

### 7.6 Accessibility Audit

**Current:** Good foundation with skip links and ARIA labels.

**Enhancements:**
1. Run axe DevTools audit
2. Test with screen readers
3. Ensure all interactive elements have visible focus states
4. Add ARIA live regions for dynamic content
5. Ensure color contrast ratios meet WCAG AAA
6. Add skip navigation for major sections
7. Keyboard navigation for all interactive components

### 7.7 Mobile Optimization

**Review Areas:**
1. Touch targets (minimum 44x44px)
2. Mobile navigation improvements
3. Reduce content on mobile where appropriate
4. Optimize images for mobile bandwidth
5. Test on actual devices, not just browser devtools

### 7.8 Content Strategy

**Recommendations:**
1. **Customer Success Stories:** Interview clients, create compelling narratives
2. **Technical Blog Series:** "Deep Dives into Microfluidics"
3. **Industry Reports:** Annual state of emulsions technology
4. **Video Library:** Process videos, customer testimonials, educational content
5. **Downloadable Guides:** Lead magnets for email capture
6. **FAQ Database:** Address common questions proactively
7. **Email Newsletter:** Monthly updates, case studies, industry news

### 7.9 Conversion Optimization

**A/B Test Ideas:**
1. Hero CTA text: "Schedule Consultation" vs "Get Started" vs "See How It Works"
2. Primary color scheme variations
3. Long-form vs short-form case studies
4. Video autoplay vs click-to-play
5. Pricing transparency vs "Request Quote"
6. Trust signals placement (logos, certifications, testimonials)

**Implement:**
- Exit-intent popups (shown once per visitor)
- Progressive profiling in forms (don't ask everything at once)
- Multi-step forms vs single-page forms
- Social proof widgets (live visitor counts, recent signups)

### 7.10 Technical Debt & Code Quality

**Recommendations:**
1. Add Storybook for component documentation
2. Implement end-to-end testing (Playwright or Cypress)
3. Set up automated accessibility testing
4. Add TypeScript strict mode
5. Implement error boundaries
6. Add monitoring (Sentry for error tracking)
7. Set up automated performance monitoring

---

## IMPLEMENTATION FILES

### Key Files Referenced in This Review

**Existing Files:**
- `C:\LOCAL\Projects\PE\website\website\app\page.tsx`
- `C:\LOCAL\Projects\PE\website\website\app\layout.tsx`
- `C:\LOCAL\Projects\PE\website\website\components\sections\HeroSection.tsx`
- `C:\LOCAL\Projects\PE\website\website\components\sections\ApplicationsInteractiveRows.tsx`
- `C:\LOCAL\Projects\PE\website\website\components\sections\ProblemSolutionSection.tsx`
- `C:\LOCAL\Projects\PE\website\website\components\sections\FeatureList.tsx`
- `C:\LOCAL\Projects\PE\website\website\components\layout\Header.tsx`
- `C:\LOCAL\Projects\PE\website\website\components\layout\Footer.tsx`
- `C:\LOCAL\Projects\PE\website\website\tailwind.config.ts`
- `C:\LOCAL\Projects\PE\website\website\app\globals.css`

**New Files to Create:**
- `components/animations/RevealOnScroll.tsx`
- `components/animations/AnimatedNumber.tsx`
- `components/animations/FloatingDroplets.tsx`
- `components/sections/DropletVisualizer.tsx`
- `components/sections/ProcessDiagram.tsx`
- `components/sections/VideoShowcase.tsx`
- `components/sections/ROICalculator.tsx`
- `components/sections/Publications.tsx`
- `components/sections/TechSpecs.tsx`
- `components/sections/NewsletterSignup.tsx`
- `components/ui/TiltCard.tsx`
- `components/ui/BeforeAfterSlider.tsx`
- `components/ui/Breadcrumbs.tsx`
- `components/ui/StickyCTABar.tsx`
- `components/ui/ReadingProgress.tsx`
- `components/ui/Toast.tsx`
- `components/Search/SearchModal.tsx`
- `components/ChatWidget.tsx`
- `components/ExitIntentModal.tsx`
- `components/charts/PerformanceChart.tsx`
- `app/technology/page.tsx`
- `app/markets/page.tsx`
- `app/case-studies/page.tsx`
- `app/case-studies/[slug]/page.tsx`
- `app/resources/page.tsx`
- `app/blog/page.tsx`
- `app/blog/[slug]/page.tsx`
- `app/webinars/page.tsx`
- `app/configurator/page.tsx`
- `app/compare/page.tsx`
- `app/portal/page.tsx` (future)

---

## CONCLUSION

This Peak Emulsions website has a solid foundation but needs significant enhancement to compete effectively in the B2B deep-tech space. The recommendations span:

- **47 specific features and improvements**
- **20+ new components to build**
- **8 critical missing pages**
- **Hundreds of design refinements**

**Top 10 Priorities:**
1. Create Technology and Markets pages (navigation links are broken)
2. Add droplet size visualizer (core differentiator)
3. Implement scroll animations site-wide (modern feel)
4. Build case study structure with 2-3 stories (social proof)
5. Add video content showcase (visual engagement)
6. Create ROI calculator (conversion tool)
7. Integrate live chat (lead capture)
8. Enhance card and component styling (visual appeal)
9. Add newsletter and lead magnets (email list building)
10. Implement resource library (thought leadership)

The site should move from "informational and functional" to "engaging and compelling" while maintaining the scientific credibility essential for a deep-tech B2B company. Focus on visual storytelling, interactive demonstrations, and clear conversion paths tailored to different industries and buyer personas.

Would you like me to start implementing any of these specific recommendations? I can create components, pages, or enhanced styling immediately.