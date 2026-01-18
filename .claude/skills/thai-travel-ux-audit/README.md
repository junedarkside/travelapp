# Thai Travel UX Audit Skill

Evaluates travel booking interfaces against Thai market requirements.

## Usage

```bash
/thai-ux-audit [file-path]
```

## What It Checks

### Critical Components
- **LINE Integration** - Contact buttons, floating widgets, mobile bars
- **Buddhist Calendar** - Date formatting, year conversion (พ.ศ.)
- **Payment Methods** - PromptPay, bank transfer, installments
- **Thai Typography** - Font size (16px+), line height (1.625+)
- **Cultural Fit** - Polite language, festival packages, group bookings

### Output
- Thai UX Score (0-10)
- Detailed findings for each category
- Prioritized recommendations (CRITICAL → MEDIUM)
- Production-ready code examples
- Thai market alignment assessment

## Examples Included

### 1. line-integration.jsx
- `LineChatButton` - LINE button component (4 variants)
- `FloatingContactButtons` - Desktop/mobile floating buttons
- `FooterContactSection` - Footer contact display

### 2. buddhist-calendar.js
- `formatThaiDate()` - Format dates in Buddhist Era
- `formatThaiDateRange()` - Format date ranges
- `toBuddhistYear()` - Convert Gregorian to Buddhist year
- `getFestivalName()` - Detect Thai festivals

## Quick Integration

### Add LINE Button to Header
```jsx
import { LineChatButton } from '@/components/contact/LineChatButton';

<LineChatButton lineId="@yourlineaccount" variant="header" />
```

### Add Floating Contact Buttons
```jsx
import { FloatingContactButtons } from '@/components/contact/LineChatButton';

// In app/layout.js
<FloatingContactButtons lineId="@yourlineaccount" phoneNumber="02-XXX-XXXX" />
```

### Format Dates in Buddhist Calendar
```javascript
import { formatThaiDate } from '@/lib/thai-date';

const thaiDate = formatThaiDate(new Date('2025-02-15'), { short: true });
// "15 ก.พ. 2568"
```

## Common Fixes

### Missing LINE Integration
**Impact:** CRITICAL - Lose 80%+ of Thai customer inquiries

**Fix:**
1. Add `LineChatButton` to header
2. Add `FloatingContactButtons` to layout
3. Add LINE section to footer

### Gregorian Dates
**Impact:** CRITICAL - Confusing for Thai users

**Fix:**
1. Create `lib/thai-date.js`
2. Use `formatThaiDate()` for all user-facing dates
3. Update calendar components to show Buddhist years

### No PromptPay
**Impact:** HIGH - Missing most popular payment method

**Fix:**
1. Add PromptPay option to payment methods
2. Implement QR code generation
3. Show PromptPay as primary option

## Thai Market Standards

### LINE Integration Points
- Header (desktop)
- Footer (prominent section)
- Floating button (bottom-right desktop)
- Fixed bar (bottom mobile)
- Tour detail pages (sticky contact)

### Date Format
- ✅ "15 ก.พ. 2568" (Buddhist calendar)
- ❌ "Feb 15, 2025" (English/Gregorian)
- ❌ "2025-02-15" (ISO format)

### Payment Method Order
1. PromptPay (most popular)
2. Bank Transfer
3. Credit Card
4. Installments (0% interest badge)

### Typography Minimums
- Body text: 16px
- Line height: 1.625
- Font: Noto Sans Thai or equivalent
- No tight letter-spacing

## Version
v1.0.0 - 2026-01-18
