import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Button from '../ui/Button'
import ImageSlot from '../ui/ImageSlot'
import SectionLabel from '../ui/SectionLabel'
import { HERO } from '../../data/landing'
import { PROJECT_FACTS } from '../../data/project'
import { BRAND } from '../../data/media'
import { cx, num } from '../../lib/format'

const ease = [0.22, 1, 0.36, 1]
const up = (d = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease },
})

export default function Hero() {
  return (
    <section id="top" className="relative weave">
      <div className="grid lg:grid-cols-[1.02fr_1fr]">
        {/* النص */}
        <div className="edge-start order-1 flex items-center pe-5 pt-28 md:pe-10 md:pt-32 lg:pe-14 lg:pt-36">
          <div className="w-full max-w-[38rem] pb-12 lg:pb-20">
            <motion.div {...up(0)}>
              <SectionLabel>{HERO.eyebrow}</SectionLabel>
            </motion.div>

            <motion.h1
              {...up(0.06)}
              className="mt-7 font-bold text-forest"
              style={{ fontSize: 'clamp(42px, 5vw, 72px)', lineHeight: 1.14 }}
            >
              {HERO.headline}
            </motion.h1>

            <motion.p
              {...up(0.12)}
              className="mt-7 max-w-[46ch] text-[1.0625rem] leading-[1.95] text-muted"
            >
              {HERO.subheading}
            </motion.p>

            <motion.div {...up(0.18)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button to="/app" size="lg" className="group">
                {HERO.primaryCta}
                <ArrowLeft
                  size={19}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Button>
              <Button href="#how" variant="secondary" size="lg">
                {HERO.secondaryCta}
              </Button>
            </motion.div>

            <motion.p {...up(0.24)} className="mt-8 text-[0.9375rem] font-medium text-primary">
              {BRAND.tagline}
            </motion.p>
          </div>
        </div>

        {/* رندر المشروع */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease }}
          className="order-2 lg:min-h-[38rem] lg:pt-[4.5rem]"
        >
          <ImageSlot
            slot="hero"
            overlay="soft"
            rounded={false}
            className="h-[16rem] w-full sm:h-[24rem] lg:h-full lg:rounded-s-[16px]"
          />
        </motion.div>
      </div>

      {/* أرقام المشروع التجريبي */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="shell"
      >
        <dl className="grid border-t border-line sm:grid-cols-3">
          {PROJECT_FACTS.map((f, i) => (
            <div
              key={f.id}
              className={cx(
                'py-7 sm:py-9',
                i > 0 && 'border-t border-line sm:border-t-0 sm:border-s sm:ps-8',
                i < PROJECT_FACTS.length - 1 && 'sm:pe-8',
              )}
            >
              <dt className="flex items-baseline gap-2">
                <span className="num text-[2rem] font-bold leading-none text-forest sm:text-[2.25rem]">
                  {num(f.value)}
                </span>
                <span className="text-[1rem] font-medium text-forest">{f.unit}</span>
              </dt>
              <dd className="mt-2.5 text-[0.9375rem] text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}
