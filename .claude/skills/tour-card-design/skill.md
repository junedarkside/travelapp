# Tour Card Design Analysis Skill

## Invoke
`/analyze-tour-cards [file-path]`

## Purpose
Evaluates tour card layouts in listing pages against Thai travel market best practices observed on tourkrub.co. Ensures optimal visual hierarchy, pricing prominence, CTA effectiveness, and mobile responsiveness for maximum conversion.

## When to Use
- Building or refactoring tour listing pages
- Implementing tour cards for homepage/search results
- Reviewing visual hierarchy and information density
- Optimizing mobile tour browsing experience
- Conducting design audits before launch

## Analysis Criteria

### Visual Hierarchy
- [ ] Image aspect ratio is 4:3 (matches tourkrub.co standard)
- [ ] Image quality is high and destination-relevant
- [ ] Gradient overlay present on images with text
- [ ] Title is prominent (18-20px, font-semibold or bold)
- [ ] Tour duration clearly visible with icon
- [ ] Hotel stars displayed with visual indicator

### Pricing Display
- [ ] Price font size ≥24px (preferably 28-32px)
- [ ] Price uses bold weight (font-bold)
- [ ] Price color is brand primary (orange-600 or red-500)
- [ ] "Starting from" label present (text-xs, text-gray-500)
- [ ] Thai Baht formatting with commas (toLocaleString('th-TH'))
- [ ] Installment option shown for tours >10,000 THB

### Badge System
- [ ] Promotion badges visible (red/orange background)
- [ ] "New" badges for recent tours (red-500)
- [ ] Limited availability badges (yellow-500)
- [ ] Position: absolute top-3 left-3
- [ ] Badge text readable (white text, medium weight)

### Call-to-Action
- [ ] Primary CTA button present ("จองเลย" or "ดูรายละเอียด")
- [ ] CTA button uses brand color (orange-500 or red-500)
- [ ] Button size adequate (min-h-11 for 44px touch target)
- [ ] Hover state defined (darker shade on hover)
- [ ] Secondary action available (wishlist/share)

### Mobile Optimization
- [ ] Touch targets ≥44x44px (all interactive elements)
- [ ] Card stacks to single column on mobile
- [ ] Image-to-text ratio optimized (60/40 split)
- [ ] Spacing comfortable (gap-4 between elements)
- [ ] Text remains readable at 375px viewport

### Information Architecture
- [ ] Tour title: 2-line clamp (line-clamp-2)
- [ ] Essential info visible: duration, hotel, airline
- [ ] Icons used for quick scanning (Calendar, Star, Plane)
- [ ] Travel dates section included
- [ ] Availability indicator present

### Interactive States
- [ ] Hover effect on card (shadow-lg, -translate-y-1)
- [ ] Image zoom on hover (scale-110 transition)
- [ ] Focus states for keyboard navigation
- [ ] Disabled state for sold-out tours
- [ ] Loading skeleton defined

### Accessibility
- [ ] Images have descriptive alt text
- [ ] Color contrast ≥4.5:1 for text
- [ ] Icon-only buttons have aria-label
- [ ] Proper heading hierarchy (h2 or h3 for title)

## Output Format

### Design Score
**[Score]/10** - Overall tour card design quality

### Findings
**Current Implementation:**
- Image aspect ratio: [detected ratio]
- Price font size: [detected size]
- CTA button: [present/missing]
- Badges: [count] implemented
- Mobile responsive: [yes/no]

### Recommendations

**CRITICAL (Fix Immediately):**
1. [Issue 1 with impact]
2. [Issue 2 with impact]

**HIGH (Fix This Week):**
1. [Issue with suggestion]
2. [Issue with suggestion]

**MEDIUM (Next Sprint):**
1. [Enhancement opportunity]
2. [Enhancement opportunity]

### Code Examples
Production-ready components based on analysis

### Comparison to tourkrub.co
- [Pattern alignment score]
- [Key differences]
- [Recommended adoptions]

## Reference: tourkrub.co Pattern

### Visual Analysis
**Image Layout:**
- Aspect ratio: 4:3 (wider than tall)
- Position: Left side of card (horizontal layout on desktop)
- Size: ~40% of card width
- Quality: High resolution, destination-specific

**Badge System:**
- "โปรโมชั่น" badge: Red circle with white text, top-left
- Position: Absolute, overlaying image
- Size: ~60px diameter
- Font: Bold, white

**Information Hierarchy:**
1. Tour title (large, bold, 2 lines max)
2. Duration + Hotel + Meals (icons with text)
3. Price (largest element, red, bold)
4. CTA button (red "ดูรายละเอียด")

**Layout Structure:**
```
┌─────────────────────────────────────┐
│ [Image 40%]  │  Title              │
│              │  Duration | Hotel    │
│   Badge      │  Meals | Group       │
│              │                      │
│              │  ฿XX,XXX  [CTA Btn]  │
│              │  Starting from...    │
└─────────────────────────────────────┘
```

