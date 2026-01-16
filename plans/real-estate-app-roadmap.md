# Real Estate App - Vistahaven
## Complete Implementation Roadmap

---

## 📋 PROJECT OVERVIEW

**Project Name:** Vistahaven Real Estate App
**Tech Stack:** Next.js 16 (App Router), Tailwind CSS 4, Shadcn UI, Motion (Framer Motion v12), TypeScript
**Design Reference:** `public/page_desktop.jpg` (desktop), `public/page_mobile.jpg` (mobile)
**Asset Location:** `public/assets/`

---

## 🎨 DESIGN SYSTEM

### Color Palette
- **Primary:** Dark Blue/Teal (hero background, accents)
- **Secondary:** Black (text, CTA buttons)
- **Background:** White (primary), Light Gray (secondary)
- **Accent:** Orange/Red (highlighted text, badges)
- **Text:** Black (headings), Dark Gray (body)

### Typography
- **Font Family:** Nunito Sans (already configured in layout.tsx)
- **Headings:** Bold, varying sizes
- **Body:** Regular weight, medium size
- **Statistics:** Large, bold numbers with smaller descriptive text

### Spacing System
- Use Tailwind's spacing scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96)
- Generous white space between sections
- Consistent margins and padding

---

## 📦 PHASE 0: DEPENDENCIES & SETUP

### Install Required Dependencies
```bash
# Install next-themes for dark mode support
pnpm add next-themes

# Install additional Shadcn components
pnpm dlx shadcn@latest add avatar badge carousel separator tabs scroll-area
```

**Note:** `motion` (Framer Motion v12) is already installed in the project.

### Complete Shadcn Component List
- ✅ Already installed: `button`, `card`, `input`, `label`, `select`, `badge`, `dropdown-menu`, `separator`, `alert-dialog`, `combobox`, `field`, `input-group`, `textarea`
- 🔄 Need to install: `avatar`, `carousel`, `tabs`, `scroll-area`

### Installation Command
```bash
pnpm dlx shadcn@latest add avatar carousel tabs scroll-area
```

---

## 📁 PHASE 1: PROJECT STRUCTURE

### Directory Structure
```
src/
├── app/
│   ├── layout.tsx (update with theme provider)
│   ├── page.tsx (main landing page)
│   └── globals.css (update with custom styles)
├── components/
│   ├── estate/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileNav.tsx
│   │   ├── hero/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── HeroStats.tsx
│   │   │   └── FeaturedAgents.tsx
│   │   ├── properties/
│   │   │   ├── PropertyCard.tsx
│   │   │   ├── PropertyGrid.tsx
│   │   │   ├── PropertyCategories.tsx
│   │   │   └── PropertyBadge.tsx
│   │   ├── services/
│   │   │   ├── ServicesSection.tsx
│   │   │   └── ServiceCard.tsx
│   │   ├── team/
│   │   │   ├── TeamSection.tsx
│   │   │   └── TeamStats.tsx
│   │   └── ui/
│   │       ├── SectionHeader.tsx
│   │       ├── StatCard.tsx
│   │       └── CTAButton.tsx
│   └── ui/ (existing shadcn components)
├── data/
│   ├── properties.ts
│   ├── agents.ts
│   ├── services.ts
│   ├── categories.ts
│   └── stats.ts
└── lib/
    └── utils.ts (existing)
```

---

## 📊 PHASE 2: DATA LAYER

### 2.1 Create `src/data/properties.ts`
**Purpose:** Property listing data with all details

**Interface Definition:**
```typescript
export interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: 'sale' | 'rent';
  image: string;
  featured?: boolean;
}
```

**Data Content:**
- 8 properties total (matching assets: house_1.jpg to house_8.jpg)
- Mix of "For Sale" and "For Rent" properties
- Include all details: name, location, price, beds, baths, sqft
- Mark 6 as featured for the grid display

### 2.2 Create `src/data/agents.ts`
**Purpose:** Agent/team member data

**Interface Definition:**
```typescript
export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  propertiesSold: number;
}
```

**Data Content:**
- 3 agents (matching assets: agent_1.jpg, agent_2.jpg, agent_3.jpg)
- Include CEO and Manager (ceo.jpg, manager.jpg)
- Add roles, ratings, and performance metrics

### 2.3 Create `src/data/services.ts`
**Purpose:** Service offerings data

**Interface Definition:**
```typescript
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}
```

**Data Content:**
- Property Sales
- Buyer Representation
- Rental Management
- Property Valuation
- Investment Consulting
- Legal Assistance

