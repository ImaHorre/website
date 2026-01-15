# Design Testing Setup

## 🎯 Overview

We've created a **design variant system** that allows you to test new design proposals alongside the current website without rewriting code or maintaining separate copies.

## 🚀 How It Works

### 1. **Design Toggle**
- A floating toggle appears in the bottom-left corner of every page
- Switch between "Current" and "V2 Design" versions instantly
- Compare designs side-by-side by toggling back and forth

### 2. **Component Variants**
- Current components remain unchanged
- New V2 components are created alongside them
- The `DesignVariant` wrapper automatically shows the right version

### 3. **Git Branch Strategy**
- **`main` branch**: Original website (preserved)
- **`design-v2` branch**: Current branch with testing infrastructure
- Easy to merge changes back or create new variants

## 🎨 What's Been Enhanced

### ✅ Currently Implemented

1. **Hero Section V2** - Enhanced with:
   - Scroll-triggered animations
   - Gradient text effects
   - Floating metric cards
   - Improved typography scale
   - Enhanced CTAs with hover effects
   - Animated scroll indicator

2. **Feature List V2** - Enhanced with:
   - Staggered reveal animations
   - Enhanced card styling with gradients
   - Hover effects and micro-interactions
   - Improved visual hierarchy
   - Call-to-action section

3. **Animation System** - Added:
   - `RevealOnScroll` component
   - Framer Motion integration
   - Smooth scroll-triggered animations

### 🔮 Ready to Implement Next

From the [design review document](./WEBSITE_DESIGN_REVIEW.md):

**Phase 1 Quick Wins:**
- Enhanced card styling across all components
- Sticky CTA bar
- Toast notifications
- Newsletter signup section
- Reading progress bar
- More micro-interactions

**Phase 2 Content & Pages:**
- Technology page (currently missing)
- Markets page (currently missing)
- Case studies structure
- Video showcase section
- Resource library

## 🛠 How to Use

### View the Site
1. **Start the dev server**: `npm run dev`
2. **Open**: http://localhost:3002 (or the port shown)
3. **Toggle designs**: Click the design toggle in bottom-left corner

### Add New Design Variants

1. **Create V2 component**:
   ```typescript
   // components/sections/YourComponentV2.tsx
   export function YourComponentV2() {
     // Enhanced version with animations, etc.
   }
   ```

2. **Add to page with DesignVariant**:
   ```typescript
   import { DesignVariant } from '@/lib/design-context'

   <DesignVariant
     current={<YourComponent />}
     v2={<YourComponentV2 />}
   />
   ```

3. **Test immediately**: Toggle between versions

### Development Workflow

```bash
# Current setup
git branch                    # Should show: design-v2
npm run dev                  # Start testing server

# Create new variants
# 1. Create new component files (ComponentV2.tsx)
# 2. Import and use DesignVariant wrapper
# 3. Test with toggle

# When ready to deploy
git checkout main           # Switch to main branch
git merge design-v2         # Merge improvements
# Deploy main branch
```

## 🎯 Testing Strategy

### A/B Comparison Checklist

When testing each design variant:

1. **Visual Impact**
   - [ ] Does V2 feel more modern and engaging?
   - [ ] Are animations smooth and purposeful?
   - [ ] Does the enhanced typography improve readability?

2. **User Experience**
   - [ ] Do hover effects provide clear feedback?
   - [ ] Are CTAs more compelling in V2?
   - [ ] Does the enhanced visual hierarchy guide the eye better?

3. **Performance**
   - [ ] Do animations run smoothly on all devices?
   - [ ] Is the page load time acceptable?
   - [ ] Are there any visual glitches when toggling?

4. **Brand Alignment**
   - [ ] Do the enhancements fit Peak Emulsions' scientific credibility?
   - [ ] Is the color palette working effectively?
   - [ ] Does the enhanced design convey innovation and precision?

## 📁 File Structure

```
components/
├── animations/
│   └── RevealOnScroll.tsx         # Scroll-triggered animations
├── sections/
│   ├── HeroSection.tsx            # Original hero
│   ├── HeroSectionV2.tsx          # Enhanced hero
│   ├── FeatureList.tsx            # Original features
│   └── FeatureListV2.tsx          # Enhanced features
└── ui/
    └── DesignToggle.tsx           # Toggle component

lib/
└── design-context.tsx             # Design variant system

app/
└── page.tsx                       # Updated with DesignVariant wrappers
```

## 🚀 Next Steps

1. **Test Current Implementation**
   - View both versions of Hero and Features
   - Test on mobile devices
   - Check animation performance

2. **Implement Priority Items** (from design review):
   - Technology page (nav link currently broken)
   - Markets page (nav link currently broken)
   - Enhanced card styling site-wide
   - Sticky CTA bar

3. **Gather Feedback**
   - Share with team/stakeholders
   - Test with potential users
   - Document preferences

4. **Production Deployment**
   - Choose final versions for each component
   - Remove testing infrastructure
   - Deploy to production

## 💡 Tips

- **Use the toggle frequently** while developing to see immediate differences
- **Test on different screen sizes** - animations may behave differently
- **Check performance** - use browser dev tools to monitor frame rates
- **Document decisions** - keep notes on what works and what doesn't

---

**Happy testing! 🎨 The design review document has 47 more recommendations ready to implement.**