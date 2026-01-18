# TravelApp Skills Library

A collection of specialized analysis skills for the TravelApp project, focused on Thai travel market best practices.

## Available Skills

### 1. Tour Card Design
**Invoke:** `/analyze-tour-cards [file-path]`

Evaluates tour card layouts for Thai travel market standards.

**What it checks:**
- Visual hierarchy (image, price, title)
- Badge system (promotion, new, limited)
- Pricing display (size, formatting, installments)
- CTA buttons (size, color, placement)
- Mobile optimization (touch targets, responsive)

**Key outputs:**
- Design score (0-10)
- Component-specific recommendations
- Production-ready tour card components

---

### 2. Destination Discovery
**Invoke:** `/analyze-destinations [file-path]`

Analyzes destination browsing and discovery features.

**What it checks:**
- Homepage destination sections
- Search and filter implementations
- Category organization
- Navigation patterns

---

### 3. Thai Travel UX Audit
**Invoke:** `/thai-ux-audit [file-path]`

Evaluates Thai market-specific UX requirements.

**What it checks:**
- LINE integration (header, footer, floating buttons)
- Buddhist calendar support (date formatting, year conversion)
- Payment methods (PromptPay, bank transfer, installments)
- Thai typography (font size, line height, readability)
- Cultural considerations (polite language, festivals, group bookings)

**Key outputs:**
- Thai UX score (0-10)
- LINE integration components
- Buddhist calendar utilities
- Payment method displays

**Critical for:**
- Contact method implementation
- Date/time displays
- Payment flows
- Market readiness review

---

### 4. Tour Detail Layout
**Invoke:** `/analyze-tour-detail [file-path]`

Evaluates tour detail page structure and conversion optimization.

**What it checks:**
- Hero image gallery (carousel, lightbox, thumbnails)
- Itinerary display (accordion, timeline, icons)
- Pricing table (dates, availability, color coding)
- Booking widget (sticky sidebar, mobile bar)
- Reviews and social proof
- Related tours recommendations

**Key outputs:**
- Design score (0-10)
- Image gallery component (with lightbox)
- Sticky booking widget
- Accordion itinerary layout

**Critical for:**
- Tour detail pages
- Booking conversion
- Mobile experience
- Image galleries

---

### 5. Pricing Table Design
**Invoke:** `/analyze-pricing-table [file-path]`

Evaluates pricing table implementations for booking optimization.

**What it checks:**
- Buddhist calendar date formatting
- Color-coded availability (green/yellow/red)
- Price display (size, formatting, installments)
- Mobile layout (cards vs. tables)
- Booking CTAs (buttons, disabled states)

**Key outputs:**
- Design score (0-10)
- Responsive pricing table component
- Availability color system
- Mobile card layout

**Critical for:**
- Travel date displays
- Availability indicators
- Mobile booking flow
- Conversion optimization

---

### 6. Image Optimization
**Invoke:** `/analyze-images [file-path]`

Evaluates image implementations for Next.js 15 performance.

**What it checks:**
- next/image usage (no <img> tags)
- Aspect ratios (prevent layout shift)
- sizes attribute (responsive images)
- Priority loading (above-fold optimization)
- Quality settings (balance size vs. quality)
- Core Web Vitals (LCP, CLS)

**Key outputs:**
- Performance score (0-10)
- Optimized image wrapper components
- Core Web Vitals impact analysis
- Bandwidth savings estimate

**Critical for:**
- Page performance (LCP <2.5s)
- Layout stability (CLS <0.1)
- Mobile data usage
- SEO rankings

---

## Quick Start

### Run a Skill
```bash
# From Claude Code terminal
/analyze-tour-cards app/tours/page.js
/thai-ux-audit app/tours/[slug]/page.js
/analyze-pricing-table components/tours/PricingTable.jsx
/analyze-images app/page.js
```

### What You Get
Each skill provides:
1. **Score (0-10)** - Overall quality assessment
2. **Detailed findings** - Component-by-component analysis
3. **Prioritized recommendations:**
   - CRITICAL (fix immediately)
   - HIGH (fix this week)
   - MEDIUM (next sprint)
4. **Production-ready code examples**
5. **Market comparison** - vs. tourkrub.co patterns

### Example Output
```
=== THAI TRAVEL UX AUDIT ===

THAI UX SCORE: 4/10

FINDINGS:
❌ LINE Integration: Not implemented
❌ Buddhist Calendar: Using Gregorian dates
⚠️  Payment Methods: PromptPay missing
✅ Thai Typography: Correct

CRITICAL (Fix Immediately):
1. Add LINE integration (all touchpoints)
   Impact: Losing 80%+ of customer inquiries
   Code: See examples/line-integration.jsx

2. Convert to Buddhist calendar
   Impact: User confusion, unprofessional
   Code: See examples/buddhist-calendar.js
```

