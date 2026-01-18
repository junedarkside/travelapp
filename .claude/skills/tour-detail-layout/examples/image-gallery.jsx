// components/tours/ImageGallery.jsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Hero image gallery for tour detail page
 * Features:
 * - Main carousel view
 * - Thumbnail strip (desktop)
 * - Lightbox/fullscreen mode
 * - Swipe gestures (mobile)
 * - Keyboard navigation
 *
 * @param {Array<Object>} images - Array of image objects
 * @param {string} tourName - Tour name for alt text
 */
export function ImageGallery({ images = [], tourName }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!images || images.length === 0) {
    return null;
  }

  const currentImage = images[currentIndex];
  const totalImages = images.length;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const goToImage = (index) => {
    setCurrentIndex(index);
  };

  const openLightbox = () => {
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  return (
    <>
      {/* Main Gallery */}
      <div className="relative bg-gray-900">
        {/* Main Image */}
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
          <Image
            src={currentImage.image}
            alt={`${tourName} - รูปภาพ ${currentIndex + 1}`}
            fill
            className="object-cover"
            priority={currentIndex === 0}
            sizes="100vw"
          />

          {/* Gradient Overlay (bottom) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Image Counter */}
          <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
            {currentIndex + 1} / {totalImages}
          </div>

          {/* Zoom Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute bottom-4 right-4 bg-black/70 hover:bg-black/90 text-white"
            onClick={openLightbox}
            aria-label="ดูภาพขนาดเต็ม"
          >
            <ZoomIn className="w-5 h-5" />
          </Button>

          {/* Navigation Arrows */}
          {totalImages > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white w-12 h-12 rounded-full"
                onClick={goToPrevious}
                aria-label="ภาพก่อนหน้า"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white w-12 h-12 rounded-full"
                onClick={goToNext}
                aria-label="ภาพถัดไป"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </>
          )}
        </div>

        {/* Thumbnail Strip (Desktop) */}
        <div className="hidden md:block bg-black/90 py-4">
          <div className="container mx-auto px-4">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`
                    relative flex-shrink-0 w-24 h-16 rounded overflow-hidden
                    transition-all duration-200
                    ${
                      index === currentIndex
                        ? 'ring-2 ring-orange-500 opacity-100'
                        : 'opacity-60 hover:opacity-100'
                    }
                  `}
                  aria-label={`ดูภาพ ${index + 1}`}
                >
                  <Image
                    src={image.image}
                    alt={`${tourName} - ภาพย่อ ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dot Indicators (Mobile) */}
        <div className="md:hidden absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`
                w-2 h-2 rounded-full transition-all
                ${index === currentIndex ? 'bg-white w-6' : 'bg-white/50'}
              `}
              aria-label={`ดูภาพ ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <LightboxModal
          images={images}
          currentIndex={currentIndex}
          onClose={closeLightbox}
          onPrevious={goToPrevious}
          onNext={goToNext}
          onGoToImage={goToImage}
          tourName={tourName}
        />
      )}
    </>
  );
}

/**
 * Lightbox modal for fullscreen image viewing
 */
function LightboxModal({
  images,
  currentIndex,
  onClose,
  onPrevious,
  onNext,
  onGoToImage,
  tourName,
}) {
  const currentImage = images[currentIndex];
  const totalImages = images.length;

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onPrevious();
    if (e.key === 'ArrowRight') onNext();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-4">
        <div className="flex items-center justify-between">
          <div className="text-white">
            <p className="text-sm text-gray-300">
              {currentIndex + 1} / {totalImages}
            </p>
            <p className="font-medium">{tourName}</p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={onClose}
            aria-label="ปิด"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Main Image */}
      <div className="relative w-full h-full flex items-center justify-center p-4 md:p-16">
        <div className="relative w-full h-full">
          <Image
            src={currentImage.image}
            alt={`${tourName} - รูปภาพ ${currentIndex + 1}`}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>
      </div>

      {/* Navigation Arrows */}
      {totalImages > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white w-14 h-14 rounded-full"
            onClick={onPrevious}
            aria-label="ภาพก่อนหน้า"
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white w-14 h-14 rounded-full"
            onClick={onNext}
            aria-label="ภาพถัดไป"
          >
            <ChevronRight className="w-8 h-8" />
          </Button>
        </>
      )}

      {/* Thumbnail Strip (Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="flex gap-2 justify-center overflow-x-auto scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => onGoToImage(index)}
              className={`
                relative flex-shrink-0 w-16 h-12 md:w-20 md:h-14 rounded overflow-hidden
                transition-all duration-200
                ${
                  index === currentIndex
                    ? 'ring-2 ring-orange-500 opacity-100 scale-110'
                    : 'opacity-60 hover:opacity-100'
                }
              `}
              aria-label={`ดูภาพ ${index + 1}`}
            >
              <Image
                src={image.image}
                alt={`${tourName} - ภาพย่อ ${index + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Simple image grid (alternative layout)
 * Shows first 5 images in a grid pattern
 */
export function ImageGrid({ images = [], tourName, onImageClick }) {
  if (!images || images.length === 0) return null;

  const displayImages = images.slice(0, 5);
  const remainingCount = images.length - 5;

  return (
    <div className="grid grid-cols-4 gap-2 h-96 md:h-[500px]">
      {/* Large image (left) */}
      {displayImages[0] && (
        <button
          onClick={() => onImageClick?.(0)}
          className="col-span-2 row-span-2 relative overflow-hidden rounded-lg group"
        >
          <Image
            src={displayImages[0].image}
            alt={`${tourName} - รูปภาพ 1`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, 33vw"
            priority
          />
        </button>
      )}

      {/* Small images (right) */}
      {displayImages.slice(1, 5).map((image, index) => (
        <button
          key={index + 1}
          onClick={() => onImageClick?.(index + 1)}
          className="col-span-1 relative overflow-hidden rounded-lg group"
        >
          <Image
            src={image.image}
            alt={`${tourName} - รูปภาพ ${index + 2}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 25vw, 16vw"
          />

          {/* "View All" overlay on last image */}
          {index === 3 && remainingCount > 0 && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
              <div className="text-white text-center">
                <p className="text-2xl font-bold">+{remainingCount}</p>
                <p className="text-sm">ภาพทั้งหมด</p>
              </div>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
