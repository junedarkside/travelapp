# Tour Detail Layout Analysis Skill

## Invoke
`/analyze-tour-detail [file-path]`

## Purpose
Evaluates tour detail page layouts against Thai travel market best practices. Analyzes hero image galleries, itinerary sections, pricing tables, booking widgets, and related tour recommendations to maximize conversion and user experience.

## When to Use
- Building or refactoring tour detail pages
- Reviewing booking flow UX
- Optimizing conversion funnel
- Implementing itinerary displays
- Conducting pre-launch page audits
- Analyzing competitor tour pages

## Analysis Criteria

### Hero Section & Gallery
- [ ] Hero image is high quality and destination-specific
- [ ] Multiple images available (gallery/carousel)
- [ ] Image aspect ratio is 16:9 or 4:3
- [ ] Gallery shows 5+ images minimum
- [ ] Lightbox/fullscreen view available
- [ ] Navigation controls clear (prev/next)
- [ ] Thumbnail strip visible (desktop)
- [ ] Mobile swipe gestures supported
- [ ] Images lazy loaded below fold
- [ ] Alt text provided for all images

### Page Header Information
- [ ] Tour title prominent (24-30px, bold)
- [ ] Location/countries clearly shown
- [ ] Star rating displayed with reviews count
- [ ] Duration visible (e.g., "3 วัน 2 คืน")
- [ ] Breadcrumb navigation present
- [ ] Share buttons available
- [ ] Wishlist/save button included
- [ ] Tour code/reference number shown

### Highlights Section
- [ ] Key highlights listed (bullet points)
- [ ] Icons used for visual scanning
- [ ] Maximum 5-7 highlights
- [ ] Benefits-focused (not just features)
- [ ] Prominently placed near top
- [ ] Visually distinct from other sections
- [ ] Mobile-friendly layout

### Itinerary Display
- [ ] Day-by-day breakdown clear
- [ ] Timeline/accordion layout used
- [ ] Expandable/collapsible sections
- [ ] Icons for activities (meal, hotel, sight)
- [ ] Images for key attractions
- [ ] Time estimates provided
- [ ] Meal inclusion indicated
- [ ] Accommodation details shown
- [ ] Mobile-optimized accordion

### Pricing Section
- [ ] Price prominently displayed (32px+, bold)
- [ ] "Starting from" label present
- [ ] Travel dates table included
- [ ] Availability color-coded (green/yellow/red)
- [ ] Multiple date options shown
- [ ] Installment info for >10k THB
- [ ] Per person pricing clear
- [ ] Group size pricing available
- [ ] Price includes/excludes list

### Booking Widget (Sticky Sidebar)
- [ ] Sticky positioning on desktop
- [ ] Price display prominent
- [ ] Date selector included
- [ ] Passenger count selector
- [ ] Total price calculation
- [ ] Primary CTA button ("จองเลย")
- [ ] LINE contact button
- [ ] Phone contact button
- [ ] Returns to top on mobile
- [ ] Min-height maintained

### Inclusions & Exclusions
- [ ] "What's Included" section clear
- [ ] "What's Not Included" section present
- [ ] Checkmark icons for inclusions
- [ ] X icons for exclusions
- [ ] Organized by category (transport, meals, etc.)
- [ ] Easy to scan layout
- [ ] Mobile-friendly formatting

### Terms & Conditions
- [ ] Cancellation policy clearly stated
- [ ] Refund terms explained
- [ ] Payment terms outlined
- [ ] Important notes highlighted
- [ ] Visa requirements (if applicable)
- [ ] Health requirements (if applicable)
- [ ] Accordion or tabs for organization
- [ ] Links to full terms

### Reviews & Ratings
- [ ] Overall rating displayed
- [ ] Review count shown
- [ ] Recent reviews listed (3-5)
- [ ] Reviewer names and dates
- [ ] Rating breakdown (5★, 4★, etc.)
- [ ] Verified purchase badges
- [ ] Helpful/like buttons
- [ ] Link to all reviews
- [ ] Photo reviews featured

### Related Tours
- [ ] "Similar Tours" section included
- [ ] 3-4 related tours shown
- [ ] Same destination or theme
- [ ] Tour cards match listing style
- [ ] Proper spacing and layout
- [ ] Load more or carousel option
- [ ] Mobile: 1-2 columns
- [ ] Desktop: 3-4 columns

