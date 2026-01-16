# New Sections Implementation Plan
## FAQ, Our Agents, and CTA Sections

---

## 📋 OVERVIEW

This plan outlines the implementation of three new sections for the Vistahaven real estate landing page:
1. **FAQ Section** - Frequently asked questions with accordion-style answers
2. **Our Agents Section** - Dedicated showcase of individual agents with cards , donot use shadcn cards.
3. **CTA Section** - Compelling call-to-action to drive user engagement

All sections will be built using Shadcn UI components and Framer Motion animations, matching the existing premium real estate aesthetic.

---

## 🎨 DESIGN AESTHETICS

### Color Scheme (Consistent with Existing)
- **Primary:** Black (#000000) for headings and CTAs
- **Secondary:** White (#FFFFFF) for backgrounds
- **Accent:** Blue/Teal for highlights and hover states
- **Text:** Dark Gray (#374151) for body text
- **Backgrounds:** White (#FFFFFF), Light Gray (#F9FAFB), Dark Gray (#111827)

### Typography
- **Font:** Nunito Sans (already configured)
- **Headings:** Bold, sizes 3xl-4xl
- **Body:** Regular, sizes base-lg
- **Accent Text:** Medium weight for emphasis

### Spacing
- Section padding: py-20 (80px)
- Container padding: px-4
- Grid gaps: gap-6 to gap-8
- Card padding: p-6

---

## 📦 REQUIRED SHADCN COMPONENTS

Based on the component requirements, we need to install:

```bash
pnpm dlx shadcn@latest add accordion
```

**Note:** The following components are already available:
- ✅ button
- ✅ card
- ✅ avatar
- ✅ badge
- ✅ separator

---

## 📊 PHASE 1: DATA LAYER

### 1.1 Create `src/data/faqs.ts`

**Purpose:** Store FAQ questions and answers

**Interface Definition:**
```typescript
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}
```

**Data Content (8-10 FAQs):**
1. How do I schedule a property viewing?
2. What documents do I need to buy a property?
3. Do you offer property management services?
4. How is the property valuation calculated?
5. What are your commission rates?
6. Do you help with financing options?
7. How long does the buying process typically take?
8. What areas do you cover?

**File Location:** `src/data/faqs.ts`

---

## 🧩 PHASE 2: FAQ SECTION

### 2.1 Create `src/components/estate/faq/FAQSection.tsx`

**Purpose:** Main FAQ section component

**Structure:**
- Section header with title and subtitle
- Accordion component for FAQs
- Optional "Contact Us" CTA button at bottom using shadcn button

**Component Props:**
```typescript
interface FAQSectionProps {
  faqs?: FAQ[];
}
```

**Features:**
- Use Shadcn Accordion component
- Framer Motion fade-in animations
- Smooth expand/collapse transitions
- Responsive layout (1 column mobile, 2 columns tablet+)
- Dark mode support
- Hover effects on accordion items

**Key Classes:**
```tsx
<section className="py-20 bg-white dark:bg-gray-900">
  <div className="container mx-auto px-4">
    {/* Section Header */}
    <SectionHeader 
      title="Frequently Asked Questions"
      subtitle="Find answers to common questions about our real estate services"
    />
    
    {/* FAQ Accordion */}
    <Accordion type="multiple" className="max-w-3xl mx-auto">
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id}>
          <AccordionTrigger className="text-left">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent>
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
</section>
```

**Animations:**
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
```

---

## 👥 PHASE 3: OUR AGENTS SECTION

### 3.1 Create `src/components/estate/agents/AgentsSection.tsx`

**Purpose:** Showcase individual agents with detailed cards

**Structure:**
- Section header
- Grid of agent cards (3 columns desktop, 2 tablet, 1 mobile)
- Each card shows: photo, name, role, rating, properties sold, social links

**Component Props:**
```typescript
interface AgentsSectionProps {
  agents?: Agent[];
}
```

**Features:**
- Use existing `agents` data from `src/data/agents.ts`
- Shadcn Avatar component for agent photos
- Star rating display, use lucide icons
- Hover effects with scale and shadow
- Social media icons (optional)
- "Contact Agent" button on each card using shadcn button
- Responsive grid layout
- Staggered animations on load

**Key Classes:**
```tsx
<section className="py-20 bg-gray-50 dark:bg-gray-950">
  <div className="container mx-auto px-4">
    {/* Section Header */}
    <SectionHeader 
      title="Meet Our Expert Agents"
      subtitle="Our team of experienced professionals is dedicated to helping you find your perfect property"
    />
    
    {/* Agents Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {agents.map((agent, index) => (
        <motion.div
          key={agent.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -8 }}
        >
          <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
            {/* Agent Photo */}
            <div className="relative h-64 overflow-hidden">
              <Avatar className="w-full h-full rounded-none">
                <AvatarImage src={agent.image} alt={agent.name} />
                <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
            
            {/* Agent Info */}
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {agent.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {agent.role}
              </p>
              
              {/* Rating */}
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(agent.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Stats */}
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                {agent.propertiesSold} Properties Sold
              </div>
              
              {/* CTA Button */}
              <Button className="w-full">
                Contact Agent
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  </div>
</section>
```

**Icons Needed:**
- `Star` from lucide-react for ratings
- `Mail`, `Phone`, `Linkedin` for social links (optional)

---

## 📣 PHASE 4: CTA SECTION

### 4.1 Create `src/components/estate/cta/CTASection.tsx`

**Purpose:** Compelling call-to-action to drive user engagement

**Structure:**
- Full-width background section
- Headline and subheadline
- Primary CTA button
- Optional secondary CTA
- Decorative elements (optional)

**Component Props:**
```typescript
interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}
```

**Features:**
- Gradient or solid background (dark blue/teal)
- Use existing `CTAButton` component
- Framer Motion animations (fade-in, scale)
- Responsive text sizing
- Hover effects on buttons
- Optional decorative shapes or patterns
- Center-aligned content
- Dark mode support

**Key Classes:**
```tsx
<section className="py-20 bg-gradient-to-r from-blue-900 to-teal-800 dark:from-blue-950 dark:to-teal-950">
  <div className="container mx-auto px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto"
    >
      {/* Headline */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
        Ready to Find Your Dream Home?
      </h2>
      
      {/* Subheadline */}
      <p className="text-lg md:text-xl text-gray-200 mb-8">
        Let our expert team guide you through every step of your real estate journey. Contact us today to get started.
      </p>
      
      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <CTAButton variant="primary" size="lg">
          Get Started Now
        </CTAButton>
        <CTAButton variant="secondary" size="lg">
          Schedule a Consultation
        </CTAButton>
      </div>
    </motion.div>
  </div>
</section>
```

**Alternative Design Options:**
1. **Two-column layout:** Image on left, content on right
2. **Split background:** Half gradient, half white
3. **With form:** Contact form instead of buttons
4. **With stats:** Include key statistics in CTA

---

## 📄 PHASE 5: PAGE INTEGRATION

### 5.1 Update `app/page.tsx`

**New Section Order:**
```tsx
export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <MobileNav />
      <HeroSection />
      <ServicesSection />
      <PropertyCategories />
      <PropertyGrid />
      <AgentsSection /> {/* NEW */}
      <FAQSection /> {/* NEW */}
      <TeamSection />
      <CTASection /> {/* NEW */}
      <Footer />
    </main>
  );
}
```

**Import Statements:**
```tsx
import { AgentsSection } from '@/src/components/estate/agents/AgentsSection';
import { FAQSection } from '@/src/components/estate/faq/FAQSection';
import { CTASection } from '@/src/components/estate/cta/CTASection';
```

**Section IDs for Navigation:**
- Agents: `id="agents"`
- FAQ: `id="faq"`
- CTA: No ID needed (or `id="contact"`)

---

## 🎭 ANIMATION PATTERNS

### Fade In (Standard)
```tsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
```

### Staggered Grid Items
```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
```

### Hover Effects
```tsx
whileHover={{ y: -8, scale: 1.02 }}
whileTap={{ scale: 0.98 }}
```

### Scale On Load
```tsx
initial={{ opacity: 0, scale: 0.9 }}
whileInView={{ opacity: 1, scale: 1 }}
viewport={{ once: true }}
transition={{ duration: 0.5 }}
```

---

## 📱 RESPONSIVE DESIGN

### Breakpoints
- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md, lg)
- **Desktop:** > 1024px (xl, 2xl)

### FAQ Section
- **Mobile:** 1 column accordion
- **Tablet+:** 2 columns accordion (optional)

### Agents Section
- **Mobile:** 1 column grid
- **Tablet:** 2 columns grid
- **Desktop:** 3 columns grid

### CTA Section
- **Mobile:** Stacked buttons
- **Tablet+:** Side-by-side buttons

---

## 🎯 IMPLEMENTATION ORDER

### Step 1: Install Dependencies
```bash
pnpm dlx shadcn@latest add accordion
```

### Step 2: Create Data Layer
- Create `src/data/faqs.ts` with FAQ data

### Step 3: Build FAQ Section
- Create `src/components/estate/faq/FAQSection.tsx`

### Step 4: Build Agents Section
- Create `src/components/estate/agents/AgentsSection.tsx`

### Step 5: Build CTA Section
- Create `src/components/estate/cta/CTASection.tsx`

### Step 6: Update Landing Page
- Update `app/page.tsx` with new sections

### Step 7: Test & Refine
- Test responsiveness
- Verify animations
- Check dark mode
- Ensure accessibility

---

## ✅ SUCCESS CRITERIA

- ✅ All three sections match existing design aesthetic
- ✅ Fully responsive on all devices
- ✅ Smooth Framer Motion animations
- ✅ Dark mode support throughout
- ✅ Accessible (keyboard navigation, screen readers)
- ✅ Clean, maintainable code
- ✅ TypeScript strict mode compliant
- ✅ Data properly separated from UI
- ✅ Components are reusable
- ✅ Proper integration with existing sections

---

## 📝 NOTES

### FAQ Section
- Keep answers concise but informative
- Group related FAQs by category if needed
- Consider adding search functionality for large FAQ lists
- Use clear, simple language

### Agents Section
- Use high-quality agent photos
- Include social proof (ratings, reviews)
- Make contact buttons prominent
- Consider adding filtering by specialty

### CTA Section
- Use action-oriented copy
- Create urgency without being pushy
- Make buttons visually distinct
- Consider A/B testing different headlines

### General
- Maintain consistent spacing throughout
- Use existing color palette
- Follow established animation patterns
- Keep components modular and reusable

---

*This plan follows the existing project architecture and design patterns. Each section can be implemented independently and tested before integration.*
