# Image Optimization Analysis Skill

## Invoke
`/analyze-images [file-path]`

## Purpose
Evaluates image implementations against Next.js 15 best practices and web performance standards. Analyzes next/image usage, aspect ratios, lazy loading, responsive images, alt text, and Core Web Vitals impact to ensure fast page loads and optimal user experience.

## When to Use
- Auditing page performance
- Reviewing image implementations
- Optimizing Core Web Vitals (LCP, CLS)
- Conducting pre-launch performance checks
- Troubleshooting slow page loads
- Implementing new image galleries or hero sections

## Analysis Criteria

### Next.js Image Component Usage
- [ ] Using next/image (not <img>)
- [ ] fill prop for responsive containers
- [ ] width/height props for static images
- [ ] sizes attribute defined correctly
- [ ] priority prop for above-fold images
- [ ] placeholder prop used (blur/empty)
- [ ] quality prop optimized (75-85)
- [ ] alt text provided for all images

### Aspect Ratio & Layout
- [ ] Aspect ratio defined (prevents CLS)
- [ ] aspect-[ratio] class used
- [ ] Consistent ratios across sections
- [ ] 16:9 for hero images
- [ ] 4:3 for tour cards
- [ ] square for destination icons
- [ ] Proper parent container sizing

### Responsive Images
- [ ] sizes attribute matches layout
- [ ] Different sizes for mobile/desktop
- [ ] srcset generated automatically
- [ ] Optimal format (WebP/AVIF)
- [ ] Breakpoint-aware sizing
- [ ] No unnecessary large images

### Lazy Loading
- [ ] priority=true for above-fold only
- [ ] Lazy loading for below-fold images
- [ ] loading="lazy" for static <img>
- [ ] Intersection Observer (if custom)
- [ ] Placeholder shown during load
- [ ] Skeleton screens for lists

### Performance Optimization
- [ ] Image quality 75-85% (not 100%)
- [ ] Proper format (WebP preferred)
- [ ] Compression applied
- [ ] CDN usage (if applicable)
- [ ] Cache headers configured
- [ ] Image dimensions reasonable
- [ ] No oversized images

### Core Web Vitals Impact
- [ ] LCP <2.5s (Largest Contentful Paint)
- [ ] CLS <0.1 (Cumulative Layout Shift)
- [ ] Hero image optimized for LCP
- [ ] Aspect ratios prevent CLS
- [ ] No layout shifts during load
- [ ] Preload critical images

### Accessibility
- [ ] Alt text descriptive and meaningful
- [ ] Alt text in Thai for content images
- [ ] Empty alt for decorative images
- [ ] Image filenames descriptive
- [ ] No text embedded in images
- [ ] Sufficient color contrast

### Remote Image Configuration
- [ ] Remote domains in next.config.mjs
- [ ] remotePatterns configured
- [ ] HTTPS enforced
- [ ] Hostname allowlist defined
- [ ] No security vulnerabilities

## Output Format

### Performance Score
**[Score]/10** - Overall image optimization quality

### Findings

**Component Usage:**
- next/image: [X/Y images]
- <img> tags: [count] (should be 0)
- Missing sizes: [count]
- Missing alt: [count]

**Performance:**
- Above-fold priority: [yes/no]
- Lazy loading: [count] images
- Quality setting: [detected value]
- Format: [WebP/JPEG/PNG]

**Layout Stability:**
- Aspect ratios defined: [X/Y]
- CLS risk: [low/medium/high]
- Fixed dimensions: [X/Y]

**Core Web Vitals:**
- Estimated LCP: [seconds]
- CLS score: [value]
- Image impact: [low/medium/high]

### Recommendations

**CRITICAL (Fix Immediately):**
1. [Issue with performance impact]
2. [Issue with performance impact]

**HIGH (Fix This Week):**
1. [Enhancement with benefit]
2. [Enhancement with benefit]

**MEDIUM (Next Sprint):**
1. [Nice-to-have improvement]
2. [Nice-to-have improvement]

### Code Examples
Optimized image implementations

### Performance Impact
- Current estimated load: [seconds]
- Optimized estimated load: [seconds]
- Potential savings: [percentage]

