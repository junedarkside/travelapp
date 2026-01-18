import { Badge } from '@/components/ui/badge';

/**
 * Reusable badge system for tour cards
 * Following tourkrub.co visual patterns
 *
 * Usage:
 * import { TourBadges } from '@/components/tours/TourBadges';
 *
 * <TourBadges.Promotion />
 * <TourBadges.Limited seats={3} />
 */

export const TourBadges = {
  /**
   * Promotion badge (red)
   * Use for special offers, discounts, package deals
   */
  Promotion: ({ children = 'โปรโมชั่น', className = '' }) => (
    <Badge className={`bg-red-500 hover:bg-red-600 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      {children}
    </Badge>
  ),

  /**
   * New tour badge (darker red)
   * Use for tours added within last 30 days
   */
  New: ({ className = '' }) => (
    <Badge className={`bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      ใหม่
    </Badge>
  ),

  /**
   * Limited availability badge (yellow)
   * Use when seats <= 5 remaining
   * @param {number} seats - Remaining seats (1-5)
   */
  Limited: ({ seats, className = '' }) => (
    <Badge className={`bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      เหลือ {seats} ที่
    </Badge>
  ),

  /**
   * Sold out badge (destructive red)
   * Use when availability = 0
   */
  SoldOut: ({ className = '' }) => (
    <Badge variant="destructive" className={`font-medium px-3 py-1 rounded-full ${className}`}>
      เต็มแล้ว
    </Badge>
  ),

  /**
   * Hot deal badge (orange)
   * Use for flash sales, limited-time offers
   */
  HotDeal: ({ className = '' }) => (
    <Badge className={`bg-orange-500 hover:bg-orange-600 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      ดีลพิเศษ
    </Badge>
  ),

  /**
   * Festival badge (rose)
   * Use for Songkran, New Year, special occasions
   * @param {string} festival - Festival name (e.g., "สงกรานต์", "ปีใหม่")
   */
  Festival: ({ festival, className = '' }) => (
    <Badge className={`bg-rose-500 hover:bg-rose-600 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      {festival}
    </Badge>
  ),

  /**
   * Bestseller badge (gold)
   * Use for top-selling tours
   */
  Bestseller: ({ className = '' }) => (
    <Badge className={`bg-yellow-600 hover:bg-yellow-700 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      ขายดี
    </Badge>
  ),

  /**
   * Premium badge (purple)
   * Use for luxury/VIP tours
   */
  Premium: ({ className = '' }) => (
    <Badge className={`bg-purple-500 hover:bg-purple-600 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      พรีเมี่ยม
    </Badge>
  ),

  /**
   * Early bird badge (green)
   * Use for advance booking discounts
   */
  EarlyBird: ({ className = '' }) => (
    <Badge className={`bg-green-500 hover:bg-green-600 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      จองล่วงหน้า
    </Badge>
  ),

  /**
   * Last minute badge (blue)
   * Use for close departure dates with availability
   */
  LastMinute: ({ className = '' }) => (
    <Badge className={`bg-blue-500 hover:bg-blue-600 text-white font-medium px-3 py-1 rounded-full ${className}`}>
      ลาสท์มินิต
    </Badge>
  ),
};

/**
 * Smart badge container component
 * Automatically displays relevant badges based on tour data
 *
 * @param {Object} tour - Tour object
 * @param {boolean} tour.is_promotion - Is promotional tour
 * @param {boolean} tour.is_new - Is new tour (added <30 days ago)
 * @param {string} tour.festival - Festival name (optional)
 * @param {number} tour.availability - Available seats
 * @param {boolean} tour.is_bestseller - Is bestselling tour
 * @param {boolean} tour.is_premium - Is premium/luxury tour
 * @param {boolean} tour.is_early_bird - Has early bird discount
 * @param {boolean} tour.is_last_minute - Is last minute deal
 * @param {number} tour.days_until_departure - Days until departure
 */
export function TourCardBadges({ tour, className = '' }) {
  const badges = [];

  // Priority order (top to bottom)
  if (tour.availability === 0) {
    badges.push(<TourBadges.SoldOut key="sold-out" />);
  } else {
    if (tour.is_promotion) {
      badges.push(<TourBadges.Promotion key="promotion" />);
    }
    if (tour.is_new) {
      badges.push(<TourBadges.New key="new" />);
    }
    if (tour.festival) {
      badges.push(<TourBadges.Festival key="festival" festival={tour.festival} />);
    }
    if (tour.is_bestseller) {
      badges.push(<TourBadges.Bestseller key="bestseller" />);
    }
    if (tour.is_premium) {
      badges.push(<TourBadges.Premium key="premium" />);
    }
    if (tour.is_early_bird) {
      badges.push(<TourBadges.EarlyBird key="early-bird" />);
    }
    if (tour.is_last_minute && tour.days_until_departure <= 7) {
      badges.push(<TourBadges.LastMinute key="last-minute" />);
    }
    // Limited availability should be last (most urgent)
    if (tour.availability > 0 && tour.availability <= 5) {
      badges.push(<TourBadges.Limited key="limited" seats={tour.availability} />);
    }
  }

  if (badges.length === 0) return null;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {badges}
    </div>
  );
}

/**
 * Usage Examples:
 *
 * // Manual badge placement
 * <div className="absolute top-3 left-3 flex flex-col gap-2">
 *   <TourBadges.Promotion />
 *   <TourBadges.Limited seats={3} />
 * </div>
 *
 * // Automatic badge selection
 * <TourCardBadges
 *   tour={{
 *     is_promotion: true,
 *     is_new: false,
 *     festival: "สงกรานต์",
 *     availability: 4,
 *     is_bestseller: false,
 *   }}
 *   className="absolute top-3 left-3"
 * />
 */
