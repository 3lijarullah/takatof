import { cx } from '../../lib/format'

/**
 * تسمية قسم: خط شعري + نص.
 * لا نستخدم تباعد الحروف لأن العربية خط متصل ويتشوّه به.
 */
export default function SectionLabel({ children, tone = 'dark', className }) {
  const dark = tone === 'dark'
  return (
    <div className={cx('flex items-center gap-3', className)}>
      <span className={cx('h-px w-8 shrink-0', dark ? 'bg-primary/45' : 'bg-white/45')} />
      <span className={cx('text-[0.875rem] font-medium', dark ? 'text-primary' : 'text-white/85')}>
        {children}
      </span>
    </div>
  )
}
