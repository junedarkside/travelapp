# Tour Card Design Analysis Skill

Analyzes tour card components against Thai travel market best practices from tourkrub.co.

## Quick Start

```bash
# Analyze tour cards in a file
/analyze-tour-cards app/tours/page.js

# Analyze specific component
/analyze-tour-cards components/tours/TourCard.jsx
```

## What It Checks

- ✅ Visual hierarchy (image, title, price, details)
- ✅ Pricing prominence (size, color, formatting)
- ✅ Badge system (promotions, availability, festivals)
- ✅ CTAs (buttons, wishlist, hover states)
- ✅ Mobile optimization (touch targets, responsive layout)
- ✅ Accessibility (color contrast, alt text, ARIA labels)

## Output

- **Design score** (1-10)
- **Priority-ordered fixes** (CRITICAL/HIGH/MEDIUM)
- **Production-ready code examples**
- **Comparison to tourkrub.co patterns**

## Example Components

See `/examples` for:
- `enhanced-tour-card.jsx` - Complete tour card with all features
- `badge-system.jsx` - Reusable badge components

## Reference Pattern (tourkrub.co)

**Key Design Elements:**
- Image: 4:3 aspect ratio, 40% width on desktop
- Price: 32px, bold, red (#ef4444)
- CTA: Red button "ดูรายละเอียด"
- Badges: Circular, top-left positioning
- Layout: Horizontal on desktop, vertical on mobile

## When to Use

- Building new tour listing pages
- Refactoring existing tour cards
- Pre-launch design audits
- Optimizing for conversions

## Version

v1.0.0 - 2026-01-18
