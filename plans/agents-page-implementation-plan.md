# Agents Page Implementation Plan

## Task Overview

Create a new agents page (`app/agents/page.tsx`) that displays all agents in a responsive grid format with touch accessibility.

## Analysis of Existing Components

### AgentsSection.tsx Touch Accessibility Issues

The existing [`AgentsSection`](src/components/estate/agents/AgentsSection.tsx:1) component has similar touch accessibility issues:

1. **Hover-Only Social Buttons** (lines 62-94):
   - Social media buttons (Email, Phone, LinkedIn) only appear on hover
   - Touch device users cannot access these contact options
   - Uses `whileHover={{ opacity: 1 }}` which doesn't work on touch

2. **Contact Agent Button** (lines 126-129):
   - Already always visible (good for accessibility)
   - But doesn't have any actual functionality (just a button)

3. **Responsive Grid** (line 27):
   - Already has good responsive layout: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
   - This pattern should be reused for the new page

### Data Structure

From [`src/data/agents.ts`](src/data/agents.ts:1):
```typescript
interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  propertiesSold: number;
}
```

Total agents: 5 (including CEO, Manager, and 3 agents)

## Solution Design

### Approach: Create Touch-Accessible Agent Cards

**Design Philosophy:**
- Reuse the existing card design from AgentsSection
- Make social contact buttons always visible (not hover-only)
- Add actual functionality to the Contact Agent button
- Create a dedicated page with proper navigation
- Ensure touch targets meet WCAG standards (44x44px minimum)

### Page Structure

```
app/agents/page.tsx
├── Navbar (from existing components)
├── Hero Section (page header)
├── Agents Grid (responsive layout)
│   └── Agent Cards (touch accessible)
└── Footer (from existing components)
```

## Implementation Plan

### 1. Create AgentCard Component

Create a reusable `AgentCard` component at `src/components/estate/agents/AgentCard.tsx`:

**Features:**
- Touch-accessible social buttons (always visible)
- Contact Agent button with actual functionality
- Responsive design
- Smooth animations
- Dark mode support

**Key Changes from AgentsSection:**
1. Move social buttons outside hover overlay
2. Position them in the card content area
3. Make Contact Agent button functional (link to contact page with pre-filled form)

### 2. Create Agents Page

Create `app/agents/page.tsx`:

**Structure:**
```tsx
export default function AgentsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h1>Our Expert Agents</h1>
            <p>Meet our team of experienced professionals</p>
          </div>
        </div>

        {/* Agents Grid */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {agents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
```

### 3. AgentCard Component Design

```tsx
interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <motion.div>
      <Card>
        {/* Agent Photo */}
        <div className="relative h-72">
          <Avatar className="w-full h-full">
            <AvatarImage src={agent.image} />
            <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>

        {/* Agent Info */}
        <div className="p-6 text-center">
          <h3>{agent.name}</h3>
          <p>{agent.role}</p>

          {/* Rating */}
          <div className="flex items-center justify-center gap-1">
            {[...Array(agent.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400" />
            ))}
          </div>

          {/* Stats */}
          <div>
            <span>{agent.propertiesSold}</span>
            <span>Properties Sold</span>
          </div>

          {/* Social Buttons - Always Visible */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <Link href={`mailto:${agent.email}`}>
              <button className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </Link>
            <Link href={`tel:${agent.phone}`}>
              <button className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors">
                <Phone className="w-5 h-5" />
              </button>
            </Link>
            <Link href={agent.linkedin}>
              <button className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </button>
            </Link>
          </div>

          {/* Contact Button */}
          <Link href="/contact?agent={agent.id}">
            <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold">
              Contact Agent
            </button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
}
```

### 4. Data Structure Enhancement

The current `Agent` interface doesn't include contact information. We need to add:
```typescript
export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  propertiesSold: number;
  email?: string;      // Add
  phone?: string;      // Add
  linkedin?: string;   // Add
}
```

## Responsive Grid Layout

| Screen Size | Columns | Gap |
|-------------|---------|-----|
| Mobile (< 640px) | 1 column | 1.5rem (gap-6) |
| Tablet (640px+) | 2 columns | 1.5rem (gap-6) |
| Desktop (1024px+) | 3 columns | 2rem (gap-8) |
| Large Desktop (1280px+) | 4 columns | 2rem (gap-8) |

## Touch Accessibility Features

1. **Always-Visible Social Buttons**: Email, Phone, LinkedIn buttons visible at all times
2. **Proper Touch Targets**: All buttons meet WCAG 44x44px minimum
3. **Clear Visual Feedback**: Scale animations on tap/hover
4. **Semantic Links**: Use Link components for navigation
5. **Keyboard Navigation**: Tab-accessible buttons
6. **Dark Mode Support**: Proper styling for light/dark themes

## Files to Create/Modify

### New Files:
1. `app/agents/page.tsx` - Main agents page
2. `src/components/estate/agents/AgentCard.tsx` - Reusable agent card component

### Files to Modify:
1. `src/data/agents.ts` - Add contact information to agent data

## Implementation Steps

1. ✅ Analyze existing AgentsSection component
2. ⏳ Enhance Agent interface with contact fields
3. ⏳ Create AgentCard component with touch accessibility
4. ⏳ Create agents page with responsive grid
5. ⏳ Test responsive behavior on different screen sizes
6. ⏳ Verify touch interactions work correctly
7. ⏳ Test navigation to contact page

## Dependencies

No new dependencies required. Uses existing:
- `motion/react` (Framer Motion)
- `lucide-react` (icons)
- `@/components/ui/card` (Shadcn UI)
- `@/components/ui/avatar` (Shadcn UI)
- `next/link` (Next.js routing)

## Success Criteria

- [ ] All agents displayed in responsive grid
- [ ] Social buttons always visible (not hover-only)
- [ ] Contact Agent button navigates to contact page
- [ ] Touch targets meet WCAG standards
- [ ] Smooth animations on tap and hover
- [ ] Proper dark mode support
- [ ] Keyboard navigation works correctly
- [ ] Responsive layout works on all screen sizes

## Alternative Approaches Considered

| Approach | Description | Verdict |
|----------|-------------|---------|
| Reuse AgentsSection directly | Simple but has hover-only buttons | ❌ Not touch accessible |
| Create new AgentCard component | Clean separation, reusable | ✅ Recommended |
| Modify existing AgentsSection | Could break existing usage | ⚠️ Risky |

## Notes

- The agents page should showcase all 5 agents from the data
- The Contact Agent button could pre-fill the contact form with the agent's name
- Consider adding a "Featured Agents" section at the top if needed
- The page should match the design language of other pages (properties, contact)
