import { useState, useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { cx } from '../../lib/format'

export default function Accordion({ title, subtitle, children, defaultOpen = false, className }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()

  return (
    <div className={cx('rounded-[12px] border border-line bg-white', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right min-h-[3.5rem]"
      >
        <span className="flex flex-col">
          <span className="font-medium text-ink">{title}</span>
          {subtitle ? <span className="mt-0.5 text-sm text-muted">{subtitle}</span> : null}
        </span>
        <ChevronDown
          size={20}
          className={cx('shrink-0 text-muted transition-transform duration-300', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-line px-5 py-4">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
