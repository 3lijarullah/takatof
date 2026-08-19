import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Share2, Link2, ArrowLeft, CircleCheck } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import Screen from '../components/app/Screen'
import Celebration from '../components/app/Celebration'
import ImageSlot from '../components/ui/ImageSlot'
import Button from '../components/ui/Button'
import { JOURNEY_STAGES } from '../data/journey'
import { USER } from '../data/group'
import { useJourney } from '../lib/journeyStore'
import { PROJECT_FACTS, projectNameFor, projectShortNameFor } from '../data/project'
import { BRAND } from '../data/media'
import { num } from '../lib/format'

export default function CompleteScreen() {
  const [copied, setCopied] = useState(false)
  const { land } = useJourney()

  const share = async () => {
    const url = typeof window !== 'undefined' ? window.location.origin : ''
    const payload = {
      title: `تكاتف — ${BRAND.tagline}`,
      text: `أكملت رحلة التملك وانضممت إلى ${projectNameFor(land)} عبر منصة تكاتف.`,
      url,
    }
    try {
      if (navigator.share) {
        await navigator.share(payload)
        return
      }
    } catch {
      /* ألغى المستخدم المشاركة */
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <AppHeader title="اكتملت الرحلة" showBack={false} />

      <div className="relative">
        <Celebration />

        <Screen className="relative pb-[6.5rem] md:pb-16">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18, delay: 0.15 }}
            className="mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white"
          >
            <CircleCheck size={40} strokeWidth={2} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-7 text-center"
          >
            <h1 className="text-[1.875rem] font-bold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
              اكتملت رحلة التملك
            </h1>
            <p className="mt-3 text-[1.25rem] font-semibold text-primary">مبروك {USER.firstName}</p>
            <p className="mx-auto mt-4 max-w-[44ch] text-[1rem] leading-[1.85] text-muted">
              تم تأكيد تمويلك واكتمال انضمامك إلى {projectNameFor(land)}.
            </p>
          </motion.div>

          {/* الرحلة كاملة */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 rounded-[16px] border border-line bg-white px-6 py-6"
          >
            <h2 className="text-[0.9375rem] font-semibold text-ink">رحلتك كاملة</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {JOURNEY_STAGES.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.62 + i * 0.07 }}
                  className="flex items-center gap-3 text-[0.9375rem] text-ink"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check size={13} strokeWidth={3.5} />
                  </span>
                  {s.label}
                </motion.li>
              ))}
            </ul>
          </motion.section>

          {/* المشروع */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-6 overflow-hidden rounded-[16px] border border-line bg-white"
          >
            <ImageSlot slot="complete" overlay="bottom" rounded={false} className="h-[13rem] w-full sm:h-[17rem]">
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="text-[0.8125rem] text-white/75">مشروعك</div>
                <div className="mt-1 text-[1.375rem] font-bold text-white">{projectShortNameFor(land)}</div>
              </div>
            </ImageSlot>

            <div className="grid grid-cols-3 divide-x divide-x-reverse divide-line">
              {PROJECT_FACTS.map((s) => (
                <div key={s.id} className="px-3 py-6 text-center">
                  <div className="num text-[1.5rem] font-bold leading-none text-primary">
                    {num(s.value)}
                  </div>
                  <div className="mt-2 text-[0.8125rem] leading-snug text-muted">{s.unit}</div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <Button to="/app/my-project" size="lg" full className="group">
              عرض المشروع
              <ArrowLeft
                size={18}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
            </Button>
            <Button onClick={share} variant="secondary" size="lg" full>
              {copied ? <Link2 size={18} /> : <Share2 size={18} />}
              {copied ? 'تم نسخ الرابط' : 'مشاركة الإنجاز'}
            </Button>
          </motion.div>

          <p className="mt-9 text-center text-[1.0625rem] font-semibold text-primary">
            {BRAND.tagline}
          </p>
          <p className="mt-3 text-center text-[0.8125rem] leading-relaxed text-muted">
            هذه تجربة تفاعلية توضيحية لمنصة تكاتف — جميع البيانات تجريبية.
          </p>
        </Screen>
      </div>
    </>
  )
}
