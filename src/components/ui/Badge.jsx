import { cx } from '../../lib/format'

const tones = {
  brand: 'bg-mint text-forest',
  success: 'bg-success-soft text-success',
  warn: 'bg-warn-soft text-warn',
  sand: 'bg-sand-soft text-[#7a6636]',
  neutral: 'bg-[#F1F3F2] text-muted',
  outline: 'border border-line bg-white text-muted',
  onImage: 'bg-white/15 text-white backdrop-blur-sm',
}

export default function Badge({ tone = 'brand', icon: Icon, children, className }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[0.8125rem] font-medium leading-none',
        tones[tone],
        className,
      )}
    >
      {Icon ? <Icon size={14} strokeWidth={2.2} className="shrink-0" /> : null}
      {children}
    </span>
  )
}
