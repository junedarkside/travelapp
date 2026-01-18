# Destination Discovery Layout Analysis Skill

## Invoke
`/analyze-destination-layout [file-path]`

## Purpose
Analyzes homepage hero sections and destination browsing interfaces against Thai travel market patterns from tourkrub.co. Ensures effective destination discovery, visual appeal, and conversion-optimized layouts.

## When to Use
- Building or redesigning homepage
- Creating destination browsing sections
- Optimizing hero sections for engagement
- Implementing destination selector/grid interfaces
- Conducting homepage conversion audits

## Analysis Criteria

### Hero Section
- [ ] Hero image is scenic and destination-relevant (landmark/attraction)
- [ ] Image quality is high resolution (min 1920x1080)
- [ ] Gradient overlay for text readability (from-black/60 to transparent)
- [ ] Hero height appropriate (60-80vh desktop, 50vh mobile)
- [ ] Heading text is prominent and readable
- [ ] CTA button present in hero (search or browse)
- [ ] Hero uses next/image with priority loading

### Destination Selector/Grid
- [ ] Featured destinations count is 6-8 (cognitive load optimal)
- [ ] Grid layout: 3 columns tablet, 2 columns mobile
- [ ] Each destination has image and name
- [ ] Destination images are square aspect ratio
- [ ] Hover effects implemented (scale, shadow)
- [ ] Touch targets ≥44x44px on mobile
- [ ] Links to filtered tour results

### Visual Hierarchy
- [ ] Hero is largest visual element (dominates above fold)
- [ ] Section headers clearly separate content
- [ ] Destination cards visually balanced
- [ ] White space appropriate (not cramped)
- [ ] Color scheme follows brand guidelines
- [ ] Typography hierarchy clear (h1 > h2 > body)

### Popular Tours Section
- [ ] Section displays 4-6 featured tours
- [ ] Tour cards follow tour-card-design skill standards
- [ ] "View All" CTA present
- [ ] Tours are varied (different destinations)
- [ ] Responsive grid (4-5 cols desktop, 1-2 mobile)

### Content Organization
- [ ] Sections in logical order (hero → destinations → tours → blog)
- [ ] Each section has clear heading
- [ ] CTAs at end of each section
- [ ] Loading states defined for dynamic content
- [ ] Breadcrumb/navigation present

### Mobile Optimization
- [ ] Hero height reduced on mobile (max 50vh)
- [ ] Destination grid stacks appropriately
- [ ] Touch targets adequate (min 44px)
- [ ] Text remains readable (min 16px)
- [ ] Images optimized with sizes attribute
- [ ] No horizontal scroll

### Performance
- [ ] Hero image uses priority loading
- [ ] Below-fold images lazy load
- [ ] Image sizes optimized for viewports
- [ ] No layout shift (CLS score good)
- [ ] Loading skeletons for dynamic content

### Accessibility
- [ ] Hero has descriptive alt text
- [ ] Color contrast ≥4.5:1 for text
- [ ] Keyboard navigation works
- [ ] ARIA labels on interactive elements
- [ ] Semantic HTML (section, article, etc.)

## Output Format

### Design Score
**[Score]/10** - Overall destination discovery effectiveness

### Findings
**Current Implementation:**
- Hero image: [quality assessment]
- Destination count: [number]
- Grid layout: [columns detected]
- Mobile responsive: [yes/no]
- CTA present: [yes/no]

### Recommendations

**CRITICAL (Fix Immediately):**
1. [High-impact issues]
2. [Blocking conversion issues]

**HIGH (Fix This Week):**
1. [Important improvements]
2. [User experience enhancements]

**MEDIUM (Next Sprint):**
1. [Nice-to-have features]
2. [Optimization opportunities]

### Code Examples
Production-ready components

### Comparison to tourkrub.co
Pattern alignment and key differences

## Reference: tourkrub.co Pattern

### Visual Analysis

**Hero Section:**
- Image: Cherry blossoms over Mount Fuji (iconic Japanese landmark)
- Dimensions: Full-width, ~70vh height
- Overlay: Subtle gradient (from-black/40 to transparent)
- Text: Large heading centered, white text with subtle shadow
- CTA: Search bar or "Browse Tours" button
- Brand color: Teal/turquoise accent

**Destination Selector:**
- Layout: White card container with 6 destinations
- Grid: 3 columns x 2 rows (desktop), 2 columns (mobile)
- Items:
  1. ญี่ปุ่น (Japan) - Cherry blossoms
  2. เกาหลี (Korea) - Seoul tower
  3. ยุโรป (Europe) - Eiffel tower
  4. จีน (China) - Great Wall
  5. เวียดนาม (Vietnam) - Ha Long Bay
  6. สิงคโปร์ (Singapore) - Marina Bay
