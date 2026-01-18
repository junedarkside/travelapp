# Pricing Table Design Analysis Skill

## Invoke
`/analyze-pricing-table [file-path]`

## Purpose
Evaluates tour pricing table implementations against Thai travel market standards. Analyzes travel date displays, availability indicators, price formatting, color coding systems, and mobile responsiveness to optimize booking conversions.

## When to Use
- Building or refactoring pricing tables
- Reviewing travel date displays
- Implementing availability indicators
- Optimizing booking conversion rates
- Conducting pre-launch pricing UX audits
- Analyzing competitor pricing displays

## Analysis Criteria

### Table Structure
- [ ] Travel dates clearly displayed
- [ ] Buddhist calendar format used
- [ ] Multiple date options shown (5-10 minimum)
- [ ] Price per person clearly stated
- [ ] Availability count visible
- [ ] Booking CTA per row
- [ ] Responsive layout (desktop/mobile)
- [ ] Sorted chronologically

### Date Formatting
- [ ] Buddhist Era years (พ.ศ.)
- [ ] Thai month names used
- [ ] Abbreviated format (e.g., "15 ก.พ. 68")
- [ ] Day of week included (optional)
- [ ] Consistent formatting throughout
- [ ] Date range for multi-day tours
- [ ] Departure time shown (if applicable)

### Price Display
- [ ] Font size ≥18px (readable)
- [ ] Bold weight used
- [ ] Thai Baht symbol (฿) present
- [ ] Comma thousand separators
- [ ] "Starting from" label clear
- [ ] Original price shown if discounted
- [ ] Per person indicator ("/ ท่าน")
- [ ] Group pricing available

### Availability Indicators
- [ ] Color-coded system used
- [ ] Green: 5+ seats available
- [ ] Yellow: 1-4 seats (limited)
- [ ] Red/Gray: Sold out
- [ ] Numeric count shown
- [ ] Visual dots/circles used
- [ ] Clear legend provided
- [ ] Updates in real-time (if dynamic)

### Call-to-Action
- [ ] Book button per row
- [ ] Disabled state for sold out
- [ ] Active state styling
- [ ] Touch-friendly (≥44px height)
- [ ] Clear action text ("จอง")
- [ ] Color matches brand (orange/red)
- [ ] Hover state defined

### Mobile Optimization
- [ ] Stacks to single column
- [ ] Horizontal scroll avoided
- [ ] Font sizes readable (16px+)
- [ ] Touch targets adequate
- [ ] Spacing comfortable
- [ ] Cards instead of table (optional)
- [ ] Simplified layout
- [ ] Fast rendering

### Additional Information
- [ ] Duration displayed
- [ ] Hotel stars shown
- [ ] Airline indicated
- [ ] Meal inclusions noted
- [ ] Special offers badged
- [ ] Installment options shown
- [ ] Group size mentioned
- [ ] Promotion labels clear

### Interaction Patterns
- [ ] Selectable rows
- [ ] Selected state visual
- [ ] Sort options available
- [ ] Filter options (month, price)
- [ ] Load more functionality
- [ ] Sticky header (on scroll)
- [ ] Tooltips for details

## Output Format

### Design Score
**[Score]/10** - Overall pricing table quality

### Findings

**Structure:**
- Layout type: [table/cards/list]
- Date count: [number]
- Mobile layout: [stacked/scrollable/cards]

**Formatting:**
- Date format: [Buddhist/Gregorian]
- Price format: [correct/incorrect]
- Font sizes: [adequate/too small]

**Availability:**
- Color coding: [yes/no]
- Numeric count: [yes/no]
- Legend: [present/missing]

**CTAs:**
- Button type: [per row/single]
- Size: [adequate/too small]
- Disabled state: [yes/no]

### Recommendations

**CRITICAL (Fix Immediately):**
1. [Issue with booking impact]
2. [Issue with booking impact]

**HIGH (Fix This Week):**
1. [Enhancement with benefit]
2. [Enhancement with benefit]

**MEDIUM (Next Sprint):**
1. [Nice-to-have improvement]
2. [Nice-to-have improvement]

### Code Examples
Production-ready pricing table components

### Comparison to tourkrub.co
- Pattern alignment: [percentage]
- Key differences: [list]
- Recommended adoptions: [list]

## Reference: tourkrub.co Pattern

