// components/OptimizedImage.jsx
import Image from 'next/image';

/**
 * Optimized image wrapper component with Next.js 15 best practices
 *
 * Features:
 * - Automatic aspect ratio handling
 * - Smart sizes attribute generation
 * - Built-in shimmer placeholder
 * - Thai alt text support
 * - Priority loading detection
 * - Responsive image optimization
 *
 * @param {string} src - Image source URL
 * @param {string} alt - Alt text in Thai
 * @param {string} aspectRatio - Aspect ratio ("16/9", "4/3", "square", "21/9")
 * @param {boolean} priority - Load with priority (use for above-fold only)
 * @param {string} sizes - Custom sizes attribute (auto-generated if not provided)
 * @param {number} quality - Image quality 1-100 (default: 75)
 * @param {string} className - Additional CSS classes
 * @param {string} objectFit - CSS object-fit value (default: "cover")
 * @param {Function} onClick - Click handler
 * @param {boolean} showPlaceholder - Show shimmer placeholder (default: true)
 */
export function OptimizedImage({
  src,
  alt,
  aspectRatio = '4/3',
  priority = false,
  sizes,
  quality = 75,
  className = '',
  objectFit = 'cover',
  onClick,
  showPlaceholder = true,
}) {
  // Convert aspect ratio to Tailwind class
  const aspectClass = getAspectClass(aspectRatio);

  // Generate default sizes if not provided
  const imageSizes = sizes || getDefaultSizes(aspectRatio);

  // Generate placeholder dimensions
  const [w, h] = getPlaceholderDimensions(aspectRatio);

  return (
    <div className={`relative ${aspectClass} overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={imageSizes}
        quality={quality}
        priority={priority}
        placeholder={showPlaceholder ? 'blur' : 'empty'}
        blurDataURL={showPlaceholder ? shimmer(w, h) : undefined}
        className={`object-${objectFit} ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
      />
    </div>
  );
}

/**
 * Convert aspect ratio string to Tailwind class
 */
function getAspectClass(ratio) {
  const ratioMap = {
    'square': 'aspect-square',
    '1/1': 'aspect-square',
    '16/9': 'aspect-[16/9]',
    '4/3': 'aspect-[4/3]',
    '3/2': 'aspect-[3/2]',
    '21/9': 'aspect-[21/9]',
    '2/1': 'aspect-[2/1]',
  };

  return ratioMap[ratio] || `aspect-[${ratio}]`;
}

/**
 * Get default sizes attribute based on aspect ratio and common layouts
 */
function getDefaultSizes(aspectRatio) {
  const sizesMap = {
    // Hero images - full width
    '16/9': '100vw',
    '21/9': '100vw',

    // Tour cards - responsive grid (1 col mobile, 2 col tablet, 3 col desktop)
    '4/3': '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
    '3/2': '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',

    // Square images - grid layout
    'square': '(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw',
    '1/1': '(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw',

    // Default
    'default': '(max-width: 768px) 100vw, 50vw',
  };

  return sizesMap[aspectRatio] || sizesMap['default'];
}

/**
 * Get placeholder dimensions based on aspect ratio
 */
function getPlaceholderDimensions(aspectRatio) {
  const dimensionsMap = {
    '16/9': [1600, 900],
    '21/9': [2100, 900],
    '4/3': [1200, 900],
    '3/2': [1200, 800],
    'square': [900, 900],
    '1/1': [900, 900],
    '2/1': [1200, 600],
  };

  return dimensionsMap[aspectRatio] || [1200, 900];
}

/**
 * Generate shimmer placeholder SVG as base64
 * Creates animated loading placeholder
 */
function shimmer(w, h) {
  return `data:image/svg+xml;base64,${toBase64(
    `<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <defs>
        <linearGradient id="g">
          <stop stop-color="#f3f4f6" offset="20%" />
          <stop stop-color="#e5e7eb" offset="50%" />
          <stop stop-color="#f3f4f6" offset="70%" />
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="#f3f4f6" />
      <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
      <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
    </svg>`
  )}`;
}

/**
 * Convert string to base64
 */
function toBase64(str) {
  return typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str);
}

/**
 * Tour Card Image Component
 * Specialized wrapper for tour listing cards
 */
export function TourCardImage({ tour, priority = false, className = '' }) {
  return (
    <OptimizedImage
      src={tour.image}
      alt={`${tour.name} - รูปภาพทัวร์`}
      aspectRatio="4/3"
      priority={priority}
      quality={75}
      className={className}
    />
  );
}

/**
 * Hero Image Component
 * Specialized wrapper for hero/banner sections
 */
export function HeroImage({ src, alt, aspectRatio = '16/9', className = '' }) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      aspectRatio={aspectRatio}
      priority={true} // Hero images should always load first
      quality={85} // Higher quality for large hero images
      className={className}
    />
  );
}

/**
 * Thumbnail Image Component
 * Specialized wrapper for small thumbnails/icons
 */
export function ThumbnailImage({ src, alt, size = 'md', className = '' }) {
  const sizeMap = {
    xs: { quality: 60, sizes: '64px' },
    sm: { quality: 60, sizes: '96px' },
    md: { quality: 70, sizes: '128px' },
    lg: { quality: 75, sizes: '256px' },
  };

  const config = sizeMap[size] || sizeMap['md'];

  return (
    <OptimizedImage
      src={src}
      alt={alt}
      aspectRatio="square"
      priority={false}
      quality={config.quality}
      sizes={config.sizes}
      className={className}
    />
  );
}

/**
 * Gallery Image Component
 * Specialized wrapper for image galleries
 */
export function GalleryImage({
  src,
  alt,
  index = 0,
  aspectRatio = 'square',
  onClick,
  className = '',
}) {
  // First 6 images in gallery load with priority
  const shouldPrioritize = index < 6;

  return (
    <OptimizedImage
      src={src}
      alt={alt}
      aspectRatio={aspectRatio}
      priority={shouldPrioritize}
      quality={80}
      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
      onClick={onClick}
      className={className}
    />
  );
}

/**
 * Background Image Component
 * For decorative background images with overlay
 */
export function BackgroundImage({
  src,
  alt = '',
  overlay = true,
  overlayOpacity = 60,
  children,
  className = '',
}) {
  return (
    <div className={`relative ${className}`}>
      <OptimizedImage
        src={src}
        alt={alt}
        aspectRatio="16/9"
        priority={false}
        quality={70} // Lower quality for backgrounds
        className="absolute inset-0"
      />

      {overlay && (
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity / 100 }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Usage Examples:
 *
 * // Tour Card
 * <TourCardImage tour={tour} priority={index < 3} />
 *
 * // Hero Section
 * <HeroImage
 *   src="/hero.jpg"
 *   alt="ทัวร์ญี่ปุ่น โตเกียว โอซาก้า"
 *   aspectRatio="16/9"
 * />
 *
 * // Thumbnail
 * <ThumbnailImage
 *   src="/avatar.jpg"
 *   alt="ผู้ใช้"
 *   size="md"
 * />
 *
 * // Gallery
 * <GalleryImage
 *   src={image.url}
 *   alt={image.caption}
 *   index={index}
 *   onClick={() => openLightbox(index)}
 * />
 *
 * // Background with overlay
 * <BackgroundImage
 *   src="/destination.jpg"
 *   overlay={true}
 *   overlayOpacity={50}
 * >
 *   <h1>ทัวร์ญี่ปุ่น</h1>
 * </BackgroundImage>
 */