### 2.4 Create `src/data/categories.ts`
**Purpose:** Property categories for carousel

**Interface Definition:**
```typescript
export interface Category {
  id: string;
  name: string;
  count: number;
  image: string;
}
```

**Data Content:**
- Luxury Homes
- Apartments
- Villas
- Commercial
- Land
- Condos

### 2.5 Create `src/data/stats.ts`
**Purpose:** Statistics data for display

**Interface Definition:**
```typescript
export interface Stat {
  id: string;
  value: string;
  label: string;
  icon?: string;
}
```

**Data Content:**
- 200+ Projects Complete
- 70+ Happy Clients
- $10M+ Project Value
- 90% Client Retention Rate
- 10+ Featured Agents
- 5/5 Star Rating

---

## 🧩 PHASE 3: ATOMIC COMPONENTS (MOLECULES & ATOMS)

### 3.1 Create `src/components/estate/ui/SectionHeader.tsx`
**Purpose:** Reusable section header with title and subtitle

**Props:**
```typescript
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}
```

**Features:**
- Title with bold typography
- Optional subtitle
- Centered or left-aligned option
- Framer Motion fade-in animation

### 3.2 Create `src/components/estate/ui/StatCard.tsx`
**Purpose:** Display statistics with icon and value

**Props:**
```typescript
interface StatCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
}
```

**Features:**
- Large bold value
- Smaller label text
- Optional icon
- Hover scale effect (Framer Motion)
- Responsive sizing

### 3.3 Create `src/components/estate/ui/CTAButton.tsx`
**Purpose:** Primary and secondary CTA buttons

**Props:**
```typescript
interface CTAButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  onClick?: () => void;
}
```

**Features:**
- Primary: black background, white text
- Secondary: white background, black text
- Rounded corners
- Hover effects (scale, shadow)
- Icon support

### 3.4 Create `src/components/estate/properties/PropertyBadge.tsx`
**Purpose:** "For Sale" or "For Rent" badge

**Props:**
```typescript
interface PropertyBadgeProps {
  type: 'sale' | 'rent';
}
```

**Features:**
- Color-coded (sale: green/orange, rent: blue)
- Small, compact design
- Positioned on property card

---

## 🏠 PHASE 4: LAYOUT COMPONENTS

### 4.1 Create `src/components/estate/layout/Navbar.tsx`
**Purpose:** Desktop navigation bar

**Structure:**
- Logo (VISTAHAVEN with house icon)
- Navigation links: Home, Services, Properties, About, Agents
- CTA button: "Contact Us Now" with phone icon
- Sticky positioning
- White background

**Features:**
- Responsive (hidden on mobile)
- Hover effects on links
- Smooth scroll to sections
- Framer Motion slide-down animation on load

### 4.2 Create `src/components/estate/layout/MobileNav.tsx`
**Purpose:** Mobile navigation with hamburger menu

**Structure:**
- Hamburger menu button
- Full-screen overlay menu
- Navigation links stacked vertically
- Close button

**Features:**
- Animated menu slide-in (Framer Motion)
- Backdrop blur effect
- Touch-friendly tap targets
- Close on link click

### 4.3 Create `src/components/estate/layout/Footer.tsx`
**Purpose:** Site footer with links and info

**Structure:**
- Service categories grid
- Quick links
- Contact information
- Social media icons
- Copyright notice

**Features:**
- Multi-column layout on desktop
- Stacked on mobile
- Dark background
- Hover effects on links

---

## 🌟 PHASE 5: HERO SECTION

### 5.1 Create `src/components/estate/hero/HeroSection.tsx`
**Purpose:** Main hero banner with background image

**Structure:**
- Full-width background image (hero.png)
- Overlay with gradient
- Headline: "FIND YOUR PERFECT HOME TODAY"
- Subheadline text
- CTA button: "Explore Properties"
- Hero stats component
- Featured agents component

**Features:**
- Responsive text sizing
- Parallax effect on scroll
- Fade-in animations (Framer Motion)
- Mobile: stacked layout
- Desktop: centered content

### 5.2 Create `src/components/estate/hero/HeroStats.tsx`
**Purpose:** Statistics display in hero section

**Structure:**
- Grid of 3 stats
- Each stat: value + label
- White text on dark background

**Features:**
- Large bold numbers
- Responsive grid (1 col mobile, 3 col desktop)
- Staggered animation on load

### 5.3 Create `src/components/estate/hero/FeaturedAgents.tsx`
**Purpose:** Featured agents preview in hero

**Structure:**
- 5 circular agent photos
- "10+ Featured Agents" text
- 5/5 star rating
- Hover effect on photos

