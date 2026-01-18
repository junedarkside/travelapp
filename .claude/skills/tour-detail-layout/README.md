# Tour Detail Layout Analysis Skill

Evaluates tour detail page layouts for conversion optimization.

## Usage

```bash
/analyze-tour-detail [file-path]
```

## What It Checks

### Key Components
- **Hero Gallery** - Image carousel, lightbox, thumbnails
- **Itinerary** - Day-by-day breakdown, accordion layout
- **Pricing Table** - Travel dates, availability, color coding
- **Booking Widget** - Sticky sidebar, date selector, CTAs
- **Reviews** - Ratings, testimonials, social proof
- **Related Tours** - Cross-sell opportunities

### Critical Elements
- Sticky booking widget (desktop)
- Fixed CTA bar (mobile)
- Multiple contact methods (LINE, phone)
- Color-coded availability
- Buddhist calendar dates
- Installment payment info

### Output
- Design Score (0-10)
- Component-by-component findings
- Prioritized recommendations
- Production-ready code examples
- Comparison to market leaders

## Examples Included

### 1. image-gallery.jsx
Complete hero gallery implementation with:
- Carousel with prev/next navigation
- Thumbnail strip (desktop)
- Dot indicators (mobile)
- Lightbox modal for fullscreen viewing
- Keyboard navigation support
- Alternative grid layout option

## Quick Integration

### Add Hero Gallery
```jsx
import { ImageGallery } from '@/components/tours/ImageGallery';

<ImageGallery images={tour.images} tourName={tour.name} />
```

### Add Sticky Booking Widget
```jsx
import { BookingWidget } from '@/components/tours/BookingWidget';

// In right sidebar
<div className="lg:col-span-1">
  <BookingWidget tour={tour} />
</div>
```

### Add Accordion Itinerary
```jsx
import { TourItinerary } from '@/components/tours/TourItinerary';

<TourItinerary itinerary={tour.itinerary} />
```

## Page Structure

```
┌─────────────────────────────────────┐
│ Breadcrumb                          │
├─────────────────────────────────────┤
│ Hero Image Gallery                  │
│ (Carousel with thumbnails)          │
├──────────────────┬──────────────────┤
│ Main Content     │ Booking Widget   │
│                  │ (Sticky)         │
│ • Title & Rating │ • Price          │
│ • Highlights     │ • Date Select    │
│ • Itinerary      │ • Passengers     │
│ • Pricing Table  │ • Total          │
│ • Inclusions     │ • [จองเลย]      │
│ • Reviews        │ • [LINE]         │
│ • Related Tours  │ • [Phone]        │
└──────────────────┴──────────────────┘

Mobile: Fixed bottom CTA bar
```

## Common Fixes

### Missing Booking Widget
**Impact:** CRITICAL - Users don't know how to book

**Fix:**
1. Create `BookingWidget` component
2. Make it sticky on desktop (`sticky top-4`)
3. Show fixed bar on mobile
4. Include price, date selector, CTAs

### Poor Image Gallery
**Impact:** HIGH - Frustrating image viewing

**Fix:**
1. Implement carousel with navigation
2. Add lightbox for fullscreen view
3. Show thumbnails on desktop
4. Enable swipe gestures on mobile

### No Pricing Table
**Impact:** CRITICAL - Can't see available dates

**Fix:**
1. Create `PricingTable` component
2. Show 5-10 upcoming travel dates
3. Color-code availability (green/yellow/red)
4. Use Buddhist calendar format

### Unorganized Itinerary
**Impact:** MEDIUM - Hard to understand tour flow

**Fix:**
1. Use accordion layout
2. Add activity icons (✈️ 🍽️ 🏨)
3. Make expandable/collapsible
4. Show time estimates

## Layout Best Practices

### Desktop (≥1024px)
- 2-column layout (content 66%, widget 33%)
- Sticky booking widget in right sidebar
- Thumbnail strip below main image
- Expanded itinerary by default

### Tablet (768-1023px)
- 2-column layout (content 60%, widget 40%)
- Sticky booking widget
- Dot indicators for gallery
- Collapsible itinerary sections

### Mobile (<768px)
- Single column layout
- Fixed bottom CTA bar
- Swipe gallery with dots
- Accordion itinerary (collapsed)
- Simplified booking flow

## Component Checklist

Before launching tour detail page:

- [ ] Hero gallery with 5+ high-quality images
- [ ] Sticky booking widget (desktop)
- [ ] Fixed CTA bar (mobile)
- [ ] Travel dates pricing table
- [ ] Color-coded availability
- [ ] Accordion itinerary layout
- [ ] Highlights section near top
- [ ] Multiple contact methods (book, LINE, phone)
- [ ] Inclusions/exclusions clearly listed
- [ ] Reviews and ratings displayed
- [ ] Related tours recommendations
- [ ] Buddhist calendar dates
- [ ] Installment payment info
- [ ] Trust badges (security, certifications)
- [ ] SEO metadata complete

## Conversion Optimization Tips

### Above the Fold
- Hero image with compelling destination
- Tour title and rating
- Price (with "starting from" label)
- Primary CTA visible

### Social Proof
- Star rating with review count
- Recent customer reviews
- Photo reviews from customers
- Verified purchase badges

### Clear Value
- Highlights section (5-7 key benefits)
- What's included vs. what's not
- Transparent pricing (no hidden fees)
- Cancellation policy upfront

### Easy Contact
- Multiple contact methods
- LINE button (most important for Thai market)
- Phone number (clickable)
- Response time expectation

## Version
v1.0.0 - 2026-01-18
