// lib/thai-date.js

/**
 * Buddhist Calendar Utilities for Thai Travel App
 *
 * In Thailand, the Buddhist Era (พ.ศ.) is the official calendar system.
 * Buddhist Era = Gregorian Year + 543
 *
 * Example: 2025 CE = 2568 BE (พ.ศ. 2568)
 */

/**
 * Convert Gregorian year to Buddhist Era (พ.ศ.)
 * @param {number} gregorianYear - Year in Gregorian calendar (e.g., 2025)
 * @returns {number} Buddhist Era year (e.g., 2568)
 */
export function toBuddhistYear(gregorianYear) {
  return gregorianYear + 543;
}

/**
 * Convert Buddhist Era year to Gregorian
 * @param {number} buddhistYear - Year in Buddhist Era (e.g., 2568)
 * @returns {number} Gregorian year (e.g., 2025)
 */
export function toGregorianYear(buddhistYear) {
  return buddhistYear - 543;
}

/**
 * Thai month names (full)
 */
export const THAI_MONTHS_FULL = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
];

/**
 * Thai month names (abbreviated)
 */
export const THAI_MONTHS_SHORT = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
];

/**
 * Thai day names (full)
 */
export const THAI_DAYS_FULL = [
  'วันอาทิตย์',
  'วันจันทร์',
  'วันอังคาร',
  'วันพุธ',
  'วันพฤหัสบดี',
  'วันศุกร์',
  'วันเสาร์',
];

/**
 * Thai day names (abbreviated)
 */
export const THAI_DAYS_SHORT = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

/**
 * Format date to Thai Buddhist calendar format
 *
 * @param {Date|string} date - Date to format
 * @param {object} options - Formatting options
 * @param {boolean} options.short - Use abbreviated month names (default: false)
 * @param {boolean} options.shortYear - Use 2-digit year (68 instead of 2568) (default: false)
 * @param {boolean} options.includeDay - Include day of week (default: false)
 * @returns {string} Formatted Thai date
 *
 * @example
 * formatThaiDate(new Date('2025-02-15'))
 * // "15 กุมภาพันธ์ 2568"
 *
 * formatThaiDate(new Date('2025-02-15'), { short: true })
 * // "15 ก.พ. 2568"
 *
 * formatThaiDate(new Date('2025-02-15'), { short: true, shortYear: true })
 * // "15 ก.พ. 68"
 *
 * formatThaiDate(new Date('2025-02-15'), { includeDay: true })
 * // "วันเสาร์ที่ 15 กุมภาพันธ์ 2568"
 */
export function formatThaiDate(date, options = {}) {
  const { short = false, shortYear = false, includeDay = false } = options;
  const d = new Date(date);

  if (isNaN(d.getTime())) {
    return 'วันที่ไม่ถูกต้อง';
  }

  const day = d.getDate();
  const month = short ? THAI_MONTHS_SHORT[d.getMonth()] : THAI_MONTHS_FULL[d.getMonth()];
  const buddhistYear = toBuddhistYear(d.getFullYear());
  const year = shortYear ? String(buddhistYear).slice(-2) : buddhistYear;

  let formatted = `${day} ${month} ${year}`;

  if (includeDay) {
    const dayName = THAI_DAYS_FULL[d.getDay()];
    formatted = `${dayName}ที่ ${formatted}`;
  }

  return formatted;
}

/**
 * Format date range in Thai
 *
 * @param {Date|string} startDate - Start date
 * @param {Date|string} endDate - End date
 * @param {object} options - Formatting options
 * @param {boolean} options.short - Use abbreviated month names (default: true)
 * @returns {string} Formatted date range
 *
 * @example
 * formatThaiDateRange('2025-02-15', '2025-02-18')
 * // "15-18 ก.พ. 2568"
 *
 * formatThaiDateRange('2025-02-28', '2025-03-05')
 * // "28 ก.พ. - 5 มี.ค. 2568"
 *
 * formatThaiDateRange('2024-12-30', '2025-01-02')
 * // "30 ธ.ค. 2567 - 2 ม.ค. 2568"
 */
export function formatThaiDateRange(startDate, endDate, options = {}) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return 'ช่วงวันที่ไม่ถูกต้อง';
  }

  const { short = true } = options;

  // Same day
  if (start.toDateString() === end.toDateString()) {
    return formatThaiDate(start, { short });
  }

  // Same month and year
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    const startDay = start.getDate();
    const endDay = end.getDate();
    const month = short ? THAI_MONTHS_SHORT[start.getMonth()] : THAI_MONTHS_FULL[start.getMonth()];
    const year = toBuddhistYear(start.getFullYear());

    return `${startDay}-${endDay} ${month} ${year}`;
  }

  // Same year, different months
  if (start.getFullYear() === end.getFullYear()) {
    const startDay = start.getDate();
    const startMonth = short
      ? THAI_MONTHS_SHORT[start.getMonth()]
      : THAI_MONTHS_FULL[start.getMonth()];
    const endDay = end.getDate();
    const endMonth = short ? THAI_MONTHS_SHORT[end.getMonth()] : THAI_MONTHS_FULL[end.getMonth()];
    const year = toBuddhistYear(start.getFullYear());

    return `${startDay} ${startMonth} - ${endDay} ${endMonth} ${year}`;
  }

  // Different years
  return `${formatThaiDate(start, { short })} - ${formatThaiDate(end, { short })}`;
}