### Desktop Layout
```
┌────────────────────────────────────────────────────────┐
│ วันเดินทาง        │ ราคา      │ ที่นั่ง      │ จอง    │
├────────────────────┼───────────┼──────────────┼────────┤
│ 15 ก.พ. 2568      │ ฿25,900   │ ○○○○○ 12 ที่ │ [จอง]  │ Green
│ วันเสาร์           │           │              │        │
├────────────────────┼───────────┼──────────────┼────────┤
│ 22 ก.พ. 2568      │ ฿25,900   │ ○○○ 3 ที่    │ [จอง]  │ Yellow
│ วันเสาร์           │           │              │        │
├────────────────────┼───────────┼──────────────┼────────┤
│ 1 มี.ค. 2568      │ ฿27,900   │ ○ 1 ที่      │ [จอง]  │ Red
│ วันศุกร์ (โปรโมชั่น)│          │              │        │
├────────────────────┼───────────┼──────────────┼────────┤
│ 8 มี.ค. 2568      │ ฿25,900   │ เต็มแล้ว      │ [เต็ม] │ Gray
│ วันศุกร์           │           │              │        │
└────────────────────┴───────────┴──────────────┴────────┘
```

### Mobile Layout (Cards)
```
┌─────────────────────────────────────┐
│ 15 ก.พ. 2568 (วันเสาร์)            │
│ ────────────────────────────────    │
│ ฿25,900 / ท่าน                     │
│ ○○○○○ เหลือ 12 ที่                │ Green
│                                     │
│ [        จองเลย        ]           │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ 22 ก.พ. 2568 (วันเสาร์)            │
│ ────────────────────────────────    │
│ ฿25,900 / ท่าน                     │
│ ○○○ เหลือเพียง 3 ที่               │ Yellow
│                                     │
│ [        จองเลย        ]           │
└─────────────────────────────────────┘
```

### Color Coding System
```javascript
const availabilityColors = {
  plenty: {
    seats: 5,  // 5+ seats
    color: 'green-500',
    bgColor: 'green-50',
    textColor: 'green-700',
    borderColor: 'green-200',
    dotColor: 'green-400',
  },
  limited: {
    seats: [1, 4],  // 1-4 seats
    color: 'yellow-500',
    bgColor: 'yellow-50',
    textColor: 'yellow-700',
    borderColor: 'yellow-200',
    dotColor: 'yellow-400',
  },
  soldOut: {
    seats: 0,
    color: 'gray-400',
    bgColor: 'gray-50',
    textColor: 'gray-600',
    borderColor: 'gray-200',
    dotColor: 'gray-300',
  },
};
```

## Code Examples

### Example 1: Pricing Table Component

```jsx
// components/tours/PricingTable.jsx
'use client';

import { formatThaiDate } from '@/lib/thai-date';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

/**
 * Tour pricing table with travel dates and availability
 *
 * @param {Array<Object>} travelDates - Array of travel date objects
 * @param {Function} onSelectDate - Callback when date is selected
 */
export function PricingTable({ travelDates = [], onSelectDate }) {
  if (!travelDates || travelDates.length === 0) {
    return (
      <Card className="p-6 text-center text-gray-500">
        ไม่มีวันเดินทางในขณะนี้
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold leading-relaxed">
          วันเดินทางและราคา
        </h2>

        {/* Availability Legend */}
        <div className="hidden md:flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-600">ว่าง 5+ ที่</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-gray-600">เหลือน้อย</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-400" />
            <span className="text-gray-600">เต็ม</span>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block">
        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  วันเดินทาง
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  ราคา
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  ที่นั่งว่าง
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                  จอง
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {travelDates.map((date) => (
                <PricingTableRow
                  key={date.id}
                  date={date}
                  onSelect={() => onSelectDate?.(date)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {travelDates.map((date) => (
          <PricingCard
            key={date.id}
            date={date}
            onSelect={() => onSelectDate?.(date)}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Single row in pricing table (desktop)
 */
function PricingTableRow({ date, onSelect }) {
  const { availability, color, dotColor, isAvailable } = getAvailabilityStatus(
    date.availability
  );
  const formattedDate = formatThaiDate(date.date_start, {
    short: true,
    includeDay: true,
  });
  const price = date.rate || 0;

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      {/* Date */}
      <td className="px-6 py-4">
        <div>
          <p className="font-medium text-gray-900 leading-relaxed">
            {formattedDate}
          </p>
          {date.is_promotion && (
            <Badge className="mt-1 bg-red-500 text-white text-xs">
              โปรโมชั่น
            </Badge>
          )}
        </div>
      </td>

      {/* Price */}
      <td className="px-6 py-4">
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold text-gray-900">
            ฿{price.toLocaleString('th-TH')}
          </span>
          <span className="text-sm text-gray-500">/ ท่าน</span>
        </div>
        {price > 10000 && (
          <p className="text-xs text-green-600 mt-1">
            ผ่อน 0% {(price / 6).toLocaleString('th-TH')} ฿/ด.
          </p>
        )}
      </td>

      {/* Availability */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <AvailabilityDots count={date.availability} maxDots={5} color={dotColor} />
          <span className={`text-sm font-medium ${color}`}>
            {isAvailable ? `${date.availability} ที่` : 'เต็มแล้ว'}
          </span>
        </div>
      </td>

      {/* CTA */}
      <td className="px-6 py-4 text-right">
        <Button
          onClick={onSelect}
          disabled={!isAvailable}
          className={`min-h-11 px-6 ${
            isAvailable
              ? 'bg-orange-500 hover:bg-orange-600'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {isAvailable ? 'จอง' : 'เต็ม'}
        </Button>
      </td>
    </tr>
  );
}