---

## Skill Components

### Each Skill Includes

#### skill.md
- Invoke command
- Purpose and use cases
- Analysis criteria (checkboxes)
- tourkrub.co pattern reference
- 2-3 code examples (production-ready)
- Best practices
- Common issues
- Example report

#### examples/ (where applicable)
- Production-ready components
- Copy-paste ready code
- Next.js 15 App Router compatible
- Tailwind CSS styling
- Thai language support
- Mobile-first responsive

#### README.md
- Quick reference
- Common fixes
- Usage examples
- Testing checklists

---

## Design Philosophy

All skills follow Thai travel market standards:

### Thai Market Requirements
- LINE Official Account integration (critical)
- Buddhist calendar dates (พ.ศ.)
- PromptPay payment method
- Thai typography (16px+, line-height 1.625)
- Polite language (ครับ/ค่ะ)
- Festival awareness (Songkran, New Year)
- Group booking emphasis

### Technical Standards
- Next.js 15 App Router
- Tailwind CSS (no inline styles)
- Server Components by default
- 'use client' only when needed
- Components < 200 lines
- No over-engineering

### Performance Targets
- LCP < 2.5s (Largest Contentful Paint)
- CLS < 0.1 (Cumulative Layout Shift)
- FID < 100ms (First Input Delay)
- Lighthouse score > 90

---

## Best Practices

### When to Use Skills

**Before Development:**
- Review existing patterns (tour cards, pricing tables)
- Establish baseline scores
- Identify critical gaps

**During Development:**
- Validate new components
- Ensure market compliance
- Check performance impact

**Before Launch:**
- Comprehensive audit (all skills)
- Fix critical issues (score 8+/10)
- Verify Core Web Vitals

### Skill Combinations

**New Tour Page:**
1. `/analyze-tour-detail` - Layout structure
2. `/analyze-images` - Performance
3. `/thai-ux-audit` - Market readiness
4. `/analyze-pricing-table` - Booking flow

**Tour Listing Page:**
1. `/analyze-tour-cards` - Card design
2. `/analyze-images` - Image optimization
3. `/thai-ux-audit` - LINE/Buddhist calendar

**Homepage:**
1. `/analyze-destinations` - Discovery features
2. `/analyze-images` - Hero optimization
3. `/thai-ux-audit` - Contact methods

---

## Component Library

### Production-Ready Components

Each skill provides copy-paste ready components:

**Thai UX Audit:**
- `LineChatButton` - LINE Official Account button
- `FloatingContactButtons` - Desktop/mobile floating widgets
- `formatThaiDate()` - Buddhist calendar formatter
- `PaymentMethods` - PromptPay, bank, card display

**Tour Detail Layout:**
- `ImageGallery` - Hero carousel with lightbox
- `BookingWidget` - Sticky sidebar with CTAs
- `TourItinerary` - Accordion layout with icons

**Pricing Table:**
- `PricingTable` - Responsive table/cards
- `getAvailabilityStatus()` - Color coding utility
- `AvailabilityDots` - Visual indicators

**Image Optimization:**
- `OptimizedImage` - Wrapper with best practices
- `TourCardImage` - Specialized for tour cards
- `HeroImage` - Specialized for hero sections

**Tour Card Design:**
- `EnhancedTourCard` - Complete tour card
- `TourBadges` - Badge system components
- `WishlistButton` - Save functionality

---

## Version History

**v1.0.0** - 2026-01-18
- Initial release of 6 skills
- Tour Card Design
- Destination Discovery
- Thai Travel UX Audit
- Tour Detail Layout
- Pricing Table Design
- Image Optimization

---

## Support

For questions or issues:
1. Check skill README.md for quick fixes
2. Review code examples in skill.md
3. Run skill on specific file for detailed report
4. Reference CLAUDE.md for project standards

---

## Future Skills (Planned)

- `/analyze-mobile-filters` - Filter UX on mobile
- `/analyze-search` - Search functionality
- `/analyze-booking-flow` - Multi-step booking
- `/analyze-auth` - Login/registration UX
- `/analyze-accessibility` - WCAG compliance
- `/analyze-seo` - SEO optimization

---

**Last Updated:** 2026-01-18
**Project:** TravelApp - Thai Market Travel Agent Website
