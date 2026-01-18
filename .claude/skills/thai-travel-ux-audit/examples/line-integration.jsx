// components/contact/LineChatButton.jsx
'use client';

import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * LINE Official Account chat button
 * Brand color: #06C755 (LINE green)
 *
 * @param {string} lineId - LINE Official Account ID (e.g., "@travelapp")
 * @param {string} variant - "header" | "footer" | "floating" | "mobile"
 * @param {string} className - Additional Tailwind classes
 */
export function LineChatButton({
  lineId = '@travelapp',
  variant = 'header',
  className = '',
}) {
  const lineUrl = `https://line.me/R/ti/p/${lineId}`;

  const variants = {
    header: 'bg-[#06C755] hover:bg-[#05B04B] text-white px-4 py-2 min-h-11',
    footer: 'bg-[#06C755] hover:bg-[#05B04B] text-white w-full py-3 text-base',
    floating: 'w-14 h-14 rounded-full shadow-lg bg-[#06C755] hover:bg-[#05B04B] hover:scale-110',
    mobile: 'bg-[#06C755] hover:bg-[#05B04B] text-white w-full py-4 text-lg font-medium',
  };

  const isFloating = variant === 'floating';

  return (
    <Button
      asChild
      className={`${variants[variant]} transition-all ${className}`}
    >
      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isFloating ? 'แชทผ่าน LINE' : undefined}
      >
        <MessageCircle className={isFloating ? 'w-7 h-7' : 'w-5 h-5 mr-2'} />
        {!isFloating && 'แชท LINE'}
      </a>
    </Button>
  );
}

/**
 * Floating LINE contact buttons (desktop & mobile)
 * Position: bottom-right (desktop), bottom-center (mobile)
 */
export function FloatingContactButtons({ lineId = '@travelapp', phoneNumber = '02-123-4567' }) {
  return (
    <>
      {/* Desktop Floating Button */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        <div className="flex flex-col gap-3">
          {/* LINE Button */}
          <LineChatButton lineId={lineId} variant="floating" />

          {/* Phone Button */}
          {phoneNumber && (
            <Button
              asChild
              className="w-14 h-14 rounded-full shadow-lg bg-orange-500 hover:bg-orange-600 hover:scale-110 transition-all"
            >
              <a href={`tel:${phoneNumber}`} aria-label="โทรสอบถาม">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Fixed Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow-lg p-3">
        <div className="flex gap-2">
          {phoneNumber && (
            <Button
              asChild
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white min-h-12 text-base"
            >
              <a href={`tel:${phoneNumber}`}>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                โทร
              </a>
            </Button>
          )}
          <LineChatButton lineId={lineId} variant="mobile" className="flex-[2]" />
        </div>
      </div>
    </>
  );
}

/**
 * Contact section for footer
 */
export function FooterContactSection({ lineId = '@travelapp', phoneNumber, email }) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white leading-relaxed">ติดต่อเรา</h3>

      {/* LINE Button */}
      <LineChatButton lineId={lineId} variant="footer" />

      {/* Contact Info */}
      <div className="space-y-2 text-sm text-gray-300">
        {phoneNumber && (
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <a href={`tel:${phoneNumber}`} className="hover:text-white transition-colors">
              {phoneNumber}
            </a>
          </div>
        )}

        {email && (
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <a href={`mailto:${email}`} className="hover:text-white transition-colors">
              {email}
            </a>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-3 leading-relaxed">
          เปิดให้บริการ: จันทร์-ศุกร์ 9:00-18:00 น.
        </p>
      </div>
    </div>
  );
}