### Mobile Experience
- [ ] Fixed bottom CTA bar
- [ ] Touch targets ≥44px
- [ ] Gallery swipe smooth
- [ ] Accordion interactions work
- [ ] Date picker mobile-friendly
- [ ] Contact buttons accessible
- [ ] No horizontal scroll
- [ ] Fast load time (<3s)

### SEO & Metadata
- [ ] Meta title descriptive
- [ ] Meta description compelling
- [ ] Structured data (Schema.org)
- [ ] Open Graph tags
- [ ] Canonical URL set
- [ ] Alt text on images
- [ ] Semantic HTML (h1, h2, etc.)

## Output Format

### Design Score
**[Score]/10** - Overall tour detail page quality

### Findings

**Hero & Gallery:**
- Image count: [number]
- Gallery type: [carousel/grid/lightbox]
- Mobile support: [yes/no]

**Itinerary:**
- Layout: [timeline/accordion/tabs]
- Day count: [number]
- Expandable: [yes/no]

**Pricing:**
- Display size: [px]
- Date table: [present/missing]
- Availability colors: [yes/no]

**Booking Widget:**
- Sticky: [yes/no]
- Components: [list]
- Mobile: [fixed bar/inline]

### Recommendations

**CRITICAL (Fix Immediately):**
1. [Issue with conversion impact]
2. [Issue with conversion impact]

**HIGH (Fix This Week):**
1. [Enhancement with benefit]
2. [Enhancement with benefit]

**MEDIUM (Next Sprint):**
1. [Nice-to-have improvement]
2. [Nice-to-have improvement]

### Code Examples
Production-ready components for identified issues

### Comparison to tourkrub.co
- Layout alignment: [percentage]
- Key differences: [list]
- Recommended adoptions: [list]

## Reference: tourkrub.co Pattern

### Page Structure
```
┌─────────────────────────────────────────┐
│ Breadcrumb Navigation                   │
├─────────────────────────────────────────┤
│ Hero Image Gallery (16:9)               │
│ [← Image Carousel →]                    │
│ [○ ○ ○ ○ ○] Dots                       │
├──────────────────────┬──────────────────┤
│ Main Content         │ Booking Widget   │
│                      │ (Sticky)         │
│ • Tour Title (h1)    │ • Price          │
│ • Rating ★★★★☆      │ • Date Select    │
│ • Highlights         │ • Passengers     │
│ • Itinerary          │ • Total          │
│ • Inclusions         │ • [จองเลย]      │
│ • Terms              │ • [LINE]         │
│ • Reviews            │                  │
│ • Related Tours      │                  │
└──────────────────────┴──────────────────┘
```

### Itinerary Pattern
```jsx
วันที่ 1: กรุงเทพฯ - โตเกียว
├─ 06:00 น. - ออกเดินทางจากสนามบินสุวรรณภูมิ
├─ 14:00 น. - ถึงโตเกียว นาริตะ
├─ 16:00 น. - เช็คอินโรงแรม
└─ 18:00 น. - อาหารค่ำ ณ ภัตตาคาร

[Icons: ✈️ อาหาร 🍽️ ที่พัก 🏨]
```

### Pricing Table Pattern
```
┌──────────┬─────────┬────────────┬────────┐
│ วันเดินทาง │ ราคา     │ ที่นั่ง     │ จอง    │
├──────────┼─────────┼────────────┼────────┤
│ 15 ก.พ.  │ ฿25,900 │ • • • (3)  │ [จอง]  │ Yellow
│ 22 ก.พ.  │ ฿25,900 │ • • • • •  │ [จอง]  │ Green
│ 1 มี.ค.  │ ฿27,900 │ •          │ [จอง]  │ Red
└──────────┴─────────┴────────────┴────────┘
```

### Booking Widget (Sticky Sidebar)
```jsx
┌─────────────────────────────┐
│ Price: ฿25,900 / ท่าน       │
│ ────────────────────────     │
│ วันเดินทาง: [15 ก.พ. 68 ▼] │
│ จำนวน: [2 ท่าน ▼]          │
│ ────────────────────────     │
│ รวม: ฿51,800                │
│                              │
│ [    จองทัวร์นี้เลย    ]    │ Orange
│ [    แชท LINE          ]    │ Green
│ [    โทร 02-XXX-XXXX   ]    │ Gray
└─────────────────────────────┘
```

## Code Examples

### Example 1: Tour Detail Page Template

