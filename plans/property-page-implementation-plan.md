# Property Detail Page - Implementation Plan

## Overview
Create a property detail page that displays comprehensive information about a specific property, including image gallery, specifications, description, amenities, and contact form.

## Reference Design
- Reference image: `public/property_page.jpeg`
- Property images: `public/assets/house_8.jpg`, `public/assets/house_8_angle_1.jpg`, `public/assets/house_8_angle_2.jpg`

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- Framer Motion (motion/react)
- next-themes

---

## Phase 1: Data Structure Extension

### 1.1 Extend Property Interface
Update `src/data/properties.ts` to add additional fields for detail page:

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
  // New fields for detail page
  gallery?: string[];
  description?: string;
  yearBuilt?: number;
  propertyType?: string;
  status?: 'available' | 'pending' | 'sold';
  amenities?: string[];
  agentId?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}
```

### 1.2 Update Property Data
Add detailed information for house_8 and extend other properties with gallery images.

---

## Phase 2: Component Architecture

### 2.1 Page Structure
```
app/
  properties/
    [id]/
      page.tsx (main property detail page)
```

### 2.2 Component Hierarchy
```
PropertyDetailPage
├── PropertyHero (main image, title, price, badge)
├── PropertyGallery (image carousel with thumbnails)
├── PropertyDetails (specs: beds, baths, sqft, year built)
├── PropertyDescription (full description text)
├── PropertyAmenities (features list with icons)
├── PropertyLocation (address, map placeholder)
├── PropertyContact (contact form)
└── PropertyAgent (agent info card)
```

---

## Phase 3: Component Specifications

### 3.1 PropertyGallery Component
**Path:** `src/components/estate/properties/PropertyGallery.tsx`

**Features:**
- Main image display
- Thumbnail navigation
- Full-screen lightbox mode
- Framer Motion transitions
- Next/Image optimization

**Props:**
```typescript
interface PropertyGalleryProps {
  images: string[];
  mainImage: string;
}
```

**UI Elements:**
- Large main image area
- Thumbnail strip below
- Navigation arrows
- Zoom button
- Full-screen toggle

### 3.2 PropertyHero Component
**Path:** `src/components/estate/properties/PropertyHero.tsx`

**Features:**
- Property name (large heading)
- Location with icon
- Price display
- Property badge (For Sale/Rent)
- Status badge (Available/Pending/Sold)
- Breadcrumb navigation

**Props:**
```typescript
interface PropertyHeroProps {
  property: Property;
}
```

### 3.3 PropertyDetails Component
**Path:** `src/components/estate/properties/PropertyDetails.tsx`

**Features:**
- Grid layout for specifications
- Icons for each spec type
- Responsive design
- Hover effects

**Specs to Display:**
- Bedrooms
- Bathrooms
- Square footage
- Year built
- Property type
- Garage spaces
- Lot size

**Props:**
```typescript
interface PropertyDetailsProps {
  property: Property;
}
```

### 3.4 PropertyDescription Component
**Path:** `src/components/estate/properties/PropertyDescription.tsx`

**Features:**
- Section header
- Paragraph text
- Read more/less toggle
- Fade-in animation

**Props:**
```typescript
interface PropertyDescriptionProps {
  description: string;
}
```

### 3.5 PropertyAmenities Component
**Path:** `src/components/estate/properties/PropertyAmenities.tsx`

**Features:**
- Grid layout (2 cols mobile, 3 cols tablet, 4 cols desktop)
- Icons for each amenity
- Checkmark indicators
- Hover effects

**Amenities to Include:**
- Swimming pool
- Central AC
- Fireplace
- Smart home
- Security system
- Garden
- Parking
- Storage

**Props:**
```typescript
interface PropertyAmenitiesProps {
  amenities: string[];
}
```

### 3.6 PropertyLocation Component
**Path:** `src/components/estate/properties/PropertyLocation.tsx`

**Features:**
- Address display
- Map placeholder (static image)
- Nearby locations
- Get directions button

**Props:**
```typescript
interface PropertyLocationProps {
  address: string;
  city: string;
  state: string;
  zipCode: string;
}
```

### 3.7 PropertyContact Component
**Path:** `src/components/estate/properties/PropertyContact.tsx`

**Features:**
- Contact form with fields:
  - Name
  - Email
  - Phone
  - Message
- Validation
- Submit button
- Success state

**Props:**
```typescript
interface PropertyContactProps {
  propertyId: string;
  propertyName: string;
}
```

### 3.8 PropertyAgent Component
**Path:** `src/components/estate/properties/PropertyAgent.tsx`

**Features:**
- Agent photo
- Agent name
- Agent role
- Rating
- Contact buttons (Call, Email, WhatsApp)
- Social links

**Props:**
```typescript
interface PropertyAgentProps {
  agent: Agent;
}
```

---

## Phase 4: Page Implementation

### 4.1 Property Detail Page
**Path:** `app/properties/[id]/page.tsx`

**Features:**
- Dynamic routing with property ID
- Static props for property data
- 404 handling for invalid IDs
- SEO metadata
- Structured data (JSON-LD)

**Structure:**
```tsx
export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id);
  
  if (!property) {
    notFound();
  }
  
  return (
    <>
      <Navbar />
      <main>
        <PropertyHero property={property} />
        <PropertyGallery images={property.gallery} mainImage={property.image} />
        <PropertyDetails property={property} />
        <PropertyDescription description={property.description} />
        <PropertyAmenities amenities={property.amenities} />
        <PropertyLocation {...property} />
        <PropertyAgent agent={getAgentById(property.agentId)} />
        <PropertyContact propertyId={property.id} propertyName={property.name} />
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
```

---

## Phase 5: Data Updates

### 5.1 Update Property Data for house_8
Add comprehensive details for the Beachfront Property:

```typescript
{
  id: '8',
  name: 'Beachfront Property',
  location: 'Venice Beach, CA',
  price: 15000,
  bedrooms: 3,
  bathrooms: 2,
  sqft: 2100,
  type: 'rent',
  image: '/assets/house_8.jpg',
  featured: false,
  gallery: [
    '/assets/house_8.jpg',
    '/assets/house_8_angle_1.jpg',
    '/assets/house_8_angle_2.jpg'
  ],
  description: 'Experience luxury beachfront living at its finest...',
  yearBuilt: 2020,
  propertyType: 'Condo',
  status: 'available',
  amenities: [
    'Ocean view',
    'Private beach access',
    'Rooftop terrace',
    'Smart home system',
    'Central AC',
    'Parking included',
    'Gym access',
    'Concierge service'
  ],
  agentId: '1',
  address: '123 Ocean Drive',
  city: 'Venice Beach',
  state: 'CA',
  zipCode: '90291'
}
```

### 5.2 Add Placeholder Galleries for Other Properties
For properties without gallery images, use static props with placeholder images or reuse main image.

---

## Phase 6: Shadcn Components Needed

Install additional Shadcn components:
```bash
pnpm dlx shadcn@latest add dialog tabs scroll-area
```

**Components:**
- `dialog` - For image lightbox
- `tabs` - For gallery navigation
- `scroll-area` - For thumbnail scrolling

---

## Phase 7: Styling & Animations

### 7.1 Color Scheme
- Primary: Dark blue/teal
- Secondary: Black
- Accent: Orange/red
- Background: White/light gray
- Text: Black/dark gray

### 7.2 Animations (Framer Motion)
- Page load: Fade in + slide up
- Image gallery: Smooth transitions
- Hover effects: Scale, lift
- Form: Validation shake
- Buttons: Scale + shadow

### 7.3 Responsive Design
- Mobile: Stacked layout, single column
- Tablet: 2 column grids
- Desktop: Multi-column layouts

---

## Phase 8: Implementation Order

### Priority 1: Foundation
1. Extend Property interface in properties.ts
2. Update property data with new fields
3. Install required Shadcn components

### Priority 2: Core Components
4. Create PropertyGallery component
5. Create PropertyHero component
6. Create PropertyDetails component

### Priority 3: Supporting Components
7. Create PropertyDescription component
8. Create PropertyAmenities component
9. Create PropertyLocation component
10. Create PropertyContact component
11. Create PropertyAgent component

### Priority 4: Page Assembly
12. Create property detail page route
13. Implement static props
14. Add SEO metadata
15. Test responsiveness

### Priority 5: Polish
16. Add animations
17. Refine styling
18. Test all features
19. Optimize images

---

## Phase 9: Success Criteria

- ✅ Property page displays all information correctly
- ✅ Image gallery works with all 3 images
- ✅ Responsive on all devices
- ✅ Dark mode support
- ✅ Smooth animations
- ✅ Contact form functional
- ✅ Agent information displayed
- ✅ SEO optimized
- ✅ Accessible (WCAG AA)
- ✅ TypeScript strict mode compliant

---

## Phase 10: Notes

### Image Handling
- Use Next/Image for optimization
- Add alt text for accessibility
- Lazy load gallery images
- Provide fallbacks for missing images

### Form Handling
- Client-side validation
- Success/error states
- Email notification (mock)
- Analytics tracking

### Performance
- Code splitting
- Image optimization
- Lazy loading
- Minimal bundle size

---

*This plan is designed to be followed by agents in Code mode. Each phase is atomic and can be completed independently.*
