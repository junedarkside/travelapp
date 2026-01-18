# Image Optimization Analysis Skill

Evaluates image implementations for Next.js 15 performance best practices.

## Usage

```bash
/analyze-images [file-path]
```

## What It Checks

### Core Elements
- **next/image Usage** - No <img> tags
- **Aspect Ratios** - Prevent layout shift (CLS)
- **Sizes Attribute** - Responsive image loading
- **Priority Loading** - Above-fold optimization
- **Quality Settings** - Balance quality vs. file size
- **Alt Text** - Accessibility and SEO
- **Remote Configuration** - Backend image domains

### Performance Metrics
- **LCP** - Largest Contentful Paint (<2.5s)
- **CLS** - Cumulative Layout Shift (<0.1)
- **Bandwidth** - Image size optimization
- **Load Time** - Page speed impact

### Output
- Performance Score (0-10)
- Component-by-component analysis
- Core Web Vitals impact
- Bandwidth savings estimate
- Production-ready code examples

## Quick Fixes

### Replace <img> with next/image
```jsx
// ❌ Before
<img src={tour.image} alt={tour.name} />

// ✅ After
<div className="relative aspect-[4/3]">
  <Image
    src={tour.image}
    alt={`${tour.name} - รูปภาพทัวร์`}
    fill
    sizes="(max-width: 768px) 100vw, 33vw"
    className="object-cover"
  />
</div>
```

### Add Aspect Ratio (Prevent CLS)
```jsx
// ❌ Before - Causes layout shift
<div className="relative h-64">
  <Image src={image} alt="..." fill />
</div>

// ✅ After - Fixed aspect ratio
<div className="relative aspect-[4/3]">
  <Image src={image} alt="..." fill />
</div>
```

### Add sizes Attribute
```jsx
// ❌ Before - Loads largest image
<Image src={image} alt="..." fill />

// ✅ After - Loads appropriate size
<Image
  src={image}
  alt="..."
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>
```

### Set Priority Correctly
```jsx
// ❌ Before - All images load eagerly
{tours.map(tour => (
  <Image src={tour.image} priority={true} />
))}

// ✅ After - Only first few images prioritized
{tours.map((tour, index) => (
  <Image src={tour.image} priority={index < 3} />
))}
```

## Optimized Image Component

Use the pre-built wrapper for best practices:

```jsx
import { OptimizedImage } from '@/components/OptimizedImage';

// Tour Card
<OptimizedImage
  src={tour.image}
  alt={`${tour.name} - รูปภาพทัวร์`}
  aspectRatio="4/3"
  priority={index < 3}
/>

// Hero Section
<OptimizedImage
  src="/hero.jpg"
  alt="ทัวร์ญี่ปุ่น"
  aspectRatio="16/9"
  priority={true}
  quality={85}
/>

// Thumbnail
<OptimizedImage
  src="/avatar.jpg"
  alt="ผู้ใช้"
  aspectRatio="square"
  quality={60}
  sizes="128px"
/>
```

## Aspect Ratio Guide

### Common Ratios
- **16:9** - Hero images, banners (widescreen)
- **4:3** - Tour cards, photos (standard)
- **square** - Thumbnails, avatars, icons
- **21:9** - Ultra-wide banners
- **3:2** - Photography (DSLR standard)

### Implementation
```jsx
// Tailwind aspect ratio classes
<div className="aspect-[16/9]">   // 16:9
<div className="aspect-[4/3]">    // 4:3
<div className="aspect-square">   // 1:1
<div className="aspect-[21/9]">   // 21:9
<div className="aspect-[3/2]">    // 3:2
```

## Sizes Attribute Patterns

### Full Width
```jsx
sizes="100vw"
// Use for: Hero images, full-width banners
```

### Responsive Grid (3 columns)
```jsx
sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
// Use for: Tour cards in 1/2/3 column grid
```

### Responsive Grid (4 columns)
```jsx
sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
// Use for: Gallery images in 2/3/4 column grid
```

### Fixed Size
```jsx
sizes="128px"
// Use for: Thumbnails, avatars, icons
```

## Quality Settings

### By Use Case
```javascript
const imageQuality = {
  thumbnail: 60,    // Small avatars, icons
  card: 75,         // Tour cards (default)
  hero: 85,         // Hero/featured images
  gallery: 80,      // Gallery images
  background: 70,   // Background images
};
```

### General Rules
- **Never use 100%** - File size too large
- **75% is default** - Good balance
- **60% for thumbnails** - Small size OK
- **85% for hero** - Visual impact important
- **70% for backgrounds** - Often overlaid

## Priority Loading

### When to Use priority={true}
- Hero images (above the fold)
- First 2-3 tour cards
- Featured product images
- Above-fold gallery images

### When NOT to Use
- Images below the fold
- Tour cards 4+
- Footer images
- Background images

### Example
```jsx
{tours.map((tour, index) => (
  <TourCard
    key={tour.id}
    tour={tour}
    priority={index < 3} // Only first 3
  />
))}
```

## Remote Image Configuration

Add to `next.config.mjs`:

```javascript
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'your-backend.com',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
};
```

## Performance Checklist

### Critical
- [ ] All images use next/image (no <img>)
- [ ] Aspect ratios defined (no CLS)
- [ ] sizes attribute on all images
- [ ] priority only on above-fold images
- [ ] Remote domains configured

### Important
- [ ] Alt text in Thai for all images
- [ ] Quality optimized (60-85%)
- [ ] Placeholder blur effects
- [ ] WebP/AVIF formats enabled
- [ ] Lazy loading working

### Nice to Have
- [ ] Skeleton loading states
- [ ] Progressive image loading
- [ ] Image preloading for critical images
- [ ] Responsive breakpoints optimized

## Core Web Vitals Targets

### LCP (Largest Contentful Paint)
- **Good:** <2.5s
- **Needs Improvement:** 2.5-4s
- **Poor:** >4s

**Tips:**
- Set priority={true} on hero image
- Optimize hero image quality (85%)
- Use CDN for faster delivery
- Preload critical images

### CLS (Cumulative Layout Shift)
- **Good:** <0.1
- **Needs Improvement:** 0.1-0.25
- **Poor:** >0.25

**Tips:**
- Always define aspect ratios
- Use aspect-[ratio] classes
- Avoid dynamically sized images
- Set explicit width/height

## Common Issues & Fixes

### Issue: "Unoptimized image from remote source"
**Fix:** Add domain to next.config.mjs remotePatterns

### Issue: Layout shift when images load
**Fix:** Wrap Image in container with aspect ratio class

### Issue: Images loading slowly
**Fix:** Add sizes attribute, reduce quality, enable WebP

### Issue: Hero image loading last
**Fix:** Add priority={true} to hero Image component

### Issue: Mobile images too large
**Fix:** Use responsive sizes attribute, not "100vw" for all

## Testing

### Lighthouse Audit
```bash
# Run Lighthouse in Chrome DevTools
# Check Performance score
# Target: >90
```

### Core Web Vitals
```bash
# Use PageSpeed Insights
# Check LCP, CLS, FID scores
# Target: All "Good" (green)
```

### Network Tab
```bash
# Open Chrome DevTools > Network
# Filter: Img
# Check image sizes loaded
# Verify correct sizes for viewport
```

## Version
v1.0.0 - 2026-01-18
