# Quick Start Guide - TravelApp Skills

Get started with the 6 TravelApp analysis skills in 5 minutes.

## Installation

No installation needed - skills are ready to use!

## The 6 Skills

### 1️⃣ Tour Card Design
**Command:** `/analyze-tour-cards [file]`
**Use for:** Tour listing pages, tour card components

```bash
/analyze-tour-cards app/tours/page.js
```

**What it checks:**
- ✅ Image aspect ratio (4:3)
- ✅ Price size and color (≥24px, bold, red)
- ✅ Badges (promotion, new, limited)
- ✅ CTA buttons present
- ✅ Mobile touch targets (≥44px)

**Quick fix:** Copy `EnhancedTourCard` from `.claude/skills/tour-card-design/examples/`

---

### 2️⃣ Destination Discovery
**Command:** `/analyze-destination-layout [file]`
**Use for:** Homepage, hero sections, destination grids

```bash
/analyze-destination-layout app/page.js
```

**What it checks:**
- ✅ Hero image quality
- ✅ Gradient overlay for text
- ✅ Destination count (6-8 optimal)
- ✅ Grid layout (3 columns desktop)
- ✅ CTAs present

**Quick fix:** Use `HeroSection` and `DestinationGrid` components

---

### 3️⃣ Thai Travel UX Audit
**Command:** `/audit-thai-travel-ux [file]`
**Use for:** Thai market compliance checks

```bash
/audit-thai-travel-ux
```

**What it checks:**
- ⚠️ LINE integration (CRITICAL)
- ⚠️ Buddhist calendar (all dates)
- ✅ Payment methods (PromptPay, bank)
- ✅ Thai typography (≥16px)
- ✅ Group booking options

**Quick fix:** Add `LineChatButton` and `FloatingContactButtons`

---

### 4️⃣ Tour Detail Layout
**Command:** `/analyze-tour-detail [file]`
**Use for:** Tour detail pages, product pages

```bash
/analyze-tour-detail app/tours/[slug]/page.js
```

**What it checks:**
- ✅ Hero gallery (4-6 images)
- ✅ Itinerary sections
- ✅ Pricing table
- ✅ Sticky booking widget
- ✅ Related tours

**Quick fix:** Use `ImageGallery` component for hero

---

### 5️⃣ Pricing Table Design
**Command:** `/analyze-pricing-table [file]`
**Use for:** Pricing displays, availability tables

```bash
/analyze-pricing-table components/PricingTable.jsx
```

**What it checks:**
- ✅ Buddhist calendar dates
- ✅ Color-coded availability
- ✅ Mobile card layout
- ✅ Booking CTAs per date
- ✅ Installment pricing

**Quick fix:** Use `ResponsivePricingTable` from skill.md

---

### 6️⃣ Image Optimization
**Command:** `/analyze-tour-images [file]`
**Use for:** Image performance, Core Web Vitals

```bash
/analyze-tour-images components/TourCard.jsx
```

**What it checks:**
- ✅ Uses next/image (not <img>)
- ✅ Aspect ratios defined
- ✅ Lazy loading enabled
- ✅ Priority loading for hero
- ✅ Alt text present

**Quick fix:** Replace `<img>` with `OptimizedImage` wrapper

---

## Typical Workflow

### Scenario: Building a new tour listing page

#### Step 1: Check Current State
```bash
/analyze-tour-cards app/tours/page.js
```

**Output:**
```
Score: 5/10

CRITICAL:
- Missing CTA buttons
- No promotion badges

HIGH:
- Price too small (18px, should be ≥24px)
- No hover effects

MEDIUM:
- Add loading skeletons
```

#### Step 2: Use Code Examples
```bash
# Copy the enhanced tour card
cp .claude/skills/tour-card-design/examples/enhanced-tour-card.jsx \
   components/tours/EnhancedTourCard.jsx

# Copy the badge system
cp .claude/skills/tour-card-design/examples/badge-system.jsx \
   components/tours/TourBadges.jsx
```

#### Step 3: Verify Improvements
```bash
/analyze-tour-cards components/tours/EnhancedTourCard.jsx
```

**Output:**
```
Score: 9/10

✅ All CRITICAL issues resolved
✅ All HIGH issues resolved
⚠️ 1 MEDIUM issue remaining (loading skeletons)
```

#### Step 4: Deploy
Your tour cards now match Thai market standards! 🎉

---

## Common Commands

### Pre-Development Checks
```bash
# Check homepage before building
/analyze-destination-layout app/page.js

# Check Thai UX compliance
/audit-thai-travel-ux
```

### During Development
```bash
# Verify tour cards
/analyze-tour-cards components/tours/TourCard.jsx

# Check images
/analyze-tour-images components/tours/TourCard.jsx
```

### Pre-Launch Checks
```bash
# Run all relevant skills
/analyze-tour-cards app/tours/page.js
/analyze-destination-layout app/page.js
/audit-thai-travel-ux
/analyze-tour-detail app/tours/[slug]/page.js
/analyze-pricing-table components/PricingTable.jsx
/analyze-tour-images components/
```

---

## Understanding Skill Output

### Design Score
- **9-10:** Excellent - Matches tourkrub.co standards
- **7-8:** Good - Minor improvements needed
- **5-6:** Fair - Important issues to address
- **1-4:** Poor - Major redesign required

### Priority Levels
- **CRITICAL 🔴** - Fix immediately (blocking conversion)
- **HIGH 🟡** - Fix this week (user experience impact)
- **MEDIUM 🟢** - Next sprint (nice-to-have)