- Each item: Square image + centered text overlay
- Hover effect: Slight scale + shadow increase

**Popular Tours Section:**
- Grid: 5 columns (desktop), 2 columns (mobile)
- Cards: Vertical layout with image on top
- Section header: "ทัวร์ยอดนิยม" (Popular Tours)
- CTA: "ดูทั้งหมด" (View All) link

**Layout Structure:**
```
┌─────────────────────────────────────────┐
│         HERO IMAGE (Mount Fuji)         │
│         "ค้นหาทัวร์ในฝัน"               │
│         [Search Bar / CTA]              │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│      ปลายทางยอดนิยม (Destinations)      │
│  ┌──────┬──────┬──────┐                 │
│  │ Japan│Korea │Europe│                 │
│  ├──────┼──────┼──────┤                 │
│  │China │VN    │SG    │                 │
│  └──────┴──────┴──────┘                 │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│         ทัวร์ยอดนิยม (Popular)          │
│  ┌──┬──┬──┬──┬──┐                       │
│  │  │  │  │  │  │  Tour Cards          │
│  └──┴──┴──┴──┴──┘                       │
│              [ดูทั้งหมด]                │
└─────────────────────────────────────────┘
```

### Design Tokens (tourkrub.co)

```javascript
const destinationLayoutTokens = {
  hero: {
    height: '70vh',
    heightMobile: '50vh',
    overlay: 'linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.2), transparent)',
  },
  destinationGrid: {
    columns: { desktop: 3, tablet: 2, mobile: 2 },
    gap: '1rem', // 16px
    aspectRatio: '1/1', // Square
    cardBackground: 'white',
    hoverScale: 1.05,
  },
  popularTours: {
    columns: { desktop: 5, tablet: 3, mobile: 2 },
    gap: '1.5rem', // 24px
  },
  typography: {
    heroHeading: { size: '3rem', weight: '700', color: 'white' },
    sectionHeading: { size: '2rem', weight: '600', color: '#1f2937' },
    destinationLabel: { size: '1.125rem', weight: '600', color: 'white' },
  },
  spacing: {
    sectionGap: '4rem', // 64px between sections
    containerPadding: '1rem',
  },
};
```

## Code Examples

### Example 1: Hero Section Component

```jsx
import Image from 'next/image';
import { Button } from '@/components/ui/button';

/**
 * Hero section with scenic background image
 * Following tourkrub.co pattern: large image, gradient overlay, prominent CTA
 *
 * @param {string} image - Hero image URL (min 1920x1080)
 * @param {string} heading - Main heading text
 * @param {string} subheading - Secondary text (optional)
 * @param {string} ctaText - CTA button text
 * @param {string} ctaHref - CTA button link
 */
export function HeroSection({
  image = '/hero/japan-fuji.jpg',
  heading = 'ค้นหาทัวร์ในฝันของคุณ',
  subheading = 'สำรวจจุดหมายปลายทางที่น่าตื่นตาทั่วโลก',
  ctaText = 'เริ่มต้นค้นหา',
  ctaHref = '/tours',
}) {
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
      {/* Background Image */}
      <Image
        src={image}
        alt="Hero background"
        fill
        priority
        sizes="100vw"
        className="object-cover"
        quality={85}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
          {heading}
        </h1>
        {subheading && (
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed drop-shadow-md">
            {subheading}
          </p>
        )}
        <Button
          asChild
          size="lg"
          className="bg-orange-500 hover:bg-orange-600 text-white min-h-12 px-8 text-lg shadow-xl"
        >
          <a href={ctaHref}>{ctaText}</a>
        </Button>
      </div>

      {/* Optional: Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
```

### Example 2: Destination Grid Component

```jsx
import Image from 'next/image';
import Link from 'next/link';

/**
 * Featured destinations grid
 * Following tourkrub.co pattern: 6 destinations, 3x2 grid, square images
 *
 * @param {Array} destinations - Array of destination objects
 * @param {string} destinations[].name - Destination name in Thai
 * @param {string} destinations[].slug - URL slug
 * @param {string} destinations[].image - Destination image URL
 * @param {number} destinations[].tourCount - Number of tours available
 */
export function DestinationGrid({ destinations }) {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            ปลายทางยอดนิยม
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            เลือกจุดหมายปลายทางที่คุณสนใจ
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {destinations.map((destination) => (
            <DestinationCard key={destination.slug} destination={destination} />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium text-lg"
          >
            ดูปลายทางทั้งหมด
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Individual destination card
 */
function DestinationCard({ destination }) {
  const { name, slug, image, tourCount } = destination;

  return (
    <Link
      href={`/tours?destination=${slug}`}
      className="group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
    >
      {/* Background Image */}
      <Image
        src={image}
        alt={`ทัวร์${name}`}
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className="object-cover group-hover:scale-110 transition-transform duration-500"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 drop-shadow-lg">
          {name}
        </h3>
        {tourCount > 0 && (
          <p className="text-sm text-white/90 drop-shadow-md">
            {tourCount} โปรแกรม
          </p>
        )}
      </div>

      {/* Hover indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium">
          ดูทัวร์
        </div>
      </div>
    </Link>
  );
}
```

