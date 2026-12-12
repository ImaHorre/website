# Peak Emulsions Website

> **v2 draft in progress:** see [docs/v2-plan.md](docs/v2-plan.md) for the review, the plan and what changed. The site now uses `app/tokens.css` + `app/globals.css` (no Tailwind) and all copy lives in `content/site.ts`.

Modern, component-based marketing website built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📁 Project Structure

```
peak-emulsions-website/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with Header/Footer
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles & Tailwind
├── components/
│   └── layout/            # Layout components
│       ├── Container.tsx  # Responsive container
│       ├── Section.tsx    # Section spacing wrapper
│       ├── Header.tsx     # Fixed header with navigation
│       └── Footer.tsx     # Site footer
├── lib/
│   └── utils.ts           # Utility functions
├── types/
│   ├── components.ts      # Component prop types
│   └── content.ts         # Content data types
├── tailwind.config.ts     # Tailwind configuration
└── next.config.js         # Next.js configuration
```

## 🎨 Design System

### Brand Colors

**Primary (Teal):**
- Main: `#1f7a83` - Headers, CTAs, links
- Used throughout for brand consistency

**Secondary (Green):**
- Accent color: `#00a087`
- Used for secondary actions and highlights

**Neutral:**
- Text, backgrounds, and UI elements

### Typography

- **Display:** 72px - Hero headlines
- **H1:** 56px - Page titles
- **H2:** 40px - Section headers
- **H3:** 32px - Subsections
- **H4:** 24px - Card titles
- **Body:** 16px - Main content
- **Body Large:** 18px - Intro paragraphs

### Spacing

- **Section spacing:**
  - Mobile: 64px (4rem)
  - Desktop: 128px (8rem)

- **Container max-width:** 1440px

## 🧩 Components

### Layout Components

**Container**
```tsx
<Container size="narrow" | "medium" | "wide" | "full">
  {children}
</Container>
```

**Section**
```tsx
<Section
  spacing="sm" | "base" | "lg"
  backgroundColor="white" | "muted" | "primary"
  id="section-id"
>
  {children}
</Section>
```

**Header**
- Fixed position with scroll effects
- Responsive mobile menu
- Active page indicators
- Primary & secondary CTAs

**Footer**
- 4-column layout (responsive)
- Social links
- Contact information
- Optional EU co-funding badge

## ✨ Features

- ✅ Next.js 14+ App Router
- ✅ TypeScript
- ✅ Tailwind CSS with custom design tokens
- ✅ Responsive design (mobile-first)
- ✅ Accessibility (WCAG AA)
  - Skip to content link
  - Focus visible styles
  - Semantic HTML
  - ARIA labels
- ✅ Performance optimized
- ✅ SEO ready (meta tags, OpenGraph)
- ✅ Smooth animations with reduced-motion support

## 🎯 Navigation

### Main Menu
- Home (/)
- Markets (/markets) - Coming soon
- Technology (/technology) - Coming soon
- About (/about) - Coming soon

### CTAs
- **Primary:** "Schedule a technical consultation" → /consultation
- **Secondary:** "Contact us" → mailto:co@peakemulsions.com

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
- Max content width: 1440px

## ♿ Accessibility

- Semantic HTML structure
- Skip to content link (tab to reveal)
- Focus visible styles on all interactive elements
- ARIA labels where needed
- Color contrast WCAG AA compliant
- Reduced motion support (`prefers-reduced-motion`)

## 🚧 Development Status

### Phase 1: Complete ✅
- [x] Next.js project setup
- [x] Tailwind configuration with brand colors
- [x] Base layout (Header, Footer, Container, Section)
- [x] Accessibility foundations

### Phase 2: In Progress
- [ ] Content extraction from peakemulsions.com
- [ ] Analyze inspiration sites
- [ ] Create content type definitions
- [ ] Populate content files

### Phase 3: Planned
- [ ] Section components (Hero, Applications, etc.)
- [ ] Animations (Droplet, FadeInView)
- [ ] Interactive expandable rows

### Phase 4: Planned
- [ ] All 6 MVP pages
- [ ] Forms with validation
- [ ] SEO optimization

## 📝 Content Editing

Content will be stored in TypeScript files in the `/content` directory for easy editing:

```
/content/
  ├── home.ts        # Home page content
  ├── markets.ts     # Markets page content
  ├── technology.ts  # Technology page content
  ├── about.ts       # About page content
  ├── navigation.ts  # Navigation links
  └── footer.ts      # Footer content
```

## 🔧 Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm start          # Run production server
npm run lint       # Run ESLint
```

## 📄 License

Private - Peak Emulsions

---

**Current Version:** 0.1.0
**Last Updated:** January 2026
