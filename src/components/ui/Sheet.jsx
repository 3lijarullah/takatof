import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

/**
 * لوحة جانبية على الشاشات الكبيرة، وBottom Sheet على الجوال.
 * تُستخدم لتفاصيل الأرض وللفلاتر.
 */
export default function Sheet({ open, onClose, title, children, footer, desktopSide = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[1200]">
          <motion.button
            type="button"
            aria-label="إغلاق"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className={
              'absolute inset-0 bg-ink/35 backdrop-blur-[1px] ' +
              (desktopSide ? 'md:bg-ink/15' : '')
            }
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            className={
              'absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-3xl bg-white shadow-[0_-8px_40px_-12px_rgba(21,34,31,0.25)] ' +
              (desktopSide
                ? 'md:inset-y-0 md:bottom-auto md:left-auto md:right-0 md:h-full md:max-h-none md:w-[26rem] md:rounded-none md:rounded-l-3xl md:shadow-[-8px_0_40px_-16px_rgba(21,34,31,0.2)]'
                : 'md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[32rem] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[16px]')
            }
            style={desktopSide ? undefined : undefined}
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 pb-4 pt-3">
              <div className="flex-1">
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line md:hidden" />
                <h3 className="text-lg font-semibold text-ink">{title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#F1F4F3] hover:text-ink"
              >
                <X size={20} />
              </button>
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              {children}
            </div>

            {footer ? (
              <div className="safe-b shrink-0 border-t border-line bg-white px-5 pt-4">{footer}</div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