```jsx
// app/tours/[slug]/page.js
import { notFound } from 'next/navigation';
import axios from 'axios';
import { ImageGallery } from '@/components/tours/ImageGallery';
import { TourHighlights } from '@/components/tours/TourHighlights';
import { TourItinerary } from '@/components/tours/TourItinerary';
import { PricingTable } from '@/components/tours/PricingTable';
import { BookingWidget } from '@/components/tours/BookingWidget';
import { InclusionsExclusions } from '@/components/tours/InclusionsExclusions';
import { TourReviews } from '@/components/tours/TourReviews';
import { RelatedTours } from '@/components/tours/RelatedTours';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Star } from 'lucide-react';

/**
 * Tour Detail Page
 * Fetches tour data from backend and displays comprehensive tour information
 */
export default async function TourDetailPage({ params }) {
  const { slug } = params;

  // Fetch tour data from backend
  let tour;
  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/tours/${slug}/`);
    tour = response.data;
  } catch (error) {
    console.error('Error fetching tour:', error);
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <Breadcrumb
            items={[
              { label: 'หน้าแรก', href: '/' },
              { label: 'ทัวร์', href: '/tours' },
              { label: tour.country || 'ทัวร์', href: `/tours?country=${tour.country_slug}` },
              { label: tour.name },
            ]}
          />
        </div>
      </div>

      {/* Hero Image Gallery */}
      <ImageGallery images={tour.images} tourName={tour.name} />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tour Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tour Header */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-relaxed mb-3">
                {tour.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(tour.rating || 0)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-medium">{tour.rating?.toFixed(1)}</span>
                  <span>({tour.review_count || 0} รีวิว)</span>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{tour.duration}</span>
                </div>

                {/* Tour Code */}
                <div className="text-gray-500">
                  รหัสทัวร์: <span className="font-mono">{tour.code || tour.id}</span>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <TourHighlights highlights={tour.highlights} />

            {/* Itinerary */}
            <TourItinerary itinerary={tour.itinerary} />

            {/* Pricing Table */}
            <PricingTable travelDates={tour.travel_dates} />

            {/* Inclusions & Exclusions */}
            <InclusionsExclusions
              inclusions={tour.inclusions}
              exclusions={tour.exclusions}
            />

            {/* Terms & Conditions */}
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-2xl font-semibold mb-4 leading-relaxed">
                เงื่อนไขการจอง
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <div>
                  <h3 className="font-medium mb-2">การยกเลิก:</h3>
                  <p className="text-sm">{tour.cancellation_policy}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">การชำระเงิน:</h3>
                  <p className="text-sm">{tour.payment_terms}</p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <TourReviews tourId={tour.id} reviews={tour.reviews} />

            {/* Related Tours */}
            <RelatedTours currentTourId={tour.id} category={tour.category} />
          </div>

          {/* Right Column - Booking Widget (Sticky) */}
          <div className="lg:col-span-1">
            <BookingWidget tour={tour} />
          </div>
        </div>
      </div>

      {/* Mobile Fixed CTA Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4 z-50">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500">ราคาเริ่มต้น</p>
            <p className="text-2xl font-bold text-orange-600">
              ฿{tour.price?.toLocaleString('th-TH')}
            </p>
          </div>
          <a
            href="#booking-widget"
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            จองเลย
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({ params }) {
  const { slug } = params;

  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/tours/${slug}/`);
    const tour = response.data;

    return {
      title: `${tour.name} - ทัวร์ ${tour.country || ''}`,
      description: tour.description || tour.highlights?.join(', '),
      openGraph: {
        title: tour.name,
        description: tour.description,
        images: tour.images?.map((img) => img.image) || [],
      },
    };
  } catch (error) {
    return {
      title: 'ทัวร์ไม่พบ',
    };
  }
}
```

### Example 2: Image Gallery Component

See examples/image-gallery.jsx for complete implementation.

### Example 3: Tour Highlights Component

```jsx
// components/tours/TourHighlights.jsx
import { Check } from 'lucide-react';
import { Card } from '@/components/ui/card';

/**
 * Tour Highlights Section
 * Displays key selling points of the tour
 *
 * @param {Array<string>} highlights - Array of highlight strings
 */
export function TourHighlights({ highlights = [] }) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-4 leading-relaxed">
        ไฮไลท์ทัวร์
      </h2>

      <ul className="space-y-3">
        {highlights.map((highlight, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700 leading-relaxed">{highlight}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
```

### Example 4: Booking Widget (Sticky Sidebar)

```jsx
// components/tours/BookingWidget.jsx
'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { LineChatButton } from '@/components/contact/LineChatButton';
import { formatThaiDate } from '@/lib/thai-date';

/**
 * Sticky booking widget for tour detail page
 * Shows price, date selector, passenger count, and booking CTAs
 *
 * @param {Object} tour - Tour data
 */
export function BookingWidget({ tour }) {
  const [selectedDate, setSelectedDate] = useState(tour.travel_dates?.[0] || null);
  const [passengerCount, setPassengerCount] = useState(2);

  const availableDates = tour.travel_dates || [];
  const basePrice = selectedDate?.rate || tour.price || 0;
  const totalPrice = basePrice * passengerCount;

  const handleBooking = () => {
    // TODO: Navigate to booking page with selected options
    window.location.href = `/booking/${tour.slug}?date=${selectedDate?.date_start}&passengers=${passengerCount}`;
  };

  return (
    <div className="lg:sticky lg:top-4 space-y-4">
      <Card className="p-6" id="booking-widget">
        <div className="space-y-6">
          {/* Price Display */}
          <div className="border-b pb-4">
            <p className="text-sm text-gray-500 mb-1">ราคาเริ่มต้น</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-orange-600">
                ฿{basePrice.toLocaleString('th-TH')}
              </span>
              <span className="text-gray-600">/ ท่าน</span>
            </div>
            {basePrice > 10000 && (
              <p className="text-sm text-green-600 mt-2">
                ผ่อน 0% {(basePrice / 6).toLocaleString('th-TH')} ฿/เดือน
              </p>
            )}
          </div>

          {/* Date Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              วันเดินทาง
            </label>
            <select
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              value={selectedDate?.id}
              onChange={(e) => {
                const date = availableDates.find((d) => d.id === parseInt(e.target.value));
                setSelectedDate(date);
              }}
            >
              {availableDates.map((date) => (
                <option key={date.id} value={date.id}>
                  {formatThaiDate(date.date_start, { short: true })} -{' '}
                  {date.availability > 0 ? `เหลือ ${date.availability} ที่` : 'เต็ม'}
                </option>
              ))}
            </select>
          </div>

          {/* Passenger Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              จำนวนผู้เดินทาง
            </label>
            <select
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              value={passengerCount}
              onChange={(e) => setPassengerCount(parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num}>
                  {num} ท่าน
                </option>
              ))}
            </select>
          </div>

          {/* Total Price */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-700 font-medium">ราคารวม</span>
              <span className="text-2xl font-bold text-gray-900">
                ฿{totalPrice.toLocaleString('th-TH')}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg font-medium"
              onClick={handleBooking}
              disabled={!selectedDate || selectedDate.availability === 0}
            >
              {selectedDate?.availability === 0 ? 'เต็มแล้ว' : 'จองทัวร์นี้เลย'}
            </Button>

            <LineChatButton
              lineId={tour.line_id || '@travelapp'}
              variant="footer"
              className="w-full py-4"
            />

            <Button
              asChild
              variant="outline"
              className="w-full py-4 border-2 hover:bg-gray-50"
            >
              <a href={`tel:${tour.phone || '02-XXX-XXXX'}`}>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                โทรสอบถาม
              </a>
            </Button>
          </div>
        </div>
      </Card>

      {/* Trust Badges */}
      <Card className="p-4">
        <div className="flex items-center justify-around text-xs text-gray-600">
          <div className="text-center">
            <svg className="w-8 h-8 mx-auto mb-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <p>ชำระเงินปลอดภัย</p>
          </div>
          <div className="text-center">
            <svg className="w-8 h-8 mx-auto mb-1 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>รับรองคุณภาพ</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
```

## Best Practices

### Hero Gallery
1. **High-quality images** - Minimum 1920x1080px
2. **5-8 images ideal** - Show variety of attractions
3. **Swipe gestures** - Smooth mobile navigation
4. **Lightbox view** - Full-screen image viewing
5. **Lazy loading** - Load images on demand

### Itinerary
1. **Accordion layout** - Expandable day-by-day
2. **Visual timeline** - Clear progression
3. **Activity icons** - Quick scanning (✈️ 🍽️ 🏨)
4. **Time estimates** - Set expectations
5. **Mobile-friendly** - Easy to expand/collapse

### Pricing Table
1. **Color-coded availability** - Green/Yellow/Red
2. **Multiple dates** - Show 5-10 upcoming dates
3. **Clear pricing** - No hidden fees
4. **Quick booking** - Direct CTA per row
5. **Buddhist calendar** - Thai date format

### Booking Widget
1. **Sticky on desktop** - Always visible
2. **Fixed bar on mobile** - Bottom of screen
3. **Price prominent** - Largest element
4. **Multiple CTAs** - Book, LINE, Phone
5. **Trust signals** - Security badges

### Mobile Experience
1. **Fixed bottom bar** - Price + CTA always visible
2. **Touch-friendly** - 44px minimum targets
3. **Swipe gallery** - Smooth transitions
4. **Accordion menus** - Collapsible sections
5. **Fast loading** - Optimize images

## Common Issues

### CRITICAL Issues
- [ ] **No booking widget** - Users don't know how to book
- [ ] **Missing pricing** - Can't make purchase decision
- [ ] **Poor mobile gallery** - Frustrating image viewing
- [ ] **No contact methods** - Can't inquire about tour

### HIGH Priority Issues
- [ ] **Itinerary not organized** - Confusing day-by-day info
- [ ] **No availability indicators** - Book sold-out tours
- [ ] **Missing highlights** - Don't know key benefits
- [ ] **Weak CTAs** - Unclear booking path

### MEDIUM Priority Issues
- [ ] **No related tours** - Miss cross-sell opportunities
- [ ] **Missing reviews** - Lack social proof
- [ ] **No trust badges** - Lower confidence
- [ ] **Poor SEO** - Low search visibility

## Example Report

```
=== TOUR DETAIL LAYOUT ANALYSIS ===

File: app/tours/[slug]/page.js
Tour: Japan Tokyo Osaka 5D4N

DESIGN SCORE: 6/10

FINDINGS:

HERO & GALLERY:
✅ Multiple images (8 photos)
⚠️  Gallery type: Basic carousel (no lightbox)
❌ Thumbnail strip: Not implemented
✅ Mobile swipe: Supported

ITINERARY:
❌ Layout: Plain list (should be accordion)
❌ Icons: Not used
❌ Expandable: No
Impact: Hard to scan, poor UX

PRICING:
✅ Display size: 32px, bold
❌ Date table: Not implemented
❌ Availability colors: Not used
Impact: CRITICAL - Can't see available dates

BOOKING WIDGET:
❌ Sticky sidebar: Not implemented
⚠️  Mobile bar: Present but basic
✅ LINE button: Included
⚠️  Date selector: Limited options

CRITICAL (Fix Immediately):
1. Implement sticky booking widget
   Impact: Users scroll away from booking CTA
   Code: See Example 4 - BookingWidget
   Files: components/tours/BookingWidget.jsx

2. Add pricing table with travel dates
   Impact: Users can't see availability
   Code: See pricing-table-design skill
   Files: components/tours/PricingTable.jsx

HIGH (Fix This Week):
1. Convert itinerary to accordion layout
   Code: See TourItinerary component
   Impact: Better mobile UX, easier scanning

2. Add lightbox to image gallery
   Code: See Example 2 - ImageGallery
   Impact: Better image viewing experience

3. Implement color-coded availability
   Green (5+ seats), Yellow (1-4), Red (sold out)

MEDIUM (Next Sprint):
1. Add related tours section
2. Implement review display
3. Add trust badges to booking widget
4. Improve mobile fixed CTA bar

COMPARISON TO TOURKRUB.CO:
Layout Alignment: 60%

✅ Matches: Basic structure, pricing display
❌ Missing: Sticky widget, pricing table, accordion itinerary
🔄 Differs: Gallery style, booking flow

RECOMMENDED ADOPTIONS:
1. Sticky booking widget (right sidebar)
2. Travel dates pricing table
3. Accordion itinerary with icons
4. Lightbox image gallery

NEXT STEPS:
1. Create BookingWidget component (sticky)
2. Build PricingTable component
3. Refactor itinerary to accordion
4. Add image lightbox functionality
5. Re-run audit to verify score ≥8/10
```

## Testing Checklist

Before marking as complete, verify:

- [ ] Hero gallery displays correctly on all devices
- [ ] Booking widget is sticky on desktop
- [ ] Mobile fixed CTA bar works properly
- [ ] Itinerary is easy to navigate
- [ ] Pricing table shows availability clearly
- [ ] All contact methods are accessible
- [ ] Images are optimized and lazy loaded
- [ ] SEO metadata is complete
- [ ] Code examples are production-ready
- [ ] Recommendations are prioritized correctly

## Version
**v1.0.0** - Initial release
**Last Updated:** 2026-01-18
