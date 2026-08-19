import { cx } from '../../lib/format'

const CONTENT_WIDTH = 300

/**
 * إطار جهاز محمول لعرض واجهات التطبيق.
 * المحتوى يُبنى دائمًا بعرض ثابت (300px) ثم يُقاس بالتحجيم، فتبقى النسب
 * والأسطر متطابقة مهما تغيّر حجم الإطار.
 */
export default function PhoneMockup({ children, className, width = 300 }) {
  const s = width / CONTENT_WIDTH
  const pad = 9 * s
  const screenW = width - pad * 2
  const scale = screenW / CONTENT_WIDTH
  const contentH = (CONTENT_WIDTH * 19) / 9

  return (
    <div className={cx('relative', className)} style={{ width }}>
      <div
        className="bg-ink shadow-[0_30px_70px_-25px_rgba(21,34,31,0.5),0_0_0_1px_rgba(21,34,31,0.06)]"
        style={{ borderRadius: 46 * s, padding: pad }}
      >
        <div
          className="relative overflow-hidden bg-white"
          style={{ borderRadius: 38 * s, width: screenW, height: (screenW * 19) / 9 }}
        >
          <div
            className="absolute right-0 top-0 origin-top-right"
            style={{ width: CONTENT_WIDTH, height: contentH, transform: `scale(${scale})` }}
          >
            {/* Dynamic island */}
            <div className="absolute left-1/2 top-2 z-30 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-ink" />

            {/* شريط الحالة */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-[42px] items-center justify-between px-4 pt-1.5 text-[11px] font-semibold text-ink">
              <span className="flex items-center gap-1" aria-hidden="true">
                <svg width="15" height="11" viewBox="0 0 17 12" fill="currentColor">
                  <rect x="0" y="8" width="3" height="4" rx="1" />
                  <rect x="4.5" y="5.5" width="3" height="6.5" rx="1" />
                  <rect x="9" y="3" width="3" height="9" rx="1" />
                  <rect x="13.5" y="0.5" width="3" height="11.5" rx="1" opacity="0.35" />
                </svg>
                <svg width="16" height="10" viewBox="0 0 22 11" fill="none">
                  <rect
                    x="0.5"
                    y="0.5"
                    width="17"
                    height="10"
                    rx="3"
                    stroke="currentColor"
                    opacity="0.4"
                  />
                  <rect x="2" y="2" width="12" height="7" rx="1.6" fill="currentColor" />
                  <path d="M19.5 4v3a2 2 0 0 0 0-3Z" fill="currentColor" opacity="0.4" />
                </svg>
              </span>
              <span className="num ltr tracking-tight">9:41</span>
            </div>

            {/* المحتوى */}
            <div className="absolute inset-0 overflow-hidden pt-[42px]">{children}</div>

            {/* Home indicator */}
            <div className="absolute bottom-1.5 left-1/2 z-30 h-[4px] w-[110px] -translate-x-1/2 rounded-full bg-ink/25" />
          </div>
        </div>
      </div>
    </div>
  )
}