## Reference: Next.js Best Practices

### Hero Image Pattern
```jsx
<div className="relative aspect-[16/9] overflow-hidden">
  <Image
    src="/hero.jpg"
    alt="ทัวร์ญี่ปุ่น โตเกียว"
    fill
    sizes="100vw"
    priority
    className="object-cover"
  />
</div>
```

### Tour Card Image Pattern
```jsx
<div className="relative aspect-[4/3] overflow-hidden">
  <Image
    src={tour.image}
    alt={`${tour.name} - รูปภาพทัวร์`}
    fill
    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
    className="object-cover group-hover:scale-110 transition"
  />
</div>
```

### Sizes Attribute Guide
```jsx
// Full width on mobile, 50% on tablet, 33% on desktop
sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"

// Full width on mobile, 40% on desktop
sizes="(max-width: 768px) 100vw, 40vw"

// Always full width
sizes="100vw"

// Fixed size
sizes="200px"
```

### Quality Settings
```javascript
const imageQuality = {
  thumbnail: 60,      // Small preview images
  card: 75,           // Tour card images (default)
  hero: 85,           // Hero/feature images
  gallery: 85,        // Gallery main images
  background: 70,     // Background images
};
```

## Code Examples

### Example 1: Optimized Image Wrapper Component

```jsx
// components/OptimizedImage.jsx
import Image from 'next/image';

/**
 * Optimized image wrapper with best practices built-in
 *
 * Features:
 * - Automatic aspect ratio handling
 * - Smart sizes attribute
 * - Thai alt text support
 * - Loading priority detection
 * - Placeholder shimmer effect
 *
 * @param {string} src - Image source
 * @param {string} alt - Alt text (in Thai)
 * @param {string} aspectRatio - Aspect ratio (e.g., "16/9", "4/3", "square")
 * @param {boolean} priority - Load with priority (above-fold)
 * @param {string} sizes - Responsive sizes attribute
 * @param {number} quality - Image quality (1-100)
 * @param {string} className - Additional CSS classes
 * @param {Function} onClick - Click handler
 */
export function OptimizedImage({
  src,
  alt,
  aspectRatio = '4/3',
  priority = false,
  sizes,
  quality = 75,
  className = '',
  onClick,
}) {
  // Convert aspect ratio to Tailwind class
  const aspectClass = aspectRatio === 'square'
    ? 'aspect-square'
    : `aspect-[${aspectRatio}]`;

  // Default sizes if not provided
  const imageSizes = sizes || getDefaultSizes(aspectRatio);

  return (
    <div className={`relative ${aspectClass} overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={imageSizes}
        quality={quality}
        priority={priority}
        placeholder="blur"
        blurDataURL={shimmer(700, 475)}
        className={`object-cover ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
      />
    </div>
  );
}

/**
 * Get default sizes based on common layouts
 */
function getDefaultSizes(aspectRatio) {
  switch (aspectRatio) {
    case '16/9': // Hero images
      return '100vw';
    case '4/3': // Tour cards
      return '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw';
    case 'square': // Icons, avatars
      return '(max-width: 768px) 50vw, 25vw';
    default:
      return '(max-width: 768px) 100vw, 50vw';
  }
}

/**
 * Generate shimmer placeholder (base64)
 */
function shimmer(w, h) {
  return `data:image/svg+xml;base64,${toBase64(
    `<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <defs>
        <linearGradient id="g">
          <stop stop-color="#f3f4f6" offset="20%" />
          <stop stop-color="#e5e7eb" offset="50%" />
          <stop stop-color="#f3f4f6" offset="70%" />
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="#f3f4f6" />
      <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
      <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
    </svg>`
  )}`;
}

function toBase64(str) {
  return typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str);
}
```

### Example 2: Hero Section with Optimized Images

```jsx
// components/HeroSection.jsx
import Image from 'next/image';

/**
 * Hero section with optimized background image
 * Implements LCP optimization best practices
 */
export function HeroSection({ image, title, subtitle }) {
  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      {/* Background Image - Priority for LCP */}
      <Image
        src={image}
        alt={`${title} - พื้นหลัง`}
        fill
        sizes="100vw"
        priority // CRITICAL: Above-fold image
        quality={85} // Higher quality for hero
        className="object-cover"
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRg..." // Low-quality placeholder
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex items-center justify-center text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl lg:text-2xl text-gray-200">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
```

### Example 3: Tour Card with Lazy Loading

```jsx
// components/TourCard.jsx
import Image from 'next/image';
import Link from 'next/link';

/**
 * Tour card with optimized image loading
 * No priority - lazy loads by default
 */
export function TourCard({ tour, index }) {
  // Only first 3 cards get priority (above fold on desktop)
  const shouldPrioritize = index < 3;

  return (
    <Link href={`/tours/${tour.slug}`} className="block group">
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition">
        {/* Tour Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
          <Image
            src={tour.image}
            alt={`${tour.name} - รูปภาพทัวร์`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            quality={75}
            priority={shouldPrioritize}
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Badge */}
          {tour.is_promotion && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              โปรโมชั่น
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold line-clamp-2 leading-relaxed mb-2">
            {tour.name}
          </h3>
          <p className="text-2xl font-bold text-orange-600">
            ฿{tour.price.toLocaleString('th-TH')}
          </p>
        </div>
      </div>
    </Link>
  );
}
```

### Example 4: Image Gallery with Skeleton Loading

```jsx
// components/ImageGallery.jsx
'use client';

import { useState } from 'react';
import Image from 'next/image';

/**
 * Image gallery with skeleton loading states
 */
export function ImageGallery({ images }) {
  const [loadedImages, setLoadedImages] = useState(new Set());

  const handleImageLoad = (index) => {
    setLoadedImages(prev => new Set([...prev, index]));
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((image, index) => (
        <div key={index} className="relative aspect-square overflow-hidden rounded-lg bg-gray-200">
          {/* Skeleton */}
          {!loadedImages.has(index) && (
            <div className="absolute inset-0 animate-pulse bg-gray-300" />
          )}

          {/* Image */}
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={75}
            className="object-cover"
            onLoad={() => handleImageLoad(index)}
          />
        </div>
      ))}
    </div>
  );
}
```

### Example 5: next.config.mjs Configuration

```javascript
// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Remote image domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'your-backend-domain.com',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.example.com',
      },
    ],

    // Image formats (WebP, AVIF)
    formats: ['image/avif', 'image/webp'],

    // Device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],

    // Image sizes for srcset
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    // Minimum cache TTL (seconds)
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
};

export default nextConfig;
```

## Best Practices

### Always Use next/image
1. **Never use <img> tags** - next/image optimizes automatically
2. **Use fill prop** - For responsive containers
3. **Define aspect ratio** - Prevents layout shift
4. **Add sizes attribute** - Critical for performance
5. **Set priority correctly** - Only for above-fold

### Aspect Ratios
1. **Hero images: 16:9** - Widescreen format
2. **Tour cards: 4:3** - Standard photo ratio
3. **Thumbnails: square** - Uniform grid
4. **Destination banners: 21:9** - Ultra-wide
5. **Always define** - Use aspect-[ratio] class

### Lazy Loading
1. **priority=true** - Only first 2-3 images
2. **Default lazy loading** - All other images
3. **Intersection Observer** - For custom implementations
4. **Skeleton screens** - Show during load
5. **Progressive loading** - Blur-up effect

### Quality Settings
1. **Thumbnails: 60%** - Small size, lower quality OK
2. **Tour cards: 75%** - Default, good balance
3. **Hero images: 85%** - Higher quality for impact
4. **Gallery: 80-85%** - Detail important
5. **Never 100%** - File size too large

### Responsive Images
1. **Mobile-first sizes** - Start with 100vw
2. **Breakpoint-aware** - Match your grid
3. **Test on devices** - Verify actual sizes loaded
4. **Use DevTools** - Check srcset generated
5. **Optimize for 4G** - Assume slower connections

### Performance
1. **Compress images** - Before uploading
2. **Use WebP/AVIF** - Automatic with next/image
3. **Set cache headers** - Long TTL for images
4. **Use CDN** - If available
5. **Monitor Core Web Vitals** - LCP, CLS

## Common Issues

### CRITICAL Issues
- [ ] **Using <img> tags** - No optimization
- [ ] **No aspect ratios** - Layout shift (CLS)
- [ ] **Missing sizes attribute** - Wrong image sizes loaded
- [ ] **No priority on hero** - Slow LCP

### HIGH Priority Issues
- [ ] **All images priority=true** - Defeats lazy loading
- [ ] **Quality set to 100** - Huge file sizes
- [ ] **No remote domain config** - Images don't load
- [ ] **Missing alt text** - Accessibility issue

### MEDIUM Priority Issues
- [ ] **No placeholder** - Jarring load experience
- [ ] **Inconsistent aspect ratios** - Unprofessional
- [ ] **Large source images** - Slow upload/processing
- [ ] **No skeleton loading** - Poor UX

## Example Report

```
=== IMAGE OPTIMIZATION ANALYSIS ===

File: app/tours/page.js
Scope: Tour listing page (12 tour cards)

PERFORMANCE SCORE: 5/10

FINDINGS:

COMPONENT USAGE:
✅ next/image: 12/12 images (excellent)
❌ <img> tags: 0 (good)
❌ Missing sizes: 12/12 (CRITICAL)
⚠️  Missing alt: 3/12 (needs fix)

PERFORMANCE:
❌ Above-fold priority: All 12 marked priority (should be 2-3)
❌ Lazy loading: None (all priority)
⚠️  Quality setting: Not specified (defaults to 75)
✅ Format: WebP (automatic)

LAYOUT STABILITY:
✅ Aspect ratios defined: 12/12 (aspect-[4/3])
✅ CLS risk: Low
✅ Fixed dimensions: 12/12

CORE WEB VITALS:
⚠️  Estimated LCP: 2.8s (should be <2.5s)
✅ CLS score: 0.05 (good)
⚠️  Image impact: Medium (oversized images)

CRITICAL (Fix Immediately):
1. Add sizes attribute to all images
   Impact: Loading 3x larger images than needed
   Current: No sizes (loads largest)
   Fix: sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
   Savings: ~60% bandwidth on desktop

2. Remove priority from most images
   Impact: All images load eagerly, slow page load
   Current: 12/12 priority=true
   Fix: Only first 2-3 cards need priority
   Savings: Faster initial page load

HIGH (Fix This Week):
1. Add alt text to all images
   Current: 9/12 have alt text
   Fix: alt={`${tour.name} - รูปภาพทัวร์`}

2. Optimize hero image quality
   Current: Default (75%)
   Suggested: quality={85} for hero
   Impact: Better visual quality

3. Add placeholder blur effect
   Code: placeholder="blur" blurDataURL={shimmer()}

MEDIUM (Next Sprint):
1. Add skeleton loading states
2. Implement progressive image loading
3. Preload critical hero image
4. Add lazy loading intersection observer

PERFORMANCE IMPACT:
Current estimated load: 3.2s
Optimized estimated load: 1.8s
Potential savings: 44% faster

BANDWIDTH SAVINGS:
Current page size: ~8.5MB
Optimized page size: ~2.1MB
Savings: 75% reduction

NEXT STEPS:
1. Add sizes attribute to all Image components
2. Remove priority from cards 4-12
3. Complete alt text for all images
4. Test Core Web Vitals with Lighthouse
5. Re-run audit to verify score ≥8/10
```

## Testing Checklist

Before marking as complete, verify:

- [ ] All images use next/image
- [ ] Aspect ratios defined (no CLS)
- [ ] sizes attribute on all images
- [ ] priority=true only for above-fold
- [ ] Quality optimized (75-85%)
- [ ] Alt text in Thai for all images
- [ ] Remote domains configured
- [ ] Lighthouse score >90
- [ ] LCP <2.5s
- [ ] CLS <0.1
- [ ] No console errors
- [ ] Images load on all devices

## Version
**v1.0.0** - Initial release
**Last Updated:** 2026-01-18