### Example 3: Popular Tours Section

```jsx
import { EnhancedTourCard, TourCardSkeleton } from '@/components/tours/EnhancedTourCard';
import Link from 'next/link';
import { Suspense } from 'react';

/**
 * Popular/featured tours section for homepage
 * Shows 4-6 tours in a responsive grid
 *
 * @param {Array} tours - Array of tour objects
 * @param {string} title - Section title
 * @param {string} viewAllHref - "View All" link destination
 */
export function PopularToursSection({
  tours,
  title = 'ทัวร์ยอดนิยม',
  viewAllHref = '/tours',
}) {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {title}
          </h2>
          <Link
            href={viewAllHref}
            className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2"
          >
            ดูทั้งหมด
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <Suspense fallback={<SkeletonGrid count={4} />}>
            {tours.slice(0, 4).map((tour) => (
              <EnhancedTourCard key={tour.id} tour={tour} />
            ))}
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function SkeletonGrid({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <TourCardSkeleton key={i} />
      ))}
    </>
  );
}
```

### Example 4: Complete Homepage Layout

```jsx
import { HeroSection } from '@/components/home/HeroSection';
import { DestinationGrid } from '@/components/home/DestinationGrid';
import { PopularToursSection } from '@/components/home/PopularToursSection';

/**
 * Homepage layout following tourkrub.co structure
 * Order: Hero → Destinations → Popular Tours → Additional sections
 */
export default async function HomePage() {
  // Fetch data
  const destinations = await fetchFeaturedDestinations();
  const popularTours = await fetchPopularTours();

  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        image="/hero/japan-fuji.jpg"
        heading="ค้นหาทัวร์ในฝันของคุณ"
        subheading="สำรวจจุดหมายปลายทางที่น่าตื่นตาทั่วโลก"
        ctaText="เริ่มต้นค้นหา"
        ctaHref="/tours"
      />

      {/* Destination Grid */}
      <DestinationGrid destinations={destinations} />

      {/* Popular Tours */}
      <PopularToursSection
        tours={popularTours}
        title="ทัวร์ยอดนิยม"
        viewAllHref="/tours"
      />

      {/* Additional sections */}
      {/* Blog, Testimonials, etc. */}
    </main>
  );
}

// Data fetching helpers
async function fetchFeaturedDestinations() {
  // TODO: Fetch from API
  return [
    {
      name: 'ญี่ปุ่น',
      slug: 'japan',
      image: '/destinations/japan.jpg',
      tourCount: 45,
    },
    {
      name: 'เกาหลี',
      slug: 'korea',
      image: '/destinations/korea.jpg',
      tourCount: 32,
    },
    {
      name: 'ยุโรป',
      slug: 'europe',
      image: '/destinations/europe.jpg',
      tourCount: 28,
    },
    {
      name: 'จีน',
      slug: 'china',
      image: '/destinations/china.jpg',
      tourCount: 38,
    },
    {
      name: 'เวียดนาม',
      slug: 'vietnam',
      image: '/destinations/vietnam.jpg',
      tourCount: 24,
    },
    {
      name: 'สิงคโปร์',
      slug: 'singapore',
      image: '/destinations/singapore.jpg',
      tourCount: 18,
    },
  ];
}

async function fetchPopularTours() {
  // TODO: Fetch from API
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tours/?featured=true`);
  const data = await response.json();
  return data.results;
}
```

## Best Practices

### Hero Section
1. **Use high-quality scenic images** (landmarks, nature, culture)
2. **Gradient overlay for text readability** (from-black/60 to transparent)
3. **Priority load hero image** to prevent layout shift
4. **Height: 70-80vh desktop, 50vh mobile** for optimal engagement
5. **Clear CTA** above the fold (search or browse)

### Destination Grid
1. **Feature 6-8 destinations** (optimal cognitive load)
2. **Square aspect ratio** for consistency
3. **3 columns desktop, 2 mobile** for readability
4. **Hover effects** (scale-105, shadow-xl) for interactivity
5. **Tour count badges** to show variety

### Layout Organization
1. **Hero → Destinations → Popular Tours** (logical flow)
2. **Clear section headers** with proper hierarchy
3. **"View All" CTAs** at end of sections
4. **White space between sections** (py-16 minimum)
5. **Consistent container max-width** (max-w-7xl)

### Performance
1. **Hero image: priority loading** (priority prop)
2. **Below-fold images: lazy loading** (default behavior)
3. **Proper sizes attribute** to load correct image sizes
4. **Loading skeletons** for dynamic content
5. **Optimize image quality** (75-85% JPEG)

### Mobile Optimization
1. **Reduce hero height** on mobile (max 50vh)
2. **Stack grids appropriately** (2 columns max on mobile)
3. **Touch targets ≥44px** for all interactive elements
4. **Readable text** (min 16px for Thai)
5. **No horizontal scroll** at any breakpoint

### Accessibility
1. **Descriptive alt text** for all images
2. **Proper heading hierarchy** (h1 → h2 → h3)
3. **Color contrast ≥4.5:1** for text on images
4. **Keyboard navigation** support
5. **ARIA labels** for icon-only buttons

## Common Issues

### CRITICAL Issues
- [ ] **Hero image not optimized** - Slow page load, poor LCP score
- [ ] **No gradient overlay** - Text unreadable on images
- [ ] **Missing CTAs** - Users don't know next step
- [ ] **Poor mobile layout** - Horizontal scroll, tiny text

### HIGH Priority Issues
- [ ] **Too many destinations** - Cognitive overload (>8)
- [ ] **Inconsistent aspect ratios** - Unprofessional appearance
- [ ] **No hover states** - Feels static and boring
- [ ] **Missing "View All" links** - Dead ends, poor navigation

### MEDIUM Priority Issues
- [ ] **No loading skeletons** - Jarring content pop-in
- [ ] **Inconsistent spacing** - Sections feel cramped or too spread out
- [ ] **Missing tour counts** - Users don't know variety available
- [ ] **No scroll indicator** - Users don't know to scroll

## Example Report

```
=== DESTINATION DISCOVERY LAYOUT ANALYSIS ===