### Example Report
```
=== TOUR CARD DESIGN ANALYSIS ===

File: app/tours/page.js
Score: 6/10

FINDINGS:
✅ Image aspect ratio: 4:3
⚠️ Price font size: 18px (should be ≥24px)
❌ No CTA button
❌ No badges

CRITICAL:
1. Add CTA button
   Code: See Example 1, lines 120-125

HIGH:
1. Increase price size to 28-32px
2. Add badge system

MEDIUM:
1. Add hover effects

NEXT STEPS:
1. Copy EnhancedTourCard component
2. Test on mobile
3. Re-run skill to verify ≥7/10
```

---

## Quick Fixes Reference

### Missing LINE Integration (CRITICAL)
```jsx
// Copy from: .claude/skills/thai-travel-ux-audit/examples/line-integration.jsx
import { LineChatButton } from '@/components/LineChatButton';

<LineChatButton lineId="@yourtravelapp" />
```

### Wrong Date Format
```javascript
// Copy from: .claude/skills/thai-travel-ux-audit/examples/buddhist-calendar.js
import { formatThaiDate } from '@/lib/buddhist-calendar';

formatThaiDate('2025-02-15')  // "15 กุมภาพันธ์ 2568"
```

### Poor Image Performance
```jsx
// Copy from: .claude/skills/image-optimization/examples/optimized-image.jsx
import { TourCardImage } from '@/components/OptimizedImage';

<TourCardImage src={tour.image} alt={tour.name} />
```

### Missing Tour Card Badges
```jsx
// Copy from: .claude/skills/tour-card-design/examples/badge-system.jsx
import { TourBadges } from '@/components/tours/TourBadges';

<TourBadges.Promotion />
<TourBadges.Limited seats={3} />
```

---

## Skill Cheat Sheet

| Need to... | Use Skill | Look For |
|------------|-----------|----------|
| Fix tour card layout | `/analyze-tour-cards` | Price size, badges, CTAs |
| Improve homepage | `/analyze-destination-layout` | Hero, destination grid |
| Add LINE support | `/audit-thai-travel-ux` | LINE integration, Buddhist calendar |
| Build tour detail | `/analyze-tour-detail` | Gallery, itinerary, booking widget |
| Show pricing | `/analyze-pricing-table` | Color coding, mobile layout |
| Optimize images | `/analyze-tour-images` | next/image, lazy loading |

---

## Where to Find Code

### Component Examples
All production-ready components are in `.claude/skills/[skill-name]/examples/`

```bash
# Tour cards
.claude/skills/tour-card-design/examples/enhanced-tour-card.jsx
.claude/skills/tour-card-design/examples/badge-system.jsx

# LINE integration
.claude/skills/thai-travel-ux-audit/examples/line-integration.jsx
.claude/skills/thai-travel-ux-audit/examples/buddhist-calendar.js

# Image optimization
.claude/skills/image-optimization/examples/optimized-image.jsx

# Tour detail gallery
.claude/skills/tour-detail-layout/examples/image-gallery.jsx
```

### Copy-Paste Ready
All examples are:
- ✅ Next.js 15 compatible
- ✅ Tailwind CSS styled
- ✅ Mobile responsive
- ✅ Thai language ready
- ✅ Accessible (WCAG 2.1 AA)

---

## Getting Help

### Read the Skill Documentation
```bash
# Full skill details
cat .claude/skills/[skill-name]/skill.md

# Quick reference
cat .claude/skills/[skill-name]/README.md
```

### Common Issues

**Q: Skill says score is low but I don't understand why?**
A: Check the CRITICAL section - those are the main issues. Fix them first.

**Q: Code examples don't work in my project?**
A: Make sure you have shadcn/ui components installed:
```bash
npx shadcn@latest add button card badge input
```

**Q: How do I know which skill to use?**
A: Check the "Need to..." table above, or read `.claude/skills/README.md`

**Q: Can I modify the code examples?**
A: Yes! They're templates - customize for your needs while keeping core patterns.

---

## Pro Tips

### 1. Run Skills Early
Don't wait until the end - run skills during development to catch issues early.

### 2. Aim for 7+
A score of 7/10 or higher means you're aligned with Thai market standards.

### 3. Fix CRITICAL First
Always address CRITICAL issues before moving to HIGH or MEDIUM.

### 4. Copy-Paste is OK
The code examples are production-ready - no need to rewrite from scratch.

### 5. Combine Skills
Use multiple skills together:
```bash
/analyze-tour-cards app/tours/page.js
/audit-thai-travel-ux app/tours/page.js
/analyze-tour-images app/tours/page.js
```

### 6. Re-Run After Fixes
Always verify your changes improved the score.

---

## Next Steps

1. **Read the main README**
   ```bash
   cat .claude/skills/README.md
   ```

2. **Try a skill**
   ```bash
   /analyze-tour-cards app/tours/page.js
   ```

3. **Copy a component**
   ```bash
   cp .claude/skills/tour-card-design/examples/enhanced-tour-card.jsx \
      components/tours/
   ```

4. **Verify improvements**
   ```bash
   /analyze-tour-cards components/tours/enhanced-tour-card.jsx
   ```

---

## Resources

- **Full Documentation:** `.claude/skills/README.md`
- **Project Guide:** `claude.md`
- **Implementation Summary:** `SKILLS_IMPLEMENTATION_SUMMARY.md`
- **tourkrub.co:** Thai travel market reference

---

**Last Updated:** 2026-01-18
**Need Help?** Read the skill documentation or project guide
