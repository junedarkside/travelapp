# Pricing Table Design Analysis Skill

Evaluates tour pricing table implementations for booking optimization.

## Usage

```bash
/analyze-pricing-table [file-path]
```

## What It Checks

### Core Elements
- **Date Formatting** - Buddhist calendar, Thai month names
- **Price Display** - Size, formatting, installments
- **Availability** - Color coding, numeric count, visual indicators
- **Mobile Layout** - Cards vs. tables, touch targets
- **CTAs** - Booking buttons, disabled states

### Color Coding System
- **Green** - 5+ seats available (plenty)
- **Yellow** - 1-4 seats (limited, urgency)
- **Red/Gray** - Sold out (disabled)

### Output
- Design Score (0-10)
- Component-specific findings
- Prioritized recommendations
- Production-ready code examples
- Market comparison

## Quick Integration

### Add Pricing Table
```jsx
import { PricingTable } from '@/components/tours/PricingTable';

<PricingTable
  travelDates={tour.travel_dates}
  onSelectDate={(date) => {
    // Navigate to booking with selected date
    router.push(`/booking/${tour.slug}?date=${date.id}`);
  }}
/>
```

### Color-Coded Availability
```jsx
function getAvailabilityStatus(availability) {
  if (availability >= 5) {
    return { color: 'green', text: 'ว่าง', available: true };
  } else if (availability >= 1) {
    return { color: 'yellow', text: 'เหลือน้อย', available: true };
  }
  return { color: 'gray', text: 'เต็ม', available: false };
}
```

## Layout Patterns

### Desktop Table
```
┌──────────────┬─────────┬──────────┬──────┐
│ วันเดินทาง    │ ราคา     │ ที่นั่ง   │ จอง  │
├──────────────┼─────────┼──────────┼──────┤
│ 15 ก.พ. 68   │ ฿25,900 │ ○○○○○ 12 │ [จอง]│ Green
│ (วันเสาร์)    │         │          │      │
└──────────────┴─────────┴──────────┴──────┘
```

### Mobile Cards
```
┌─────────────────────────────────┐
│ 15 ก.พ. 2568 (วันเสาร์)        │ Green border
│ ───────────────────────────     │
│ ฿25,900 / ท่าน                 │
│ ○○○○○ เหลือ 12 ที่            │
│ [      จองเลย      ]           │
└─────────────────────────────────┘
```

## Common Fixes

### Gregorian Dates
**Impact:** CRITICAL - Confusing for Thai users

**Fix:**
```javascript
import { formatThaiDate } from '@/lib/thai-date';

// Instead of: new Date().toLocaleDateString()
// Use:
formatThaiDate(date.date_start, { short: true, includeDay: true })
// Output: "วันเสาร์ที่ 15 ก.พ. 2568"
```

### No Availability Indicators
**Impact:** CRITICAL - Can't make booking decision

**Fix:**
1. Implement three-tier color system
2. Show numeric seat count
3. Add visual dots (5 max)
4. Provide color legend

### Mobile Horizontal Scroll
**Impact:** HIGH - Frustrating UX

**Fix:**
1. Use card layout instead of table
2. Stack information vertically
3. One card per date
4. Border color indicates availability

### Missing Booking Buttons
**Impact:** CRITICAL - No clear booking path

**Fix:**
1. Add button to each row/card
2. Disable for sold-out dates
3. 44px minimum height (mobile)
4. Clear action text ("จอง", "จองเลย")

## Best Practices

### Date Display
- Always use Buddhist calendar (พ.ศ.)
- Show Thai month names
- Include day of week
- Use abbreviated format to save space
- Sort chronologically (earliest first)

### Price Formatting
- Font size: 18-24px (desktop), 20-28px (mobile)
- Bold weight for emphasis
- Thai Baht symbol (฿) before amount
- Comma thousand separators
- "Per person" label clear
- Show installments for >10k THB

### Availability
- Three colors: Green (5+), Yellow (1-4), Gray (0)
- Show exact seat count
- Use visual dots (max 5)
- Provide legend for colors
- Update in real-time if possible

### Mobile
- Card layout (not table)
- Vertical stacking
- Large touch targets (44px+)
- Border color for availability
- Simplified information

## Component Structure

```jsx
<PricingTable>
  {/* Desktop: Table */}
  <table className="hidden md:table">
    <thead>
      <tr>
        <th>วันเดินทาง</th>
        <th>ราคา</th>
        <th>ที่นั่งว่าง</th>
        <th>จอง</th>
      </tr>
    </thead>
    <tbody>
      {dates.map(date => (
        <PricingTableRow date={date} />
      ))}
    </tbody>
  </table>

  {/* Mobile: Cards */}
  <div className="md:hidden space-y-3">
    {dates.map(date => (
      <PricingCard date={date} />
    ))}
  </div>
</PricingTable>
```

## Conversion Tips

### Create Urgency
- Yellow for 1-4 seats ("เหลือเพียง 3 ที่")
- Red for sold out (but still show)
- Highlight weekends/holidays
- Show "Popular" badge for high-demand dates

### Clear Pricing
- No hidden fees
- Show installment options
- Display original price if discounted
- Group pricing available

### Easy Booking
- One-click to booking page
- Pass selected date in URL
- Pre-fill booking form
- Multiple CTAs (table + widget)

## Testing Checklist

- [ ] Buddhist calendar dates throughout
- [ ] Color coding matches availability
- [ ] Mobile uses card layout
- [ ] Price formatting correct (฿, commas)
- [ ] Booking buttons work
- [ ] Disabled states for sold-out
- [ ] Touch targets ≥44px mobile
- [ ] Legend explains colors
- [ ] Installment info shown >10k
- [ ] Responsive on all screen sizes

## Version
v1.0.0 - 2026-01-18
