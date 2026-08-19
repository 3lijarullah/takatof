import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { NAV_LINKS } from '../../data/landing'
import { cx } from '../../lib/format'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-[900] transition-colors duration-300',
        scrolled ? 'border-b border-line bg-warm/92 backdrop-blur-xl' : 'bg-warm',
      )}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" aria-label="تكاتف — الصفحة الرئيسية" className="flex items-center">
          <Logo variant="lockup" height={36} priority />
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1 text-[0.9375rem] text-muted transition-colors hover:text-forest"
            >
              {l.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-primary transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Button to="/app" variant="quiet" size="sm" className="px-0">
            تسجيل الدخول
          </Button>
          <Button to="/app" size="sm">
            ابدأ رحلة التملك
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="فتح القائمة"
          className="-me-2 flex h-11 w-11 items-center justify-center rounded-[12px] text-forest transition-colors hover:bg-mint lg:hidden"
        >
          <Menu size={22} strokeWidth={1.8} />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[950] bg-warm lg:hidden"
          >
            <div className="shell flex h-[4.5rem] items-center justify-between">
              <Logo variant="lockup" height={36} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق القائمة"
                className="-me-2 flex h-11 w-11 items-center justify-center rounded-[12px] text-forest"
              >
                <X size={22} strokeWidth={1.8} />
              </button>
            </div>

            <div className="shell mt-8 flex flex-col">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.25 }}
                  className="border-b border-line py-5 text-[1.375rem] font-semibold text-forest"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-9 flex flex-col gap-3">
                <Button to="/app" size="lg" full>
                  ابدأ رحلة التملك
                </Button>
                <Button to="/app" variant="secondary" size="lg" full>
                  تسجيل الدخول
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