File: app/page.js
Components: HeroSection, DestinationGrid

DESIGN SCORE: 6/10

FINDINGS:
✅ Hero image present and scenic
⚠️  Hero height: 100vh (should be 70-80vh)
❌ No gradient overlay on hero
❌ CTA missing from hero
✅ Destination grid has 6 items
⚠️  Grid columns: 4 (should be 3 on desktop)
✅ Images use next/image
❌ No hover effects on destination cards
⚠️  Touch targets: 40px (should be ≥44px)

CRITICAL (Fix Immediately):
1. Add gradient overlay to hero for text readability
   Code: <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
   Impact: Text currently unreadable on some images

2. Add CTA button to hero section
   Code: See Example 1, lines 35-42
   Impact: No clear next step for users, reducing conversions

HIGH (Fix This Week):
1. Reduce hero height to 70vh (desktop) / 50vh (mobile)
   Current: h-screen (100vh)
   Suggested: h-[70vh] md:h-[80vh]

2. Change destination grid to 3 columns on desktop
   Current: grid-cols-4
   Change to: grid-cols-2 md:grid-cols-3

3. Add hover effects to destination cards
   Card: hover:shadow-xl hover:scale-105 transition-all
   Image: group-hover:scale-110 transition-transform

MEDIUM (Next Sprint):
1. Add tour count badges to destination cards
   Example: "45 โปรแกรม" below destination name

2. Implement loading skeletons for dynamic content
   Code: See Example 3, SkeletonGrid component

3. Add scroll indicator to hero section
   Code: See Example 1, lines 45-49

COMPARISON TO TOURKRUB.CO:
Pattern Alignment: 65%

✅ Matches: Destination count (6), image quality, grid layout
❌ Missing: Hero CTA, gradient overlay, hover effects, "View All" link
🔄 Differs: Hero height (too tall), grid columns (4 vs 3), no tour counts

RECOMMENDED ADOPTIONS FROM TOURKRUB.CO:
1. Hero gradient overlay (from-black/60)
2. 3-column destination grid (better balance)
3. Hover scale effect (scale-105) on destination cards
4. "ดูปลายทางทั้งหมด" link after grid

NEXT STEPS:
1. Implement HeroSection component with gradient (Example 1)
2. Refactor DestinationGrid to 3 columns (Example 2)
3. Add hover effects and transitions
4. Test on mobile devices (check touch targets)
5. Re-run skill to verify score ≥8/10
```

## Testing Checklist

Before marking as complete:

- [ ] Hero image loads quickly (priority prop set)
- [ ] Text readable on all hero images (gradient overlay)
- [ ] CTA present and functional
- [ ] Destination grid shows 6-8 items
- [ ] Grid responsive (3 cols → 2 cols → 2 cols)
- [ ] Hover effects smooth and performant
- [ ] Touch targets ≥44px on mobile
- [ ] All images use next/image
- [ ] Proper alt text on all images
- [ ] No layout shift on load

## Version
**v1.0.0** - Initial release
**Last Updated:** 2026-01-18
