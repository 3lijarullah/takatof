import { MEDIA } from '../../data/media'
import { cx } from '../../lib/format'

const overlays = {
  none: null,
  bottom: 'bg-gradient-to-t from-[#0b201c]/80 via-[#0b201c]/25 to-transparent',
  soft: 'bg-gradient-to-t from-[#0b201c]/45 via-transparent to-transparent',
  full: 'bg-[#0b201c]/35',
}

/** خانة صورة معمارية من رندرات المشروع الرسمية. */
export default function ImageSlot({ slot, className, overlay = 'none', rounded = true, children }) {
  const media = MEDIA[slot] ?? MEDIA.hero

  return (
    <figure
      className={cx(
        'relative m-0 overflow-hidden bg-mint',
        rounded && 'rounded-[16px]',
        className,
      )}
    >
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: media.focus ?? '50% 50%' }}
      />

      {overlays[overlay] ? (
        <span aria-hidden="true" className={cx('absolute inset-0', overlays[overlay])} />
      ) : null}

      {children}
    </figure>
  )
}