**Features:**
- Circular images with border
- Overlapping layout
- Tooltip on hover
- Scale animation

---

## 🏘️ PHASE 6: PROPERTY COMPONENTS

### 6.1 Create `src/components/estate/properties/PropertyCard.tsx`
**Purpose:** Individual property listing card

**Structure:**
- Property image (full width)
- Property badge (For Sale/Rent)
- Property name
- Location with icon
- Details grid: beds, baths, sqft
- Price (bold)
- Hover overlay with "View Details"

**Features:**
- Hover scale effect
- Image zoom on hover
- Smooth transitions
- Responsive sizing
- Dark mode support

### 6.2 Create `src/components/estate/properties/PropertyGrid.tsx`
**Purpose:** Grid of property cards

**Structure:**
- Grid layout (1 col mobile, 2 col tablet, 3 col desktop)
- Maps through featured properties
- Section header
- "View All Properties" CTA button

**Features:**
- Responsive grid
- Staggered card animations
- Gap consistency
- Load more functionality (optional)

### 6.3 Create `src/components/estate/properties/PropertyCategories.tsx`
**Purpose:** Property categories carousel

**Structure:**
- Carousel with category cards
- Each card: image + name + count
- Navigation arrows
- Pagination indicators (01, 02, 03)

**Features:**
- Horizontal scroll on mobile
- Carousel on desktop
- Hover effects
- Smooth transitions

---

## 💼 PHASE 7: SERVICES SECTION

### 7.1 Create `src/components/estate/services/ServiceCard.tsx`
**Purpose:** Individual service offering card

**Structure:**
- Icon (top)
- Title
- Description
- Hover effect with arrow

**Features:**
- Card layout
- Hover lift effect
- Icon animation
- Consistent sizing

### 7.2 Create `src/components/estate/services/ServicesSection.tsx`
**Purpose:** Services overview section

**Structure:**
- Section header: "What We Offer"
- Grid of service cards (2 col mobile, 3 col tablet, 4 col desktop)
- Optional "Learn More" CTA

**Features:**
- Responsive grid
- Staggered animations
- Hover effects
- Section spacing

---

## 👥 PHASE 8: TEAM SECTION

### 8.1 Create `src/components/estate/team/TeamSection.tsx`
**Purpose:** Team/about section with image and text

**Structure:**
- Two-column layout (image left, content right)
- Team photo (group of 5)
- Headline: "REDEFINING EXCELLENCE IN REAL ESTATE"
- Subheadline text
- Team stats component

**Features:**
- Responsive (stacked on mobile)
- Image with shadow
- Text with proper hierarchy
- Fade-in animations

### 8.2 Create `src/components/estate/team/TeamStats.tsx`
**Purpose:** Statistics in team section

**Structure:**
- Grid of 4 stats
- Each stat: value + label
- Consistent with hero stats

**Features:**
- 2x2 grid on tablet/desktop
- Stacked on mobile
- Hover effects
- Icon support

---

## 📱 PHASE 9: RESPONSIVE DESIGN

### Breakpoints
- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md, lg)
- **Desktop:** > 1024px (xl, 2xl)

### Mobile Adaptations
1. **Navigation:** Hamburger menu instead of horizontal nav
2. **Hero:** Stacked content, smaller text, single column stats
3. **Properties:** 1 column grid, full-width cards
4. **Services:** 2 column grid
5. **Team:** Stacked layout (image top, content bottom)
6. **Stats:** Single column or 2x2 grid
7. **Spacing:** Reduced margins and padding
8. **Typography:** Smaller font sizes

### Tablet Adaptations
1. **Properties:** 2 column grid
2. **Services:** 3 column grid
3. **Stats:** 2x2 grid
4. **Navigation:** Horizontal links (may need to condense)

---

## 🎭 PHASE 10: ANIMATIONS (MOTION)

### Animation Types

#### 1. Page Load Animations
- Navbar: slide down from top
- Hero: fade in + scale up
- Section headers: fade in with stagger
- Cards: staggered fade in + slide up

#### 2. Hover Animations
- Buttons: scale 1.05 + shadow
- Cards: scale 1.02 + lift
- Images: zoom 1.1
- Links: underline expand

#### 3. Scroll Animations
- Sections: fade in when in viewport
- Stats: count up animation
- Cards: staggered reveal

#### 4. Mobile Menu
- Overlay: fade in
- Menu items: staggered slide in from right
- Close button: rotate

### Animation Constants
```typescript
// Common animation variants
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } }
};

export const slideUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};
```

---

## 🌙 PHASE 11: THEME SETUP