### Design Tokens (tourkrub.co)
```javascript
const tourCardTokens = {
  layout: {
    aspectRatio: '4/3',
    imageWidth: '40%',
    gap: '1rem', // 16px
  },
  typography: {
    title: { size: '1.25rem', weight: '600', lines: 2 },
    price: { size: '2rem', weight: '700', color: '#ef4444' },
    details: { size: '0.875rem', weight: '400', color: '#6b7280' },
  },
  colors: {
    badgePromotion: '#ef4444', // red-500
    badgeNew: '#dc2626', // red-600
    ctaPrimary: '#ef4444', // red-500
    ctaHover: '#dc2626', // red-600
    priceText: '#ef4444', // red-500
  },
  spacing: {
    cardPadding: '1rem',
    badgePosition: '0.75rem',
    ctaHeight: '2.75rem', // 44px
  },
  shadows: {
    default: '0 1px 3px rgba(0,0,0,0.12)',
    hover: '0 10px 25px rgba(0,0,0,0.15)',
  },
};
```

## Code Examples

### Example 1: Enhanced Tour Card Component

```jsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Star, Utensils, Users } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

/**
 * Enhanced tour card following tourkrub.co design patterns
 * @param {Object} tour - Tour data object
 * @param {string} tour.id - Tour ID
 * @param {string} tour.slug - URL slug
 * @param {string} tour.name - Tour title
 * @param {string} tour.image - Tour image URL
 * @param {number} tour.price - Tour price in THB
 * @param {string} tour.duration - Tour duration (e.g., "3 วัน 2 คืน")
 * @param {number} tour.hotel_stars - Hotel star rating (1-5)
 * @param {boolean} tour.is_promotion - Is promotional tour
 * @param {boolean} tour.is_new - Is new tour
 * @param {number} tour.availability - Available seats
 */
export function EnhancedTourCard({ tour }) {
  const {
    id,
    slug,
    name,
    image,
    price,
    duration,
    hotel_stars = 4,
    is_promotion = false,
    is_new = false,
    availability = 0,
    meals_included = true,
    group_size = 'กลุ่ม 20-30 ท่าน',
  } = tour;

  // Format price with Thai locale
  const formattedPrice = price.toLocaleString('th-TH');
  const installment = price > 10000 ? (price / 6).toLocaleString('th-TH') : null;

  return (
    <Card className="group overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <Link href={`/tours/${slug}`} className="flex flex-col md:flex-row">
        {/* Image Section - 40% width on desktop */}
        <div className="relative aspect-[4/3] md:w-2/5 md:aspect-auto overflow-hidden">
          <Image
            src={image}
            alt={`${name} - รูปภาพทัวร์`}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent md:hidden" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {is_promotion && (
              <Badge className="bg-red-500 hover:bg-red-600 text-white font-medium px-3 py-1">
                โปรโมชั่น
              </Badge>
            )}
            {is_new && (
              <Badge className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1">
                ใหม่
              </Badge>
            )}
            {availability > 0 && availability <= 5 && (
              <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-3 py-1">
                เหลือ {availability} ที่
              </Badge>
            )}
          </div>

          {/* Wishlist button */}
          <button
            className="absolute top-3 right-3 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors"
            aria-label="บันทึกทัวร์"
            onClick={(e) => {
              e.preventDefault();
              // Handle wishlist
            }}
          >
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Content Section - 60% width on desktop */}
        <div className="flex-1 flex flex-col p-4 md:p-6">
          <CardContent className="flex-1 p-0">
            {/* Tour Title */}
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 line-clamp-2 leading-relaxed mb-3">
              {name}
            </h3>

            {/* Tour Details Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-gray-600">
              {/* Duration */}
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>{duration}</span>
              </div>

              {/* Hotel Stars */}
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {Array.from({ length: hotel_stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              {/* Meals */}
              {meals_included && (
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>รวมอาหาร</span>
                </div>
              )}

              {/* Group Size */}
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs">{group_size}</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-0 pt-4 border-t flex items-end justify-between gap-4">
            {/* Pricing */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 mb-1">ราคาเริ่มต้น</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-red-500">
                  ฿{formattedPrice}
                </span>
                <span className="text-sm text-gray-500">/ ท่าน</span>
              </div>
              {installment && (
                <span className="text-xs text-green-600 mt-1">
                  ผ่อน 0% {installment} ฿/เดือน
                </span>
              )}
            </div>

            {/* CTA Button */}
            <Button
              className="bg-red-500 hover:bg-red-600 text-white min-h-11 px-6 flex-shrink-0"
              size="lg"
            >
              ดูรายละเอียด
            </Button>
          </CardFooter>
        </div>
      </Link>
    </Card>
  );
}
```

