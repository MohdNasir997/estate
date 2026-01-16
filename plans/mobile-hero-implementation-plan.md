# Mobile Hero Section Implementation Plan

## Overview
Create a mobile-friendly hero section that displays on screens below 768px (md breakpoint), while keeping the original hero section for larger screens. The mobile version will be text-focused with a catchy headline, short description, prominent CTA, and smaller background image.

## Requirements Summary
- **Breakpoint**: Below 768px (md)
- **Design**: Text-focused hero with minimal visual elements
- **Content**: Mobile-specific headline, description, and CTA text
- **Background**: Smaller, optimized background image
- **Original Hero**: Preserve for screens 768px and above

## Technical Approach

### Component Structure
```
src/components/estate/hero/
├── HeroSection.tsx (modified - conditional rendering)
└── MobileHeroSection.tsx (new)
```

### Data Structure
Create mobile-specific hero data in a new file:
```
src/data/
└── hero.ts (new)
```

## Implementation Details

### 1. Mobile Hero Data Structure
```typescript
// src/data/hero.ts
export interface HeroContent {
  mobile: {
    headline: string;
    description: string;
    ctaText: string;
  };
  desktop: {
    headline: string;
    description: string;
    ctaText: string;
  };
}
```

### 2. MobileHeroSection Component Design

**Key Features:**
- Full-screen height (min-h-screen)
- Smaller background image optimized for mobile
- Gradient overlay for text readability
- Centered text layout with larger typography
- Prominent CTA button
- Smooth entry animations using Framer Motion
- Touch-friendly button sizing

**Layout Structure:**
```
MobileHeroSection
├── Background Image (smaller, optimized)
├── Gradient Overlay
└── Content Container
    ├── Headline (larger, bolder)
    ├── Description (shorter, concise)
    └── CTA Button (full width on mobile)
```

**Responsive Classes:**
- Text: `text-3xl sm:text-4xl` for headline
- Description: `text-base sm:text-lg`
- Padding: `px-4 sm:px-6`
- Button: `w-full sm:w-auto`

### 3. Modified HeroSection Component

**Conditional Rendering Logic:**
```typescript
// Use Tailwind's responsive utilities
<div className="hidden md:block">
  {/* Desktop Hero */}
</div>
<div className="block md:hidden">
  {/* Mobile Hero */}
</div>
```

## Visual Design Specifications

### Mobile Hero Section
- **Height**: `min-h-screen` or `min-h-[80vh]`
- **Background**: `/assets/hero_sm.png` (already exists)
- **Gradient**: `bg-gradient-to-b from-black/60 via-black/50 to-black/70`
- **Text Alignment**: `text-center`
- **Headline**: 
  - Size: `text-3xl sm:text-4xl`
  - Weight: `font-bold`
  - Color: `text-white`
  - Line height: `leading-tight`
- **Description**:
  - Size: `text-base sm:text-lg`
  - Color: `text-gray-200`
  - Max width: `max-w-md mx-auto`
- **CTA Button**:
  - Variant: `secondary` (white background)
  - Size: `lg`
  - Width: `w-full sm:w-auto` (full width on mobile)
  - Margin: `mt-8`

### Desktop Hero Section (Preserved)
- Keep all existing functionality
- No changes to content or layout
- Displays on `md` breakpoint and above

## Animation Strategy

### Mobile Hero Animations
- **Headline**: Fade in + slide up (delay: 0.2s)
- **Description**: Fade in (delay: 0.4s)
- **CTA Button**: Fade in + slide up (delay: 0.6s)
- **Duration**: 0.6-0.8s for smooth feel

### Animation Code Pattern
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.2 }}
>
  {/* Content */}
</motion.div>
```

## Implementation Steps

### Step 1: Create Mobile Hero Data
- Create `src/data/hero.ts` with mobile and desktop content
- Export typed interfaces and content objects

### Step 2: Create MobileHeroSection Component
- Build the mobile-specific hero component
- Implement text-focused layout
- Add Framer Motion animations
- Ensure touch-friendly sizing

### Step 3: Modify HeroSection Component
- Add conditional rendering for mobile/desktop
- Import and use MobileHeroSection
- Preserve original desktop hero
- Test breakpoint behavior

### Step 4: Testing & Verification
- Test on mobile devices (< 768px)
- Test on tablet devices (768px - 1024px)
- Test on desktop devices (> 1024px)
- Verify smooth transitions between breakpoints
- Ensure animations work on mobile

## File Changes Summary

### New Files
1. `src/data/hero.ts` - Mobile and desktop hero content
2. `src/components/estate/hero/MobileHeroSection.tsx` - Mobile hero component

### Modified Files
1. `src/components/estate/hero/HeroSection.tsx` - Add conditional rendering

## Dependencies
No new dependencies required. Using existing:
- `motion/react` (already installed)
- `next/image` (Next.js built-in)
- Tailwind CSS (already configured)

## Accessibility Considerations
- Maintain proper contrast ratios
- Ensure touch targets are at least 44x44px
- Use semantic HTML elements
- Provide alt text for background images
- Test with screen readers

## Performance Considerations
- Use `priority` prop for above-the-fold images
- Optimize image sizes for mobile
- Use `sizes` prop for responsive images
- Lazy load non-critical animations

## Success Criteria
✅ Mobile hero displays on screens < 768px
✅ Desktop hero displays on screens ≥ 768px
✅ Smooth transition at breakpoint
✅ Mobile hero is text-focused with minimal elements
✅ Animations work smoothly on mobile devices
✅ Touch-friendly button sizing
✅ Proper contrast and readability
✅ No layout shifts or visual glitches
