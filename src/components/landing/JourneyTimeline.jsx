import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { PUBLIC_JOURNEY } from '../../data/journey'
import { cx } from '../../lib/format'

export default function JourneyTimeline() {
  const [active, setActive] = useState(0)
  const stage = PUBLIC_JOURNEY[active]

  return (
    <section id="how" className="border-t border-line bg-white py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionLabel>الرحلة</SectionLabel>
          <h2 className="mt-6 text-[1.875rem] font-semibold leading-tight text-forest sm:text-[2.25rem]">
            كيف يعمل تكاتف؟
          </h2>
          <p className="mt-5 max-w-[54ch] text-[1.0625rem] leading-[1.95] text-muted">
            سبع مراحل مترابطة، كل مرحلة تبني على التي قبلها. اضغط على أي مرحلة لتفاصيلها.
          </p>
        </Reveal>

        {/* أفقي — الشاشات الكبيرة */}
        <Reveal delay={0.06}>
          <div className="mt-14 hidden md:block">
            <div className="relative">
              <div className="absolute inset-x-0 top-[1.25rem] h-[2px] bg-line" />
              <motion.div
                className="absolute top-[1.25rem] right-0 h-[2px] bg-primary"
                initial={false}
                animate={{ width: `${(active / (PUBLIC_JOURNEY.length - 1)) * 100}%` }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="relative grid grid-cols-7">
                {PUBLIC_JOURNEY.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className="group flex flex-col items-center gap-3 text-center"
                  >
                    <span
                      className={cx(
                        'flex h-10 w-10 items-center justify-center rounded-full border-2 text-[0.875rem] font-semibold transition-all duration-200',
                        i <= active
                          ? 'border-primary bg-primary text-white'
                          : 'border-line bg-white text-muted group-hover:border-primary/50',
                      )}
                    >
                      <span className="num">{i + 1}</span>
                    </span>
                    <span
                      className={cx(
                        'text-[0.9375rem] transition-colors',
                        i === active ? 'font-medium text-forest' : 'text-muted',
                      )}
                    >
                      {s.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-9 min-h-[6rem] rounded-[16px] bg-mint/60 px-8 py-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-[1.125rem] font-semibold text-forest">{stage.label}</h3>
                  <p className="mt-2 max-w-[70ch] text-[1rem] leading-[1.9] text-muted">
                    {stage.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* عمودي — الجوال */}
        <div className="mt-10 md:hidden">
          {PUBLIC_JOURNEY.map((s, i) => {
            const open = active === i
            return (
              <div key={s.id} className="relative ps-11">
                {i < PUBLIC_JOURNEY.length - 1 ? (
                  <span
                    className={cx(
                      'absolute right-[1.1875rem] top-10 bottom-0 w-[2px]',
                      i < active ? 'bg-primary' : 'bg-line',
                    )}
                  />
                ) : null}
                <button
                  type="button"
                  onClick={() => setActive(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex min-h-[3rem] w-full items-center gap-3 py-2.5 text-right"
                >
                  <span
                    className={cx(
                      'absolute right-0 flex h-10 w-10 items-center justify-center rounded-full border-2 text-[0.875rem] font-semibold transition-colors',
                      i <= active
                        ? 'border-primary bg-primary text-white'
                        : 'border-line bg-white text-muted',
                    )}
                  >
                    <span className="num">{i + 1}</span>
                  </span>
                  <span className="flex-1 text-[1.0625rem] font-medium text-forest">{s.label}</span>
                  <ChevronLeft
                    size={18}
                    className={cx(
                      'text-muted transition-transform duration-200',
                      open && '-rotate-90',
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-[0.9375rem] leading-[1.85] text-muted">
                        {s.description}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
