import { useState } from 'react'
import { ArrowLeft, BedDouble, Car, Ruler, Building2 } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import JourneyProgress from '../components/app/JourneyProgress'
import Screen from '../components/app/Screen'
import StickyBar from '../components/app/StickyBar'
import ImageSlot from '../components/ui/ImageSlot'
import Badge from '../components/ui/Badge'
import FinancialSummary from '../components/app/FinancialSummary'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'
import { PROJECT, FINANCIALS, projectNameFor } from '../data/project'
import { PROJECT_GALLERY } from '../data/media'
import { useJourney } from '../lib/journeyStore'
import { num, sar } from '../lib/format'

const UNIT_FACTS = [
  { icon: Ruler, value: `${PROJECT.unit.area} م²`, label: 'مساحة الشقة' },
  { icon: BedDouble, value: `${PROJECT.unit.rooms} غرف`, label: 'غرف النوم' },
  { icon: Car, value: `${PROJECT.unit.parking}`, label: 'مواقف خاصة' },
  { icon: Building2, value: `${PROJECT.floors} أدوار`, label: 'ارتفاع المبنى' },
]

export default function ProjectScreen() {
  const { land, developer } = useJourney()
  const [shot, setShot] = useState(PROJECT_GALLERY[0].slot)

  const cta = (
    <Button to="/app/review" size="lg" full className="group">
      متابعة للمراجعة
      <ArrowLeft size={18} className="transition-transform duration-200 group-hover:-translate-x-1" />
    </Button>
  )

  return (
    <>
      <AppHeader title="المشروع المقترح" />
      <JourneyProgress />

      <Screen hasCta>
        {/* رندر المشروع */}
        <div className="-mx-5 sm:mx-0">
          <ImageSlot
            slot={shot}
            overlay="bottom"
            rounded={false}
            className="h-[15rem] w-full sm:h-[22rem] sm:rounded-[16px]"
          >
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <Badge tone="onImage">
                {land.district}، {land.city}
              </Badge>
              <h1 className="mt-3 text-[1.625rem] font-bold leading-tight text-white sm:text-[2.125rem]">
                {projectNameFor(land)}
              </h1>
              <p className="mt-1.5 text-[0.9375rem] text-white/80">
                <span className="num">{num(PROJECT.totalUnits)}</span> شقق سكنية · تنفيذ{' '}
                {developer.name}
              </p>
            </div>
          </ImageSlot>

          <div className="mt-3 flex gap-2 px-5 sm:px-0">
            {PROJECT_GALLERY.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setShot(g.slot)}
                aria-pressed={shot === g.slot}
                className={
                  'min-h-[2.75rem] flex-1 rounded-[10px] border px-3 py-2 text-[0.8125rem] font-medium transition-colors ' +
                  (shot === g.slot
                    ? 'border-primary bg-mint text-forest'
                    : 'border-line bg-white text-muted hover:border-primary/40')
                }
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* شقتك المقترحة */}
        <section className="mt-8">
          <h2 className="text-[1.25rem] font-semibold text-ink">شقتك المقترحة</h2>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {UNIT_FACTS.map((f) => (
              <div key={f.label} className="rounded-[12px] border border-line bg-white px-4 py-5">
                <f.icon size={20} strokeWidth={1.8} className="text-primary" />
                <div className="num mt-3 text-[1.0625rem] font-semibold text-ink">{f.value}</div>
                <div className="mt-1 text-[0.8125rem] leading-snug text-muted">{f.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-[12px] border border-line bg-white px-6 py-5">
            <h3 className="text-[0.9375rem] font-semibold text-ink">داخل الشقة</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              {PROJECT.unit.features.join(' · ')}
            </p>
            <h3 className="mt-5 text-[0.9375rem] font-semibold text-ink">في المشروع</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              {PROJECT.unit.shared.join(' · ')}
            </p>
          </div>
        </section>

        {/* الملخص المالي */}
        <section className="mt-9">
          <h2 className="text-[1.25rem] font-semibold text-ink">الملخص المالي</h2>
          <div className="mt-4">
            <FinancialSummary />
          </div>

          <Accordion className="mt-4" title="عرض تفاصيل التكلفة" subtitle="مما تتكون تكلفة شقتك">
            <ul className="divide-y divide-line">
              {FINANCIALS.breakdown.map((b) => (
                <li key={b.label} className="flex items-start justify-between gap-4 py-4 first:pt-0">
                  <div className="min-w-0">
                    <div className="text-[0.9375rem] text-ink">{b.label}</div>
                    <div className="num mt-0.5 text-[0.8125rem] leading-relaxed text-muted">
                      {b.note}
                    </div>
                  </div>
                  <div className="num shrink-0 text-[0.9375rem] font-semibold text-ink">
                    {sar(b.value)}
                  </div>
                </li>
              ))}
              <li className="flex items-baseline justify-between gap-4 pt-4">
                <span className="text-[0.9375rem] font-semibold text-ink">الإجمالي</span>
                <span className="num text-[1.0625rem] font-bold text-primary">
                  {sar(FINANCIALS.unitCost)}
                </span>
              </li>
            </ul>

            <p className="mt-5 rounded-[12px] bg-mint px-4 py-3.5 text-[0.875rem] leading-relaxed text-forest">
              أقل بـ <span className="num font-bold">{sar(FINANCIALS.savings)}</span> من متوسط سعر
              شقة مماثلة في السوق، لأن المجموعة اشترت الأرض وتعاقدت مع المطور مباشرة بلا هامش وسيط.
            </p>
          </Accordion>
        </section>

        <div className="mt-8 hidden md:block">{cta}</div>
      </Screen>

      <StickyBar>{cta}</StickyBar>
    </>
  )
}
