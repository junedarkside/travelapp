'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Star, Utensils, Users, Heart } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

/**
 * Enhanced tour card following tourkrub.co design patterns
 *
 * Key features:
 * - 4:3 aspect ratio image
 * - Prominent pricing (32px, bold, red)
 * - Badge system (promotion, new, limited)
 * - Wishlist button
 * - Responsive layout (horizontal desktop, vertical mobile)
 * - Touch-friendly (44px minimum targets)
 * - Hover effects (card lift, image zoom)
 *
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
 * @param {number} tour.availability - Available seats (0 = sold out)
 * @param {boolean} tour.meals_included - Are meals included
 * @param {string} tour.group_size - Group size description
 * @param {string} tour.festival - Festival name (optional)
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
    festival = null,
  } = tour;

  // Format price with Thai locale
  const formattedPrice = price.toLocaleString('th-TH');
  const installment = price > 10000 ? (price / 6).toLocaleString('th-TH') : null;
  const isSoldOut = availability === 0;

  return (
    <Card className={`
      group overflow-hidden transition-all duration-300
      ${!isSoldOut ? 'hover:shadow-xl hover:-translate-y-1' : 'opacity-75'}
    `}>
      <Link
        href={`/tours/${slug}`}
        className="flex flex-col md:flex-row"
        aria-disabled={isSoldOut}
      >
        {/* Image Section - 40% width on desktop */}
        <div className="relative aspect-[4/3] md:w-2/5 md:aspect-auto overflow-hidden bg-gray-200">
          <Image
            src={image}
            alt={`${name} - รูปภาพทัวร์`}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className={`
              object-cover transition-transform duration-500
              ${!isSoldOut ? 'group-hover:scale-110' : ''}
            `}
          />

          {/* Gradient overlay for better text readability on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent md:hidden" />

          {/* Badges Container */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {is_promotion && (
              <Badge className="bg-red-500 hover:bg-red-600 text-white font-medium px-3 py-1 rounded-full">
                โปรโมชั่น
              </Badge>
            )}
            {is_new && (
              <Badge className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1 rounded-full">
                ใหม่
              </Badge>
            )}
            {festival && (
              <Badge className="bg-rose-500 hover:bg-rose-600 text-white font-medium px-3 py-1 rounded-full">
                {festival}
              </Badge>
            )}
            {availability > 0 && availability <= 5 && (
              <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-3 py-1 rounded-full">
                เหลือ {availability} ที่
              </Badge>
            )}
            {isSoldOut && (
              <Badge variant="destructive" className="font-medium px-3 py-1 rounded-full">
                เต็มแล้ว
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            className="absolute top-3 right-3 w-11 h-11 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 z-10"
            aria-label="บันทึกทัวร์"
            onClick={(e) => {
              e.preventDefault();
              // TODO: Handle wishlist toggle
              console.log('Toggle wishlist for tour:', id);
            }}
          >
            <Heart className="w-5 h-5 text-gray-700" />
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
                <span className="leading-relaxed">{duration}</span>
              </div>

              {/* Hotel Stars */}
              <div className="flex items-center gap-2">
                <div className="flex items-center" aria-label={`โรงแรม ${hotel_stars} ดาว`}>
                  {Array.from({ length: hotel_stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              {/* Meals */}
              {meals_included && (
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span className="leading-relaxed">รวมอาหาร</span>
                </div>
              )}

              {/* Group Size */}
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs leading-relaxed">{group_size}</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-0 pt-4 border-t flex items-end justify-between gap-4">
            {/* Pricing Section */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 mb-1 leading-relaxed">ราคาเริ่มต้น</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-red-500">
                  ฿{formattedPrice}
                </span>
                <span className="text-sm text-gray-500 leading-relaxed">/ ท่าน</span>
              </div>
              {installment && (
                <span className="text-xs text-green-600 mt-1 leading-relaxed">
                  ผ่อน 0% {installment} ฿/เดือน
                </span>
              )}
            </div>

            {/* CTA Button */}
            <Button
              className="bg-red-500 hover:bg-red-600 text-white min-h-11 px-6 flex-shrink-0"
              size="lg"
              disabled={isSoldOut}
            >
              {isSoldOut ? 'เต็มแล้ว' : 'ดูรายละเอียด'}
            </Button>
          </CardFooter>
        </div>
      </Link>
    </Card>
  );
}

/**
 * Loading skeleton for tour card
 * Matches EnhancedTourCard structure
 */
export function TourCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Image skeleton */}
        <div className="aspect-[4/3] md:w-2/5 md:aspect-auto bg-gray-200 animate-pulse" />

        {/* Content skeleton */}
        <div className="flex-1 flex flex-col p-4 md:p-6">
          <CardContent className="flex-1 p-0">
            {/* Title */}
            <div className="h-6 bg-gray-200 rounded w-4/5 mb-2 animate-pulse" />
            <div className="h-6 bg-gray-200 rounded w-3/5 mb-4 animate-pulse" />

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="h-5 bg-gray-200 rounded animate-pulse" />
              <div className="h-5 bg-gray-200 rounded animate-pulse" />
              <div className="h-5 bg-gray-200 rounded animate-pulse" />
              <div className="h-5 bg-gray-200 rounded animate-pulse" />
            </div>
          </CardContent>

          <CardFooter className="p-0 pt-4 border-t flex items-end justify-between">
            {/* Price skeleton */}
            <div className="flex flex-col gap-2">
              <div className="h-4 bg-gray-200 rounded w-20 animate-pulse" />
              <div className="h-8 bg-gray-200 rounded w-32 animate-pulse" />
            </div>

            {/* Button skeleton */}
            <div className="h-11 bg-gray-200 rounded w-32 animate-pulse" />
          </CardFooter>
        </div>
      </div>
    </Card>
  );
}
