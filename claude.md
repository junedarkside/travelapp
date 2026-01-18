# TravelApp - Thai Market Travel Agent Website

> **Quick Links:** [Design System](#design-system) | [Components](#component-library) | [Critical Fixes](#critical-ux-fixes) | [Thai Market UX](#thai-market-ux-requirements)

## Table of Contents

- [Project Overview](#project-overview)
- [Development Policies](#development-policies--constraints)
- [**Claude Code Skills**](#claude-code-skills) ⭐ NEW
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Backend Integration](#backend-integration)
- [Design System](#design-system)
- [shadcn/ui Migration](#shadcnui-component-library)
- [UX Patterns](#ux-design-patterns-for-thai-travel-market)
- [Thai Market UX](#thai-market-ux-requirements)
- [Component Library](#component-library)
- [Page Templates](#page-templates)
- [Critical UX Fixes](#critical-ux-fixes-required)
- [Performance & Accessibility](#performance--accessibility)
- [Development Workflow](#development-workflow)

---

## Claude Code Skills

The TravelApp project includes **6 specialized analysis skills** that automatically evaluate design patterns, suggest improvements, and generate production-ready code based on tourkrub.co best practices.

### Available Skills

| Skill | Command | Purpose |
|-------|---------|---------|
| **Tour Card Design** | `/analyze-tour-cards [file]` | Evaluates tour card layouts, pricing prominence, badges, CTAs |
| **Destination Discovery** | `/analyze-destination-layout [file]` | Analyzes homepage hero sections and destination browsing |
| **Thai Travel UX Audit** | `/audit-thai-travel-ux [file]` | Checks LINE integration, Buddhist calendar, payment methods |
| **Tour Detail Layout** | `/analyze-tour-detail [file]` | Reviews tour detail pages, galleries, itineraries, booking widgets |
| **Pricing Table Design** | `/analyze-pricing-table [file]` | Optimizes pricing displays, availability colors, mobile layouts |
| **Image Optimization** | `/analyze-tour-images [file]` | Ensures next/image usage, aspect ratios, lazy loading |

### Quick Usage

```bash
# Analyze tour cards before launch
/analyze-tour-cards app/tours/page.js

# Audit Thai UX compliance
/audit-thai-travel-ux

# Check tour detail page completeness
/analyze-tour-detail app/tours/[slug]/page.js
```

### What Each Skill Provides

1. **Design Score** (1-10) - Overall quality assessment
2. **Priority-Ordered Fixes** - CRITICAL/HIGH/MEDIUM recommendations
3. **Production-Ready Code** - Copy-paste examples using Next.js 15 + Tailwind
4. **tourkrub.co Comparison** - Alignment with Thai market standards
5. **Best Practices Guide** - Industry-specific guidelines

### Skill Locations

All skills are located in `.claude/skills/`:

```
.claude/skills/
├── tour-card-design/
│   ├── skill.md
│   ├── examples/enhanced-tour-card.jsx
│   ├── examples/badge-system.jsx
│   └── README.md
├── destination-discovery/
│   ├── skill.md
│   ├── examples/ (hero, destination grid, popular tours)
│   └── README.md
├── thai-travel-ux-audit/
│   ├── skill.md
│   ├── examples/line-integration.jsx
│   ├── examples/buddhist-calendar.js
│   └── README.md
├── tour-detail-layout/
│   ├── skill.md
│   ├── examples/image-gallery.jsx
│   └── README.md
├── pricing-table-design/
│   ├── skill.md
│   └── README.md
└── image-optimization/
    ├── skill.md
    ├── examples/optimized-image.jsx
    └── README.md
```

### When to Use Skills

**Pre-Development:**
- Run skill before building new features
- Use code examples as starting templates
- Follow best practices from skill guidelines

**Code Review:**
- Run skill on completed features
- Verify design score ≥7/10
- Address CRITICAL issues before merging

**Refactoring:**
- Identify improvement opportunities
- Use recommendations for systematic fixes
- Re-run to verify improvements

**Onboarding:**
- New team members reference for patterns
- Examples to follow and learn from
- Standards to maintain consistency

### Example Workflow

```bash
# 1. Before building tour cards
/analyze-tour-cards components/tours/TourCard.jsx
# Returns: Score 5/10, missing badges and prominent CTAs

# 2. Use provided code examples
# Copy EnhancedTourCard component from skill examples

# 3. Verify improvements
/analyze-tour-cards components/tours/TourCard.jsx
# Returns: Score 9/10, all critical issues resolved
```

### Integration with Development Workflow

These skills integrate with the [Design Review Checklist](#design-review-checklist):

Before completing any feature:
- [ ] Run relevant skill analysis
- [ ] Address all CRITICAL issues
- [ ] Implement HIGH priority recommendations
- [ ] Verify design score ≥7/10

---

## Project Overview

A Next.js-based travel booking platform targeting the Thai market. Users can browse tour packages, filter by preferences, and book travel experiences.

**Tech Stack:**
- **Frontend:** Next.js 15.1.0 (App Router), Tailwind CSS v3.4.1
- **Backend:** Django REST Framework (`../backend`)
- **UI Components:** shadcn/ui (migrating) + Material-UI v6.2.0 (current)
- **Language:** Thai (Buddhist calendar support)

**Current Status:**
- ✅ Homepage, tours listing, responsive design, Thai language, filter UI
- 🔄 shadcn/ui integration, backend filter connection
- 📋 Authentication, booking flow, payment, search

---

## Development Policies & Constraints

### Core Principles
1. **No Over-Engineering** - Build only what's needed
2. **Keep It Simple** - Straightforward solutions over complex architectures
3. **Reuse Existing Code** - Don't duplicate functionality
4. **Small, Focused Components** - Break features into composable pieces
5. **Clear Separation of Concerns** - Maintain clean data flow
6. **Validate Before Committing** - Always recheck syntax
7. **No Breaking Changes** - New features must not break existing ones
8. **Optimize Performance** - Server Components, lazy loading, code splitting

### Code Quality
- Single-purpose, composable components
- Server Components by default (`'use client'` only when needed)
- JSDoc comments for IDE support
- Next.js App Router conventions
- Components < 200 lines (extract utilities for complex logic)

---

## Project Structure

```
travelapp/                        # Frontend (Next.js)
├── app/
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Homepage
│   ├── tours/page.js             # Tours listing
│   └── blog/page.js              # Blog page
├── components/
│   ├── main-header.js, main-nav.js, main-footer.js
│   ├── UI/                       # Reusable UI (Slider, Checkbox, etc.)
│   ├── package-tours/            # FrontPackage, TourFileter
│   ├── tourData/                 # TravelDateGrid (Thai calendar)
│   ├── tour-data/data.js         # Static tour data
│   └── utils/currency.js         # Number formatting
├── public/                       # Static assets
├── tailwind.config.mjs
├── next.config.mjs
└── .env.local

../backend/                       # Django REST Framework
├── Core/, tours/, Accounts/, wholesale/
```

---

## Key Features

**Implemented:** Homepage carousel, tours listing, responsive design, Thai language, filter UI (not connected), tour cards

**Planned:** shadcn/ui migration, backend filters, auth, booking, payment, search

---

## Backend Integration

### API Configuration
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

### Tours API Endpoint
```
GET /tours/
```

**Response:**
```json
{
  "count": 10,
  "results": [
    {
      "id": 1,
      "slug": "tour-slug",
      "name": "Tour Name",
      "price": 10000.00,
      "duration": "3 days 2 nights",
      "hotel_stars": 4,
      "image": "https://...",
      "airline": { "name": "Thai Airways", "logo": "..." },
      "countries": [{ "name": "Japan" }],
      "travel_dates": [
        { "date_start": "2025-02-15", "availability": 5, "rate": 10000.00 }
      ]
    }
  ]
}
```

### Data Fetching Pattern (Server Component)
```javascript
// app/tours/page.js
import axios from 'axios';

export default async function ToursPage() {
  const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/tours/`);
  const tours = response.data.results;
  return <ToursList tours={tours} />;
}
```

---

## Design System

### Color Palette

**Primary (Brand)**
```css
orange-500: #f97316  /* Primary CTAs, brand */
orange-400: #fb923c  /* Hover states */
orange-600: #ea580c  /* Active states */
```

**Semantic**
```css
green-500: #22c55e   /* Success, availability */
yellow-500: #eab308  /* Warning, limited seats */
red-500: #ef4444     /* Error, sold out */
blue-500: #3b82f6    /* Info, tips */
```

**Thai Market Specific**
```css
gold-500: #eab308    /* Premium, VIP badges */
rose-500: #f43f5e    /* Special occasions */
purple-500: #a855f7  /* Luxury tours */
```

**Neutrals**
```css
gray-50 to gray-900  /* Backgrounds, text, borders */
```

**Contrast Compliance (WCAG 2.1 AA)**
- Text (normal): 4.5:1 minimum
- Text (large 18px+): 3:1 minimum
- UI components: 3:1 minimum

### Typography

**Font:** Noto Sans Thai (100-900 weights)

**Scale**
```css
text-4xl: 36px / 1.2  /* h1 */
text-3xl: 30px / 1.3  /* h2 */
text-2xl: 24px / 1.4  /* h3 */
text-xl:  20px / 1.5  /* h4 */
text-base: 16px / 1.625  /* Body (Thai needs extra line height) */
text-sm:   14px / 1.6    /* Secondary */
text-xs:   12px / 1.5    /* Captions */
```

**Thai Language Requirements:**
- Minimum body text: 16px
- Line height: 1.625 (leading-relaxed)
- Never use tight tracking

**Usage Example**
```jsx
<h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-loose">
  ทัวร์ญี่ปุ่น โตเกียว โอซาก้า
</h1>
```

### Spacing

**Base unit: 4px (0.25rem)**
```css
gap-2: 8px    /* Tight (icon + text) */
gap-4: 16px   /* Default */
gap-6: 24px   /* Comfortable */
gap-8: 32px   /* Section spacing */
gap-12: 48px  /* Major sections */
```

### Border Radius
```css
rounded-md: 6px      /* Cards, containers */
rounded-lg: 8px      /* Large cards */
rounded-full: 9999px /* Circles, pills */
```

### Shadows
```css
shadow:    /* Default cards */
shadow-md: /* Raised cards */
shadow-lg: /* Hover, modals */
shadow-xl: /* Dropdowns */
```

### Component Sizing

**Touch Targets (Mobile)**
- Minimum: 44x44px (iOS/Android standard)
- Buttons: `min-h-11` (44px)
- Icon buttons: `w-11 h-11`

**Card Aspect Ratios**
```jsx
<div className="aspect-[4/3]">    {/* Tour cards */}
<div className="aspect-square">   {/* Destinations */}
<div className="aspect-[16/9]">   {/* Hero images */}
```

---

## shadcn/ui Component Library

### Why shadcn/ui Over Material-UI

**Benefits:**
- **89% smaller bundle** (~420KB savings)
- Full Tailwind integration (no Emotion.js)
- Copy-paste philosophy (own the code)
- Headless UI with Radix primitives
- Better TypeScript support
- Next.js 15 optimized

### Installation

```bash
# Initialize (run once)
npx shadcn@latest init

# Install components
npx shadcn@latest add button card badge input select checkbox slider sheet dialog label

# Install icons
npm install lucide-react
```

### Key Component Migrations

**1. Slider (Price Range)**
```jsx
// Before (MUI)
import { Slider } from '@mui/material';
<Slider value={price} onChange={handleChange} min={0} max={100000} />

// After (shadcn/ui)
import { Slider } from '@/components/ui/slider';
<Slider value={[min, max]} onValueChange={setPriceRange} min={0} max={100000} />
```

**2. Checkbox**
```jsx
// After (shadcn/ui)
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

<div className="flex items-center space-x-2">
  <Checkbox id="airline" checked={checked} onCheckedChange={setChecked} />
  <Label htmlFor="airline">Thai Airways</Label>
</div>
```

**3. Custom Rating Component** (Replace MUI Rating)
```jsx
// components/ui/rating.jsx
import { Star } from 'lucide-react';

export function Rating({ value = 0, max = 5, showValue = false, size = 16 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.floor(value);
        const partial = i === Math.floor(value) && value % 1 !== 0;
        return (
          <div key={i} className="relative">
            <Star size={size} className={filled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
            {partial && (
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${(value % 1) * 100}%` }}>
                <Star size={size} className="fill-yellow-400 text-yellow-400" />
              </div>
            )}
          </div>
        );
      })}
      {showValue && <span className="text-sm text-gray-600 ml-1">({value.toFixed(1)})</span>}
    </div>
  );
}
```

**4. Mobile Sheet (Critical for Filters)**
```jsx
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

<Sheet>
  <SheetTrigger asChild>
    <Button className="md:hidden">ตัวกรอง</Button>
  </SheetTrigger>
  <SheetContent side="bottom" className="h-[85vh]">
    {/* Filter content */}
  </SheetContent>
</Sheet>
```

### Utility Helper
```javascript
// lib/utils.js
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

---

## UX Design Patterns for Thai Travel Market

### Visual Hierarchy

**1. Image-First Discovery**
```jsx
<div className="relative aspect-[4/3] overflow-hidden rounded-lg">
  <Image src={tour.image} fill className="object-cover hover:scale-105 transition" />
  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
  <Badge className="absolute top-4 left-4 bg-red-500">ใหม่</Badge>
</div>
```

**2. Prominent Pricing**
```jsx
<div className="flex flex-col">
  <span className="text-xs text-gray-500">ราคาเริ่มต้น</span>
  <div className="flex items-baseline gap-1">
    <span className="text-3xl font-bold text-orange-600">
      ฿{price.toLocaleString('th-TH')}
    </span>
    <span className="text-sm text-gray-500">/ ท่าน</span>
  </div>
  {price > 10000 && (
    <span className="text-xs text-green-600">
      ผ่อน 0% {(price / 6).toLocaleString('th-TH')} ฿/ด.
    </span>
  )}
</div>
```

**3. Clear CTAs**
- Primary: "จองเลย" (Book Now) - orange, prominent
- Secondary: "ดูรายละเอียด" (Details) - outline
- Minimum: 44x44px on mobile

**4. Badge System**
```jsx
<Badge className="bg-red-500">ใหม่</Badge>           {/* New */}
<Badge className="bg-orange-500">โปรโมชั่น</Badge>  {/* Hot deal */}
<Badge className="bg-yellow-500">เหลือที่นั่ง 3</Badge> {/* Limited */}
<Badge variant="destructive">เต็มแล้ว</Badge>        {/* Sold out */}
```

### Information Architecture

**Destination-Based Navigation**
```
Home → Japan Tours → Tokyo → Specific Tour
     → Europe Tours → Italy → Specific Tour
```

**Filter Organization**
1. Price Range (slider)
2. Duration (3-4 days, 5-6 days, 7+ days)
3. Airlines (checkboxes)
4. Travel Dates (calendar)
5. Tour Type (group, private, free & easy)
6. Hotel Stars (3★, 4★, 5★)

### Mobile-First Patterns

**1. Bottom Sheet for Filters** (CRITICAL)
```jsx
<Sheet>
  <SheetTrigger asChild>
    <Button className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <SlidersHorizontal className="mr-2" />
      ตัวกรอง
    </Button>
  </SheetTrigger>
  <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl">
    <TourFileter />
  </SheetContent>
</Sheet>
```

**2. Touch-Friendly Targets**
- All interactive elements: min 44x44px
- Use `size="lg"` for mobile buttons
- Add padding to list items

**3. Fixed CTAs at Bottom**
```jsx
<div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t md:hidden z-50">
  <div className="flex gap-2">
    <Button variant="outline" size="lg" className="flex-1">โทร</Button>
    <Button size="lg" className="flex-[2]">จองเลย</Button>
  </div>
</div>
```

---

## Thai Market UX Requirements

### Essential Integrations (CRITICAL)

**1. LINE Official Account** (Mandatory)
```jsx
// components/ContactButtons.jsx
export function LineChatButton({ lineId = '@travelapp' }) {
  return (
    <Button asChild className="bg-[#06C755] hover:bg-[#05B04B]">
      <a href={`https://line.me/R/ti/p/${lineId}`} target="_blank">
        <LineIcon className="mr-2" />
        แชท LINE
      </a>
    </Button>
  );
}
```

**Placement:**
- Header (desktop top-right)
- Footer (prominent)
- Floating button (bottom-right desktop, bottom-center mobile)
- Tour detail page (sticky)

**2. PromptPay/Bank Transfer**
```jsx
<Card className="p-4">
  <div className="flex items-center gap-3">
    <Image src="/payments/promptpay.svg" width={48} height={48} />
    <div>
      <h4 className="font-medium">พร้อมเพย์</h4>
      <p className="text-sm text-gray-500">โอนผ่าน QR Code</p>
    </div>
  </div>
</Card>
```

### Cultural Considerations

**1. Buddhist Calendar** (Mandatory)
```javascript
// utils/thai-date.js
export function toBuddhistYear(gregorianYear) {
  return gregorianYear + 543;
}

export function formatThaiDate(date) {
  const thaiMonths = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน',
    'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม',
    'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];
  const d = new Date(date);
  return `${d.getDate()} ${thaiMonths[d.getMonth()]} ${toBuddhistYear(d.getFullYear())}`;
}

// Usage: "15 กุมภาพันธ์ 2568" (15 Feb 2025)
```

**2. Festival Packages**
- Songkran (April 13-15): Peak booking
- New Year (Dec 31 - Jan 1): High demand
- Long weekends: Bridge public holidays

```jsx
<Badge className="bg-rose-500">ช่วงสงกรานต์</Badge>
```

**3. Group Booking Emphasis**
```jsx
<div className="grid grid-cols-2 gap-2">
  <Button variant={groupSize === 2 ? 'default' : 'outline'}>2 ท่าน (คู่)</Button>
  <Button variant={groupSize === 4 ? 'default' : 'outline'}>4 ท่าน (ครอบครัว)</Button>
  <Button variant={groupSize === 6 ? 'default' : 'outline'}>6 ท่าน (กลุ่ม)</Button>
</div>
```

**4. Language Tone**
- Use ครับ/ค่ะ politeness particles
- Friendly, helpful tone
- Examples: "จองเลยครับ", "สอบถามเพิ่มเติมได้ที่ LINE ค่ะ"

---

## Component Library

### Enhanced Tour Card

**Key Features:**
- Image with gradient overlay
- Badges (New, Hot Deal, Limited)
- Prominent pricing
- Rating display
- CTA buttons
- Hover effects

**Quick Example:**
```jsx
<Card className="group hover:shadow-xl hover:-translate-y-1 transition">
  <div className="relative aspect-[4/3]">
    <Image src={tour.image} fill className="group-hover:scale-110 transition" />
    <Badge className="absolute top-3 left-3">ใหม่</Badge>
  </div>
  <CardContent className="p-4">
    <h3 className="text-lg font-semibold line-clamp-2">{tour.name}</h3>
    <Rating value={tour.rating} showValue />
  </CardContent>
  <CardFooter className="flex justify-between">
    <div>
      <span className="text-3xl font-bold text-orange-600">
        ฿{tour.price.toLocaleString('th-TH')}
      </span>
    </div>
    <Button>จองเลย</Button>
  </CardFooter>
</Card>
```

### Mobile Filter Sheet

**Critical Fix for Mobile Users**
```jsx
'use client';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function MobileFilterSheet({ filters, onFilterChange, resultsCount }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
          <SlidersHorizontal className="mr-2" />
          ตัวกรอง
          {activeFilterCount > 0 && <Badge className="ml-2">{activeFilterCount}</Badge>}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-2xl">
        <div className="overflow-y-auto h-full pb-28">
          <TourFileter filters={filters} onChange={onFilterChange} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t">
          <Button className="w-full" size="lg">
            ดูผลลัพธ์ ({resultsCount} ทัวร์)
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
```

### Search Component

```jsx
// components/search/GlobalSearch.jsx
import { CommandDialog, CommandInput, CommandList, CommandGroup, CommandItem } from '@/components/ui/command';

export function GlobalSearch() {
  const [open, setOpen] = useState(false);

  // Keyboard shortcut: ⌘K
  useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="ค้นหาทัวร์, ประเทศ, เมือง..." />
      <CommandList>
        <CommandGroup heading="ยอดนิยม">
          <CommandItem>ทัวร์ญี่ปุ่น</CommandItem>
          <CommandItem>ทัวร์ยุโรป</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
```

---

## Page Templates

### Tour Detail Page

**Required Implementation:** `/app/tours/[slug]/page.js`

**Structure:**
1. Hero image gallery
2. Breadcrumb navigation
3. Title, rating, location
4. Highlights section
5. Tabs (Itinerary, Inclusions, Terms)
6. Reviews section
7. Sidebar booking card
8. Similar tours
9. Mobile fixed CTA

**Key Features:**
```jsx
// Booking sidebar (sticky)
<Card className="sticky top-4">
  <CardContent className="p-6">
    <div>
      <span className="text-4xl font-bold text-orange-600">
        ฿{tour.price.toLocaleString('th-TH')}
      </span>
    </div>
    {/* Travel dates selector */}
    <Button size="lg" className="w-full">จองเลย</Button>
    <LineChatButton className="w-full" />
  </CardContent>
</Card>
```

### Search Results Page

**Required:** `/app/search/page.js`

**Features:**
- Search query display
- Filter sidebar (desktop) / sheet (mobile)
- Sort dropdown
- Results grid
- Empty state

---

## Critical UX Fixes Required

### CRITICAL (Fix This Week) ⚠️

**1. Mobile Filter Access** - BLOCKING ISSUE
- **Problem:** Filters hidden on mobile (`hidden md:block`)
- **Impact:** 70%+ Thai mobile users can't filter
- **Solution:** Implement `MobileFilterSheet` component
- **Files:** `app/tours/page.js`, create `components/tours/MobileFilterSheet.jsx`
- **Time:** 2-3 hours

**2. Add CTAs to Tour Cards**
- **Problem:** No booking/inquiry buttons
- **Solution:** Add button group to CardFooter
- **Files:** `app/tours/page.js`
- **Time:** 1 hour

**3. Contact Methods Visibility**
- **Problem:** No LINE contact, phone hidden
- **Impact:** Users can't easily contact (LINE is critical in Thailand)
- **Solution:** Floating contact buttons + update footer
- **Files:** `components/main-footer.js`, `app/layout.js`
- **Time:** 2 hours

**4. Tour Card Visual Hierarchy**
- **Problem:** Price not prominent, text too dense
- **Solution:** Restructure layout, increase spacing
- **Time:** 3 hours

### HIGH (Next 2 Weeks)

5. Implement tour detail pages (`/tours/[slug]/page.js`)
6. Connect filters to backend (state management + API)
7. Add search functionality (command palette + results page)
8. Destination discovery on homepage

### MEDIUM (Month 2)

9. Reviews/ratings system
10. Social sharing features
11. Trust elements (testimonials, certifications)
12. Mobile experience enhancements

---

## Performance & Accessibility

### Performance Best Practices

**1. Image Optimization**
```jsx
// Always use next/image
<Image
  src={tour.image}
  alt={tour.name}
  fill
  sizes="(max-width: 768px) 100vw, 33vw"
  className="object-cover"
  priority={isAboveFold} // Only for hero images
/>
```

**2. Code Splitting**
```javascript
// Dynamic import for heavy components
const MapComponent = dynamic(() => import('@/components/tours/Map'), {
  loading: () => <Skeleton className="h-96" />,
  ssr: false,
});
```

**3. Bundle Size**
- shadcn/ui saves ~420KB vs MUI (89% reduction)
- Tree shake imports: `import { Button } from '@/components/ui/button'`

**4. Loading States**
```jsx
<Suspense fallback={<TourCardSkeleton />}>
  <ToursList />
</Suspense>
```

### Accessibility (WCAG 2.1 AA)

**1. Color Contrast**
- Body text: 4.5:1 minimum
- Large text (18px+): 3:1 minimum
- Test with Chrome DevTools color picker

**2. Keyboard Navigation**
```jsx
<Button className="focus:ring-2 focus:ring-orange-500 focus:ring-offset-2">
  จองเลย
</Button>
```

**3. Screen Reader Support**
```jsx
// Icon-only buttons need labels
<Button variant="ghost" size="icon" aria-label="บันทึกทัวร์">
  <Heart className="h-5 w-5" />
</Button>

// Images need alt text
<Image src={tour.image} alt={`${tour.name} - รูปภาพทัวร์`} />
```

**4. Thai Language Requirements**
- Minimum font size: 16px
- Line height: 1.625 (leading-relaxed)
- Never use tight letter-spacing

---

## Development Workflow

### Setup
```bash
npm install              # Install dependencies
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Run production server
```

### Environment Variables
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

### shadcn/ui Commands
```bash
npx shadcn@latest init                  # Initialize
npx shadcn@latest add button card badge # Add components
```

### Design Review Checklist

Before completing any feature:

- [ ] **Responsive:** Test at 320px, 768px, 1024px
- [ ] **Touch targets:** All buttons ≥ 44x44px
- [ ] **Color contrast:** ≥ 4.5:1 for text
- [ ] **Interactive states:** Hover, focus, active, disabled
- [ ] **Loading states:** Skeleton screens, spinners
- [ ] **Thai language:** All text in Thai, Buddhist calendar, 16px+ font
- [ ] **CTAs visible:** Primary CTAs clearly marked
- [ ] **LINE contact:** Accessible and prominent
- [ ] **Performance:** Images use next/image, lazy load below fold

### Component Development Process

1. Check if shadcn/ui has component → install & customize
2. If not, build with Tailwind utilities
3. Keep < 200 lines (extract utilities if needed)
4. Add JSDoc comments
5. Test responsive, keyboard, screen reader
6. Update this documentation

---

## Troubleshooting

**Backend Connection Failed**
- Verify Django at `http://localhost:8000`
- Check `.env.local` has `NEXT_PUBLIC_API_URL`
- Ensure CORS configured in Django

**Styling Not Applying**
- Verify Tailwind classes
- Clear cache: `rm -rf .next && npm run dev`

**Images Not Loading**
- Add domain to `next.config.mjs` `remotePatterns`
- Use `next/image` not `<img>`

---

## Additional Resources

### Official Docs
- [Next.js 15](https://nextjs.org/docs) | [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com) | [Radix UI](https://www.radix-ui.com)
- [Lucide Icons](https://lucide.dev) | [Django REST](https://www.django-rest-framework.org)

### Tools
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Vercel Analytics](https://vercel.com/analytics)
- [Next.js Bundle Analyzer](https://www.npmjs.com/package/@next/bundle-analyzer)

### Thai Market
- [LINE Developers](https://developers.line.biz/en/)
- [PromptPay](https://www.bot.or.th/Thai/PaymentSystems/StandardPS/Pages/PromptPay.aspx)
- [TAT](https://www.tourismthailand.org/)

---

## Quick Reference

```bash
# Development
npm run dev                           # Start dev server
npm run build                         # Build for production
npm run lint                          # Check for errors

# shadcn/ui
npx shadcn@latest add [component]     # Add component

# Analyze
ANALYZE=true npm run build            # Bundle analysis
```

---

**Version:** 3.0.0 (Optimized)
**Last Updated:** 2026-01-18

**Changelog:**
- v3.0.0: Optimized structure, removed redundancy, improved navigation, streamlined examples
- v2.0.0: Added comprehensive design system, UX patterns, Thai market requirements
- v1.0.0: Initial documentation
