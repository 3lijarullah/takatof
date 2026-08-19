import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import PhoneMockup from '../illustrations/PhoneMockup'
import { PREVIEW_SCREENS } from './PreviewScreens'
import { PREVIEW_TABS } from '../../data/landing'
import { cx } from '../../lib/format'

export default function ProductPreview() {
  const [active, setActive] = useState('group')
  const tab = PREVIEW_TABS.find((t) => t.id === active)
  const Screen = PREVIEW_SCREENS[active]

  return (
    <section id="preview" className="border-t border-line bg-white py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionLabel>المنتج</SectionLabel>
          <h2 className="mt-6 max-w-[24ch] text-[1.875rem] font-semibold leading-tight text-forest sm:text-[2.25rem]">
            شاهد رحلة التملك قبل أن تبدأ
          </h2>
          <p className="mt-5 max-w-[54ch] text-[1.0625rem] leading-[1.95] text-muted">
            كل مرحلة في تكاتف مصممة لتُتخذ فيها قرار واحد واضح. تنقّل بين المراحل لترى الواجهة
            الحقيقية.
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-[1fr_auto] lg:gap-20">
          <Reveal delay={0.06} className="order-2 min-w-0 lg:order-1">
            <div className="no-scrollbar -mx-5 flex max-w-[100vw] gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:max-w-none lg:flex-col lg:overflow-visible lg:px-0">
              {PREVIEW_TABS.map((t) => {
                const on = t.id === active
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActive(t.id)}
                    aria-pressed={on}
                    className={cx(
                      'min-h-[2.75rem] shrink-0 rounded-[12px] px-5 py-3 text-right text-[0.9375rem] font-medium transition-all duration-200 lg:w-full lg:shrink lg:px-6 lg:py-4',
                      on
                        ? 'bg-primary text-white'
                        : 'bg-mint/60 text-muted hover:bg-mint hover:text-forest',
                    )}
                  >
                    <span className="block">{t.label}</span>
                    <span
                      className={cx(
                        'mt-1 hidden text-[0.875rem] font-normal leading-snug lg:block',
                        on ? 'text-white/75' : 'text-muted/85',
                      )}
                    >
                      {t.heading}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-7 hidden min-h-[3.5rem] lg:block">
              <AnimatePresence mode="wait">
                <motion.p
                  key={tab.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                  className="max-w-[44ch] text-[1rem] leading-[1.9] text-muted"
                >
                  {tab.text}
                </motion.p>
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 min-w-0 lg:order-2">
            <div className="relative mx-auto w-fit">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[32px] bg-mint/50 sm:-inset-10"
              />
              <PhoneMockup width={272} className="relative sm:hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    <Screen />
                  </motion.div>
                </AnimatePresence>
              </PhoneMockup>
              <PhoneMockup width={306} className="relative hidden sm:block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`lg-${active}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    <Screen />
                  </motion.div>
                </AnimatePresence>
              </PhoneMockup>
            </div>

            <p className="mt-6 text-center text-[0.9375rem] leading-relaxed text-muted lg:hidden">
              {tab.text}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