/**
 * Pricing card (mobile)
 */
function PricingCard({ date, onSelect }) {
  const { availability, bgColor, borderColor, textColor, isAvailable } =
    getAvailabilityStatus(date.availability);
  const formattedDate = formatThaiDate(date.date_start, {
    short: true,
    includeDay: true,
  });
  const price = date.rate || 0;

  return (
    <Card
      className={`p-4 border-l-4 ${borderColor} ${bgColor} hover:shadow-md transition-shadow`}
    >
      <div className="space-y-3">
        {/* Date */}
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold text-gray-900 leading-relaxed">
              {formattedDate}
            </p>
            {date.is_promotion && (
              <Badge className="mt-1 bg-red-500 text-white text-xs">โปรโมชั่น</Badge>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t" />

        {/* Price */}
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900">
              ฿{price.toLocaleString('th-TH')}
            </span>
            <span className="text-sm text-gray-500">/ ท่าน</span>
          </div>
          {price > 10000 && (
            <p className="text-xs text-green-600 mt-1">
              ผ่อน 0% {(price / 6).toLocaleString('th-TH')} ฿/เดือน
            </p>
          )}
        </div>

        {/* Availability */}
        <div className="flex items-center gap-2">
          <AvailabilityDots count={date.availability} maxDots={5} />
          <span className={`text-sm font-medium ${textColor}`}>
            {isAvailable
              ? date.availability >= 5
                ? `เหลือ ${date.availability} ที่`
                : `เหลือเพียง ${date.availability} ที่`
              : 'เต็มแล้ว'}
          </span>
        </div>

        {/* CTA */}
        <Button
          onClick={onSelect}
          disabled={!isAvailable}
          className={`w-full min-h-12 text-base ${
            isAvailable
              ? 'bg-orange-500 hover:bg-orange-600'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {isAvailable ? 'จองเลย' : 'เต็มแล้ว'}
        </Button>
      </div>
    </Card>
  );
}

/**
 * Availability dots indicator
 */
function AvailabilityDots({ count, maxDots = 5, color }) {
  const dots = Math.min(count, maxDots);
  const { dotColor } = getAvailabilityStatus(count);
  const finalColor = color || dotColor;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxDots }).map((_, i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full ${
            i < dots ? finalColor : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Get availability status with colors
 */
function getAvailabilityStatus(availability) {
  if (availability >= 5) {
    return {
      availability,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500',
      textColor: 'text-green-700',
      dotColor: 'bg-green-500',
      isAvailable: true,
    };
  } else if (availability >= 1) {
    return {
      availability,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-500',
      textColor: 'text-yellow-700',
      dotColor: 'bg-yellow-500',
      isAvailable: true,
    };
  } else {
    return {
      availability: 0,
      color: 'text-gray-500',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-300',
      textColor: 'text-gray-600',
      dotColor: 'bg-gray-300',
      isAvailable: false,
    };
  }
}
```

## Best Practices

### Date Display
1. **Buddhist calendar only** - Never show Gregorian years
2. **Abbreviated format** - "15 ก.พ. 68" saves space
3. **Include day of week** - Helps with planning
4. **Sort chronologically** - Earliest dates first
5. **Highlight weekends** - Popular travel days

### Price Formatting
1. **Large font size** - 18-24px for readability
2. **Bold weight** - Stands out visually
3. **Thai Baht symbol** - ฿ before number
4. **Thousand separators** - Use commas
5. **Per person label** - "/ ท่าน" clear

### Availability System
1. **Three-tier color coding** - Green/Yellow/Red
2. **Numeric count** - Exact seats shown
3. **Visual dots** - Quick scanning
4. **Legend provided** - Explain colors
5. **Real-time updates** - If connected to backend

### Mobile Design
1. **Card layout** - Better than tables
2. **Vertical stacking** - No horizontal scroll
3. **Large touch targets** - 44px+ buttons
4. **Comfortable spacing** - gap-3 between cards
5. **Simplified data** - Essential info only

### User Experience
1. **Selectable rows** - Click to choose date
2. **Disabled sold out** - Prevent booking
3. **Load more option** - Show 5-10 initially
4. **Filter by month** - Quick navigation
5. **Sticky header** - Reference columns

## Common Issues

### CRITICAL Issues
- [ ] **Gregorian dates** - Confusing for Thai users
- [ ] **No availability info** - Can't make decision
- [ ] **Missing prices** - Can't book
- [ ] **No mobile layout** - Horizontal scroll nightmare

### HIGH Priority Issues
- [ ] **No color coding** - Hard to scan availability
- [ ] **Small font sizes** - Unreadable prices
- [ ] **No CTA buttons** - Unclear how to book
- [ ] **Poor spacing** - Cramped layout

### MEDIUM Priority Issues
- [ ] **No installment info** - Miss price-sensitive customers
- [ ] **No promotion badges** - Miss conversion opportunities
- [ ] **No sorting options** - Hard to find dates
- [ ] **Missing legend** - Color meaning unclear

## Example Report

```
=== PRICING TABLE ANALYSIS ===

File: components/tours/TourPricing.jsx
Component: PricingDisplay (lines 23-67)

DESIGN SCORE: 4/10

FINDINGS:

STRUCTURE:
✅ Layout type: Table (desktop)
⚠️  Date count: 3 (should show 5-10)
❌ Mobile layout: Horizontal scroll (should be cards)

FORMATTING:
❌ Date format: Gregorian (2025-02-15)
⚠️  Price format: Correct but small (14px)
❌ Font sizes: Too small for mobile

AVAILABILITY:
❌ Color coding: Not implemented
✅ Numeric count: Shown
❌ Legend: Missing

CTAs:
❌ Button type: Missing (no booking buttons)
N/A Size: N/A
N/A Disabled state: N/A

CRITICAL (Fix Immediately):
1. Convert dates to Buddhist calendar
   Impact: User confusion, unprofessional
   Code: Use formatThaiDate() from thai-date.js
   Files: Import and apply to all date displays

2. Implement mobile card layout
   Impact: Horizontal scroll frustrates users
   Code: See Example 1 - PricingCard component
   Files: Add mobile-specific layout

3. Add booking CTA buttons
   Impact: No way to book from table
   Code: See Example 1 - Button per row/card
   Files: Add onClick handler to navigate to booking

HIGH (Fix This Week):
1. Implement color-coded availability
   Green (5+), Yellow (1-4), Red (sold out)
   Code: See getAvailabilityStatus() utility

2. Increase price font size to 18-20px
   Current: 14px (too small)
   Suggested: text-xl font-bold

3. Add availability legend
   Code: See PricingTable header section

MEDIUM (Next Sprint):
1. Show 5-10 travel dates (currently 3)
2. Add installment info for tours >10k THB
3. Add promotion badges
4. Implement "Load More" functionality

COMPARISON TO TOURKRUB.CO:
Pattern Alignment: 40%

✅ Matches: Basic table structure
❌ Missing: Color coding, mobile cards, Buddhist dates, CTAs
🔄 Differs: Availability display, date format

RECOMMENDED ADOPTIONS:
1. Three-tier color system (green/yellow/red)
2. Mobile card layout with border indicators
3. Availability dots (visual + numeric)
4. Per-row booking buttons

NEXT STEPS:
1. Implement PricingTable component (Example 1)
2. Create thai-date.js and apply Buddhist calendar
3. Add mobile card layout
4. Implement color-coded availability system
5. Re-run audit to verify score ≥8/10
```

## Testing Checklist

Before marking as complete, verify:

- [ ] Buddhist calendar dates display correctly
- [ ] Color coding matches availability (green/yellow/red)
- [ ] Mobile layout uses cards (no horizontal scroll)
- [ ] Price formatting is correct (฿, commas, bold)
- [ ] CTA buttons work and have disabled states
- [ ] Touch targets are ≥44px on mobile
- [ ] Availability legend is visible
- [ ] Code examples are production-ready
- [ ] Recommendations are actionable
- [ ] Real-time updates work (if applicable)

## Version
**v1.0.0** - Initial release
**Last Updated:** 2026-01-18
