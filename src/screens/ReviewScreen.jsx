import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Check, Users, MapPin, Building2, House } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import JourneyProgress from '../components/app/JourneyProgress'
import Screen from '../components/app/Screen'
import StickyBar from '../components/app/StickyBar'
import SuccessOverlay from '../components/app/SuccessOverlay'
import FinancialSummary from '../components/app/FinancialSummary'
import Button from '../components/ui/Button'
import { GROUP } from '../data/group'
import { PROJECT } from '../data/project'
import { useJourney } from '../lib/journeyStore'
import { cx, num } from '../lib/format'

export default function ReviewScreen() {
  const navigate = useNavigate()
  const { land, developer, approveProject } = useJourney()
  const [agreed, setAgreed] = useState(false)
  const [confirming, setConfirming] = useState(false)

  const sections = [
    {
      id: 'group',
      icon: Users,
      label: 'المجموعة',
      value: `${num(GROUP.households)} أسر`,
      to: '/app/group',
    },
    {
      id: 'land',
      icon: MapPin,
      label: 'الأرض',
      value: `${land.district} · ${num(land.area)} م²`,
      to: '/app/land',
    },
    {
      id: 'developer',
      icon: Building2,
      label: 'المطور',
      value: developer.name,
      to: '/app/developer',
    },
    {
      id: 'project',
      icon: House,
      label: 'المشروع',
      value: `${num(PROJECT.totalUnits)} شقق · شقتك ${PROJECT.unit.area} م²`,
      to: '/app/project',
    },
  ]

  const approve = () => {
    if (!agreed) return
    setConfirming(true)
    approveProject()
    setTimeout(() => navigate('/app/financing'), 1250)
  }

  const cta = (
    <Button onClick={approve} size="lg" full disabled={!agreed || confirming}>
      اعتماد المشروع
    </Button>
  )

  return (
    <>
      <AppHeader title="مراجعة واعتماد" />
      <JourneyProgress />

      <Screen hasCta>
        <h1 className="text-[1.625rem] font-bold tracking-tight text-ink sm:text-[1.875rem]">
          راجع اختياراتك
        </h1>
        <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted">
          يمكنك تعديل أي اختيار قبل الاعتماد. بعد الاعتماد تبدأ مهلة تأكيد التمويل.
        </p>

        <ul className="mt-7 overflow-hidden rounded-[16px] border border-line bg-white">
          {sections.map((s) => (
            <li key={s.id} className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-b-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-mint text-primary">
                <s.icon size={19} strokeWidth={1.9} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[0.8125rem] text-muted">{s.label}</div>
                <div className="mt-0.5 truncate text-[1rem] font-medium text-ink">{s.value}</div>
              </div>
              <Link
                to={s.to}
                className="shrink-0 rounded-full px-4 py-2 text-[0.875rem] font-medium text-primary transition-colors hover:bg-mint"
              >
                تعديل
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-8">
          <h2 className="text-[1.125rem] font-semibold text-ink">الملخص المالي</h2>
          <div className="mt-4">
            <FinancialSummary compact />
          </div>
        </section>

        <button
          type="button"
          onClick={() => setAgreed((a) => !a)}
          aria-pressed={agreed}
          className={cx(
            'mt-6 flex w-full items-start gap-3.5 rounded-[12px] border bg-white px-5 py-4 text-right transition-colors',
            agreed ? 'border-primary' : 'border-line',
          )}
        >
          <span
            className={cx(
              'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors',
              agreed ? 'border-primary bg-primary text-white' : 'border-line bg-white',
            )}
          >
            {agreed ? <Check size={15} strokeWidth={3.5} /> : null}
          </span>
          <span className="text-[0.9375rem] leading-relaxed text-ink">
            أقر بأنني راجعت بيانات المشروع واختياراتي.
          </span>
        </button>

        <div className="mt-7 hidden md:block">
          {!agreed ? (
            <p className="mb-3 text-[0.875rem] text-muted">
              فعّل الإقرار أعلاه لتتمكن من اعتماد المشروع.
            </p>
          ) : null}
          {cta}
        </div>
      </Screen>

      <StickyBar hint={!agreed ? 'فعّل الإقرار أعلاه للمتابعة.' : undefined}>{cta}</StickyBar>

      <SuccessOverlay open={confirming} message="تم اعتماد المشروع" />
    </>
  )
}