### Example 2: Badge System Component

```jsx
/**
 * Reusable badge system for tour cards
 * Follows tourkrub.co visual patterns
 */

import { Badge } from '@/components/ui/badge';

export const TourBadges = {
  /**
   * Promotion badge (red circle)
   */
  Promotion: ({ children = 'โปรโมชั่น' }) => (
    <Badge className="bg-red-500 hover:bg-red-600 text-white font-medium px-3 py-1 rounded-full">
      {children}
    </Badge>
  ),

  /**
   * New tour badge
   */
  New: () => (
    <Badge className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1 rounded-full">
      ใหม่
    </Badge>
  ),

  /**
   * Limited availability badge
   * @param {number} seats - Remaining seats
   */
  Limited: ({ seats }) => (
    <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-3 py-1 rounded-full">
      เหลือ {seats} ที่
    </Badge>
  ),

  /**
   * Sold out badge
   */
  SoldOut: () => (
    <Badge variant="destructive" className="font-medium px-3 py-1 rounded-full">
      เต็มแล้ว
    </Badge>
  ),

  /**
   * Hot deal badge (orange)
   */
  HotDeal: () => (
    <Badge className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-3 py-1 rounded-full">
      ดีลพิเศษ
    </Badge>
  ),

  /**
   * Festival badge (for Songkran, New Year, etc.)
   */
  Festival: ({ festival }) => (
    <Badge className="bg-rose-500 hover:bg-rose-600 text-white font-medium px-3 py-1 rounded-full">
      {festival}
    </Badge>
  ),
};

// Usage example
export function TourCardBadges({ tour }) {
  return (
    <div className="absolute top-3 left-3 flex flex-col gap-2">
      {tour.is_promotion && <TourBadges.Promotion />}
      {tour.is_new && <TourBadges.New />}
      {tour.festival && <TourBadges.Festival festival={tour.festival} />}
      {tour.availability > 0 && tour.availability <= 5 && (
        <TourBadges.Limited seats={tour.availability} />
      )}
      {tour.availability === 0 && <TourBadges.SoldOut />}
    </div>
  );
}
```

### Example 3: Wishlist Button Component

```jsx
'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';

/**
 * Wishlist/favorite button for tour cards
 * Position: absolute top-3 right-3
 */
export function WishlistButton({ tourId, initialSaved = false }) {
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    setIsLoading(true);
    try {
      // TODO: API call to save/unsave tour
      await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API
      setIsSaved(!isSaved);
    } catch (error) {
      console.error('Failed to update wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      className={`
        w-10 h-10 rounded-full flex items-center justify-center transition-all
        ${isSaved ? 'bg-red-500 text-white' : 'bg-white/90 hover:bg-white text-gray-700'}
        ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'}
      `}
      onClick={handleToggle}
      disabled={isLoading}
      aria-label={isSaved ? 'ลบออกจากรายการโปรด' : 'บันทึกทัวร์'}
    >
      <Heart
        className={`w-5 h-5 transition-all ${isSaved ? 'fill-current' : ''}`}
      />
    </button>
  );
}
```

### Example 4: Tour Card Skeleton (Loading State)

```jsx
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Loading skeleton for tour card
 * Matches EnhancedTourCard structure
 */
export function TourCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Image skeleton */}
        <div className="relative aspect-[4/3] md:w-2/5 md:aspect-auto">
          <Skeleton className="w-full h-full" />
        </div>

        {/* Content skeleton */}
        <div className="flex-1 flex flex-col p-4 md:p-6">
          <CardContent className="flex-1 p-0">
            {/* Title */}
            <Skeleton className="h-6 w-4/5 mb-2" />
            <Skeleton className="h-6 w-3/5 mb-4" />

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-full" />
            </div>
          </CardContent>

          <CardFooter className="p-0 pt-4 border-t flex items-end justify-between">
            {/* Price skeleton */}
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-8 w-32" />
            </div>

            {/* Button skeleton */}
            <Skeleton className="h-11 w-32" />
          </CardFooter>
        </div>
      </div>
    </Card>
  );
}
```

## Best Practices

### Layout
1. **Use 4:3 aspect ratio** for tour card images (industry standard)
2. **Horizontal layout on desktop** (image 40%, content 60%)
3. **Vertical stack on mobile** for better readability
4. **Group hover effects** for smooth transitions

### Typography
1. **Title: 18-20px** with line-clamp-2 to prevent overflow
2. **Price: 28-32px bold** in brand color (red-500 or orange-600)
3. **Details: 14px** with icons for quick scanning
4. **Thai text: leading-relaxed** (1.625 line height minimum)

### Visual Hierarchy
1. **Image first** - largest visual element
2. **Price second** - most important conversion factor
3. **Title third** - descriptive and enticing
4. **Details fourth** - supporting information