### 11.1 Update `app/layout.tsx`
**Changes:**
- Add `ThemeProvider` from `next-themes`
- Wrap children with `ThemeProvider`
- Configure theme attribute

### 11.2 Update `app/globals.css`
**Additions:**
- Dark mode CSS variables
- Custom animations
- Utility classes

### 11.3 Create Theme Toggle Component (Optional)
**Purpose:** Switch between light and dark mode

**Features:**
- Sun/moon icon toggle
- Smooth transition
- Persist preference

---

## 📄 PHASE 12: PAGE ASSEMBLY

### 12.1 Update `app/page.tsx`
**Structure:**
```tsx
export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PropertyCategories />
      <PropertyGrid />
      <TeamSection />
      <Footer />
      <MobileNav />
    </main>
  );
}
```

**Features:**
- Import all section components
- Maintain proper order
- Add section IDs for navigation
- Ensure smooth scrolling

---

## ✅ PHASE 13: TESTING & REFINEMENT

### 13.1 Responsive Testing
- Test on mobile (375px, 414px)
- Test on tablet (768px, 1024px)
- Test on desktop (1280px, 1440px, 1920px)
- Check all breakpoints

### 13.2 Cross-Browser Testing
- Chrome
- Firefox
- Safari
- Edge

### 13.3 Accessibility Testing
- Keyboard navigation
- Screen reader compatibility
- Color contrast ratios
- Focus indicators

### 13.4 Performance Testing
- Lighthouse score
- Image optimization
- Bundle size
- Load times

---

## 🎯 IMPLEMENTATION ORDER

### Priority 1: Foundation
1. Install dependencies
2. Create data layer files
3. Update layout.tsx with theme provider
4. Create atomic UI components (SectionHeader, StatCard, CTAButton)

### Priority 2: Layout
5. Create Navbar component
6. Create MobileNav component
7. Create Footer component

### Priority 3: Hero Section
8. Create HeroSection component
9. Create HeroStats component
10. Create FeaturedAgents component

### Priority 4: Properties
11. Create PropertyBadge component
12. Create PropertyCard component
13. Create PropertyGrid component
14. Create PropertyCategories component

### Priority 5: Services & Team
15. Create ServiceCard component
16. Create ServicesSection component
17. Create TeamSection component
18. Create TeamStats component

### Priority 6: Assembly
19. Update page.tsx with all components
20. Add animations and transitions
21. Test responsiveness
22. Refine and polish

---

## 📝 NOTES FOR IMPLEMENTATION

### Image Assets
All images are located in `public/assets/`:
- Hero: `hero.png`
- Properties: `house_1.jpg` through `house_8.jpg`
- Agents: `agent_1.jpg`, `agent_2.jpg`, `agent_3.jpg`
- Leadership: `ceo.jpg`, `manager.jpg`
- Customers: `customer_1.jpg` through `customer_6.jpg`

### Component Naming Convention
- Use PascalCase for components
- Group by feature (hero, properties, services, team, layout)
- Reusable UI components in `estate/ui/`

### Data Import Pattern
```typescript
import { properties } from '@/data/properties';
import { agents } from '@/data/agents';
import { services } from '@/data/services';
```

### Motion Pattern
```typescript
import { motion } from 'motion/react';

<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeIn}
>
  {/* content */}
</motion.div>
```

### Tailwind Pattern
```tsx
<div className="container mx-auto px-4 py-12">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* cards */}
  </div>
</div>
```

---

## 🚀 GETTING STARTED

After reviewing this roadmap, the implementation should follow this sequence:

1. **Phase 0:** Install all dependencies
2. **Phase 2:** Create all data files first
3. **Phase 3:** Build atomic UI components
4. **Phase 4:** Create layout components
5. **Phase 5-8:** Build feature sections in order
6. **Phase 9-11:** Add responsive design, animations, and theming
7. **Phase 12:** Assemble the main page
8. **Phase 13:** Test and refine

Each component should be tested individually before moving to the next phase.

---

## 📊 SUCCESS CRITERIA

- ✅ All sections match the reference design
- ✅ Fully responsive on all devices
- ✅ Smooth animations and transitions
- ✅ Dark mode support
- ✅ Accessible (WCAG AA compliant)
- ✅ Performant (Lighthouse score 90+)
- ✅ Clean, maintainable code
- ✅ TypeScript strict mode compliant
- ✅ All data properly separated from UI
- ✅ Components are reusable and atomic

---

*This roadmap is designed to be followed by agents in Code mode. Each phase is atomic and can be completed independently. The priority order ensures a logical flow from foundation to polish.*