/**
 * Get current Buddhist year
 * @returns {number} Current Buddhist year
 *
 * @example
 * getCurrentBuddhistYear()
 * // 2568 (if current year is 2025)
 */
export function getCurrentBuddhistYear() {
  return toBuddhistYear(new Date().getFullYear());
}

/**
 * Parse Thai date string to Date object
 *
 * @param {string} thaiDateStr - Thai date string (e.g., "15 ก.พ. 2568")
 * @returns {Date|null} Date object or null if invalid
 *
 * @example
 * parseThaiDate("15 ก.พ. 2568")
 * // Date object for Feb 15, 2025
 */
export function parseThaiDate(thaiDateStr) {
  try {
    // Extract day, month, year from Thai date string
    const parts = thaiDateStr.trim().split(/\s+/);
    if (parts.length < 3) return null;

    const day = parseInt(parts[0], 10);
    const monthStr = parts[1];
    const yearPart = parts[parts.length - 1]; // Last part is year
    const year = parseInt(yearPart, 10);

    // Find month index
    let monthIndex = THAI_MONTHS_SHORT.indexOf(monthStr);
    if (monthIndex === -1) {
      monthIndex = THAI_MONTHS_FULL.indexOf(monthStr);
    }
    if (monthIndex === -1) return null;

    // Convert Buddhist year to Gregorian if needed
    const gregorianYear = year > 2400 ? toGregorianYear(year) : year;

    return new Date(gregorianYear, monthIndex, day);
  } catch (error) {
    console.error('Error parsing Thai date:', error);
    return null;
  }
}

/**
 * Format time in Thai 24-hour format
 *
 * @param {Date|string} date - Date object or time string
 * @returns {string} Formatted time (e.g., "14:30 น.")
 *
 * @example
 * formatThaiTime(new Date('2025-02-15T14:30:00'))
 * // "14:30 น."
 */
export function formatThaiTime(date) {
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return 'เวลาไม่ถูกต้อง';
  }

  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');

  return `${hours}:${minutes} น.`;
}

/**
 * Format datetime in Thai format
 *
 * @param {Date|string} date - Date to format
 * @param {object} options - Formatting options
 * @returns {string} Formatted datetime
 *
 * @example
 * formatThaiDateTime(new Date('2025-02-15T14:30:00'))
 * // "15 ก.พ. 2568 เวลา 14:30 น."
 */
export function formatThaiDateTime(date, options = {}) {
  const dateStr = formatThaiDate(date, { ...options, short: true });
  const timeStr = formatThaiTime(date);

  return `${dateStr} เวลา ${timeStr}`;
}

/**
 * Get relative time in Thai (e.g., "2 วันที่แล้ว")
 *
 * @param {Date|string} date - Past or future date
 * @returns {string} Relative time string
 *
 * @example
 * getRelativeTime(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000))
 * // "2 วันที่แล้ว"
 */
export function getRelativeTime(date) {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 60) return 'เมื่อสักครู่';
  if (diffMin < 60) return `${diffMin} นาทีที่แล้ว`;
  if (diffHour < 24) return `${diffHour} ชั่วโมงที่แล้ว`;
  if (diffDay < 30) return `${diffDay} วันที่แล้ว`;
  if (diffMonth < 12) return `${diffMonth} เดือนที่แล้ว`;
  return `${diffYear} ปีที่แล้ว`;
}

/**
 * Check if date is within Songkran period (April 13-15)
 *
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if during Songkran
 */
export function isSongkran(date) {
  const d = new Date(date);
  const month = d.getMonth();
  const day = d.getDate();

  return month === 3 && day >= 13 && day <= 15; // April 13-15
}

/**
 * Check if date is during Thai New Year season (Dec 28 - Jan 3)
 *
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if during New Year season
 */
export function isNewYearSeason(date) {
  const d = new Date(date);
  const month = d.getMonth();
  const day = d.getDate();

  return (month === 11 && day >= 28) || (month === 0 && day <= 3); // Dec 28 - Jan 3
}

/**
 * Get festival name for a date (if applicable)
 *
 * @param {Date|string} date - Date to check
 * @returns {string|null} Festival name or null
 *
 * @example
 * getFestivalName(new Date('2025-04-13'))
 * // "สงกรานต์"
 */
export function getFestivalName(date) {
  const d = new Date(date);

  if (isSongkran(d)) {
    return 'สงกรานต์';
  }

  if (isNewYearSeason(d)) {
    return 'ปีใหม่';
  }

  // Add more festivals as needed
  const month = d.getMonth();
  const day = d.getDate();

  // Loy Krathong (varies by year, typically November full moon)
  // Valentine's Day
  if (month === 1 && day === 14) {
    return 'วาเลนไทน์';
  }

  return null;
}