### Interactivity
1. **Card hover: shadow-xl + -translate-y-1** for lift effect
2. **Image hover: scale-110** for engagement
3. **CTA hover: darker shade** for feedback
4. **Touch targets: min 44x44px** for mobile

### Performance
1. **Use next/image** with proper sizes attribute
2. **Lazy load images** below the fold
3. **Define aspect ratio** to prevent layout shift
4. **Optimize image quality** (75-80% JPEG quality)

### Accessibility
1. **Descriptive alt text** for images
2. **aria-label for icon buttons** (wishlist, share)
3. **Keyboard navigation** support (focus states)
4. **Color contrast ≥4.5:1** for text
5. **Semantic HTML** (proper heading levels)

### Mobile Optimization
1. **Stack vertically** on mobile (<768px)
2. **Larger touch targets** (min 44x44px)
3. **Comfortable spacing** (gap-4 between elements)
4. **Readable text** (min 16px for Thai)
5. **Fixed CTA positioning** for easy access

## Common Issues

### CRITICAL Issues
- [ ] **Price not prominent** - Users skip cards without clear pricing
- [ ] **Missing CTA buttons** - No clear path to booking
- [ ] **Poor mobile touch targets** - <44px buttons frustrate users
- [ ] **No badges for promotions** - Miss conversion opportunities

### HIGH Priority Issues
- [ ] **Wrong aspect ratio** - Cards look inconsistent
- [ ] **Text overflow** - Titles run into other elements
- [ ] **No hover states** - Cards feel static and unengaging
- [ ] **Missing wishlist** - Users can't save tours for later

### MEDIUM Priority Issues
- [ ] **No loading skeletons** - Jarring content shifts
- [ ] **Inconsistent spacing** - Unprofessional appearance
- [ ] **Missing installment info** - Lose price-sensitive customers
- [ ] **No availability indicators** - Users book sold-out tours

## Example Report

```
=== TOUR CARD DESIGN ANALYSIS ===

File: app/tours/page.js
Component: TourCard (lines 45-89)

DESIGN SCORE: 5/10

FINDINGS:
✅ Image aspect ratio: 4:3 (correct)
✅ Next/image used for optimization
⚠️  Price font size: 18px (should be ≥24px)
❌ No CTA button present
❌ No badges implemented
❌ Wishlist button missing
✅ Mobile responsive layout
⚠️  Touch targets: 40px (should be ≥44px)

CRITICAL (Fix Immediately):
1. Add "จองเลย" CTA button (CardFooter)
   Impact: Users have no clear booking path
   Code: See Example 1, lines 120-125

2. Implement badge system for promotions
   Impact: Missing conversion on promotional tours
   Code: See Example 2, TourBadges component

HIGH (Fix This Week):
1. Increase price font size to 28-32px
   Current: text-lg (18px)
   Suggested: text-3xl (30px) + font-bold

2. Add wishlist button to top-right
   Code: See Example 3, WishlistButton

3. Ensure touch targets ≥44px
   Current button: min-h-10 (40px)
   Change to: min-h-11 (44px)

MEDIUM (Next Sprint):
1. Add loading skeleton component
   Code: See Example 4, TourCardSkeleton

2. Show installment pricing for tours >10k THB
   Example: "ผ่อน 0% 3,333 ฿/เดือน"

3. Add hover effects on card and image
   Card: hover:shadow-xl hover:-translate-y-1
   Image: group-hover:scale-110

COMPARISON TO TOURKRUB.CO:
Pattern Alignment: 60%

✅ Matches: Image aspect ratio, layout structure, Thai typography
❌ Missing: Promotion badges, prominent CTA, wishlist, price emphasis
🔄 Differs: Price size, badge positioning, hover effects

RECOMMENDED ADOPTIONS FROM TOURKRUB.CO:
1. Red "ดูรายละเอียด" button (high contrast)
2. Circular badge system (top-left positioning)
3. Large, bold pricing (32px, red color)
4. Installment info for expensive tours

NEXT STEPS:
1. Implement EnhancedTourCard component (Example 1)
2. Add TourBadges system (Example 2)
3. Test on mobile devices (ensure 44px targets)
4. Run accessibility audit (color contrast)
5. Re-run this skill to verify score ≥8/10
```

## Testing Checklist

Before marking as complete, verify:

- [ ] Run analysis on current tour cards
- [ ] Score is accurate and justified
- [ ] All critical issues identified
- [ ] Code examples are copy-paste ready
- [ ] Examples follow Next.js 15 App Router
- [ ] Examples use Tailwind CSS (no inline styles)
- [ ] Mobile responsive patterns included
- [ ] Accessibility requirements met
- [ ] tourkrub.co comparison is accurate
- [ ] Recommendations are actionable

## Version
**v1.0.0** - Initial release
**Last Updated:** 2026-01-18
