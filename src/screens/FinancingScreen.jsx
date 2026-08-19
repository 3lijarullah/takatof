import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, CalendarClock, CheckCircle2, Clock, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import AppHeader from '../components/app/AppHeader'
import JourneyProgress from '../components/app/JourneyProgress'
import Screen from '../components/app/Screen'
import StickyBar from '../components/app/StickyBar'
import FinancingSource from '../components/app/FinancingSource'
import UploadArea from '../components/app/UploadArea'
import FinancingStatus from '../components/app/FinancingStatus'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { FINANCING, FINANCIALS } from '../data/project'
import { useJourney } from '../lib/journeyStore'
import { arDate, cx, daysLabel, sar } from '../lib/format'

export default function FinancingScreen() {
  const { confirmFinancing } = useJourney()
  const [sources, setSources] = useState([])
  const [file, setFile] = useState(null)
  const [stage, setStage] = useState(0)
  const [extendOpen, setExtendOpen] = useState(false)
  const [extendSent, setExtendSent] = useState(false)

  const { remainingDays, deadline, progress } = useMemo(() => {
    const remaining = FINANCING.windowDays - FINANCING.elapsedDays
    const d = new Date()
    d.setDate(d.getDate() + remaining)
    return {
      remainingDays: remaining,
      deadline: d,
      progress: (FINANCING.elapsedDays / FINANCING.windowDays) * 100,
    }
  }, [])

  useEffect(() => {
    if (stage !== 2) return
    const t = setTimeout(() => {
      setStage(3)
      confirmFinancing()
    }, 2200)
    return () => clearTimeout(t)
  }, [stage, confirmFinancing])

  const toggle = (id) =>
    setSources((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  const ready = sources.length > 0 && !!file
  const locked = stage >= 2

  const submit = () => {
    if (!ready || locked) return
    setStage(2)
  }

  const cta =
    stage === 3 ? (
      <Button to="/app/complete" size="lg" full className="group">
        متابعة
        <ArrowLeft size={18} className="transition-transform duration-200 group-hover:-translate-x-1" />
      </Button>
    ) : (
      <Button onClick={submit} size="lg" full disabled={!ready || locked}>
        {stage === 2 ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            جارٍ المراجعة…
          </>
        ) : (
          'إرسال للمراجعة'
        )}
      </Button>
    )

  const hint = !ready && stage < 2 ? 'اختر مصدر التمويل وارفع المستند للمتابعة.' : undefined

  return (
    <>
      <AppHeader title="تأكيد التمويل" />
      <JourneyProgress />

      <Screen hasCta>
        <h1 className="text-[1.625rem] font-bold tracking-tight text-ink sm:text-[1.875rem]">
          أكمل تأكيد تمويلك
        </h1>
        <p className="mt-2 max-w-[56ch] text-[0.9375rem] leading-relaxed text-muted">
          تم اعتماد المشروع بنجاح. لديك <span className="num font-semibold text-ink">{FINANCING.windowDays}</span> يومًا
          لرفع ما يثبت مصدر التمويل.
        </p>

        {/* المهلة */}
        <section className="mt-6 rounded-[16px] border border-warn/20 bg-warn-soft px-6 py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-warn">
                <Clock size={18} strokeWidth={2.2} />
                <span className="text-[0.875rem] font-medium">المهلة المتبقية</span>
              </div>
              <div className="num mt-2.5 text-[2rem] font-bold leading-none text-warn">
                {remainingDays} يومًا
              </div>
            </div>
            <div className="text-left">
              <div className="text-[0.75rem] text-warn/75">آخر موعد</div>
              <div className="num mt-1 text-[0.9375rem] font-semibold text-warn">
                {arDate(deadline)}
              </div>
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/70">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-warn"
            />
          </div>

          <button
            type="button"
            onClick={() => setExtendOpen(true)}
            className="mt-4 text-[0.875rem] font-medium text-warn underline underline-offset-4 transition-opacity hover:opacity-75"
          >
            تحتاج وقتًا إضافيًا؟ طلب تمديد
          </button>

          {extendSent ? (
            <p className="mt-3 flex items-center gap-2 text-[0.8125rem] text-warn">
              <CheckCircle2 size={15} />
              تم إرسال طلب التمديد وسيتم إشعارك بعد مراجعته.
            </p>
          ) : null}
        </section>

        {/* المبلغ */}
        <section className="mt-5 rounded-[16px] border border-line bg-white px-6 py-6">
          <div className="text-[0.875rem] text-muted">المبلغ المطلوب تمويله</div>
          <div className="num mt-2 text-[2rem] font-bold leading-none text-ink sm:text-[2.25rem]">
            {sar(FINANCIALS.remaining)}
          </div>
          <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
            المطلوب منك تأكيد مصدر تمويل الجزء المتبقي من قيمة المشروع.
          </p>
        </section>

        {/* مصادر التمويل */}
        <section className="mt-8">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[1.125rem] font-semibold text-ink">اختر مصدر التمويل</h2>
            <span className="text-[0.8125rem] text-muted">يمكن اختيار أكثر من مصدر</span>
          </div>
          <div className="mt-4 space-y-3">
            {FINANCING.sources.map((s) => (
              <FinancingSource
                key={s.id}
                source={s}
                selected={sources.includes(s.id)}
                onToggle={toggle}
                disabled={locked}
              />
            ))}
          </div>
        </section>

        {/* الرفع */}
        <section className="mt-8">
          <h2 className="text-[1.125rem] font-semibold text-ink">مستند إثبات التمويل</h2>
          <div className="mt-4">
            <UploadArea
              file={file}
              disabled={locked}
              onFile={(f) => {
                setFile(f)
                setStage(1)
              }}
              onClear={() => {
                setFile(null)
                setStage(0)
              }}
            />
          </div>

          <AnimatePresence>
            {stage >= 1 ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-5 rounded-[16px] border border-line bg-white px-6 py-6">
                  <h3 className="text-[0.9375rem] font-semibold text-ink">حالة الطلب</h3>
                  <div className="mt-5">
                    <FinancingStatus stage={stage} />
                  </div>

                  <AnimatePresence>
                    {stage === 3 ? (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="mt-6 flex items-center gap-3 rounded-[12px] bg-success-soft px-5 py-4"
                      >
                        <CheckCircle2 size={22} className="shrink-0 text-success" />
                        <div>
                          <div className="text-[1rem] font-semibold text-success">
                            تم قبول التمويل
                          </div>
                          <div className="mt-0.5 text-[0.8125rem] text-success/85">
                            اكتملت جميع متطلبات انضمامك للمشروع.
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </section>

        <div className={cx('mt-8 hidden md:block')}>
          {hint ? <p className="mb-3 text-[0.875rem] text-muted">{hint}</p> : null}
          {cta}
        </div>
      </Screen>

      <StickyBar hint={hint}>{cta}</StickyBar>

      <Modal
        open={extendOpen}
        onClose={() => setExtendOpen(false)}
        title="طلب تمديد المهلة"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" size="md" onClick={() => setExtendOpen(false)}>
              إلغاء
            </Button>
            <Button
              size="md"
              full
              onClick={() => {
                setExtendSent(true)
                setExtendOpen(false)
              }}
            >
              إرسال الطلب
            </Button>
          </div>
        }
      >
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-warn-soft text-warn">
            <CalendarClock size={19} />
          </span>
          <p className="leading-relaxed">
            يمكنك إرسال طلب تمديد، وسيتم إشعارك بعد مراجعته. المهلة الحالية تنتهي في{' '}
            <span className="num font-semibold text-ink">{arDate(deadline)}</span> —{' '}
            <span className="num">{daysLabel(remainingDays)}</span>.
          </p>
        </div>
      </Modal>
    </>
  )
}
