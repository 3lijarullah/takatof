import { BRAND } from '../../data/media'
import { cx } from '../../lib/format'

/**
 * شعار تكاتف — يُستخدم ملف العلامة الرسمي كما هو.
 * `variant`: lockup (علامة + اسم، للهيدر) · full (مع العبارة) · mark (العلامة وحدها)
 * الارتفاع يقود الحجم، والعرض تلقائي، فتبقى النسبة سليمة دائمًا.
 */
const SRC = {
  lockup: BRAND.logoLockup,
  full: BRAND.logoFull,
  mark: BRAND.logoMark,
}

export function LogoMark({ size = 32, className }) {
  return (
    <img
      src={BRAND.logoMark}
      alt={BRAND.name}
      width={size}
      height={size}
      className={cx('block w-auto shrink-0 object-contain', className)}
      style={{ height: size }}
    />
  )
}

export default function Logo({ variant = 'lockup', height = 34, className, priority = false }) {
  return (
    <img
      src={SRC[variant] ?? SRC.lockup}
      alt={variant === 'full' ? `${BRAND.name} — ${BRAND.tagline}` : BRAND.name}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={cx('block w-auto max-w-full shrink-0 object-contain', className)}
      style={{ height }}
    />
  )
}
