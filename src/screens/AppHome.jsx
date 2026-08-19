import { ArrowLeft, BadgeCheck } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import Screen from '../components/app/Screen'
import JourneyStages from '../components/app/JourneyStages'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import StickyBar from '../components/app/StickyBar'
import { USER, GROUP } from '../data/group'
import { JOURNEY_STAGES } from '../data/journey'
import { useJourney } from '../lib/journeyStore'

const NEXT_PATH = {
  eligibility: '/app/group',
  group: '/app/group',
  land: '/app/land',
  developer: '/app/developer',
  project: '/app/project',
  financing: '/app/financing',
}

export default function AppHome() {
  const { currentIndex, completedCount, totalStages } = useJourney()
  const done = currentIndex >= totalStages
  const stage = done ? null : JOURNEY_STAGES[currentIndex]
  const next = done ? '/app/complete' : NEXT_PATH[stage.id]

  const completedText =
    completedCount === 1
      ? 'أكملت مرحلة واحدة من 6 مراحل.'
      : completedCount === 2
        ? 'أكملت مرحلتين من 6 مراحل.'
        : `أكملت ${completedCount} مراحل من 6 مراحل.`

  return (
    <>
      <AppHeader title="تكاتف" />

      <Screen hasCta>
        <div>
          <h1 className="text-[1.75rem] font-bold tracking-tight text-ink sm:text-[2rem]">
            مرحبًا {USER.firstName}
          </h1>
          <div className="mt-3">
            <Badge tone="success" icon={BadgeCheck}>
              {USER.eligibilityLabel}
            </Badge>
          </div>
        </div>

        <section className="mt-9">
          <h2 className="text-[1.125rem] font-semibold text-ink">رحلة التملك</h2>
          <div className="mt-5 rounded-[16px] border border-line bg-white p-6">
            <JourneyStages allDone={done} />
          </div>
        </section>

        <section className="mt-6 rounded-[16px] bg-primary px-6 py-7 text-white">
          <div className="text-[0.875rem] text-white/70">الحالة الحالية</div>
          <p className="mt-2 text-[1.25rem] font-semibold leading-snug sm:text-[1.375rem]">
            {done ? 'اكتملت رحلة التملك' : `أنت الآن في مرحلة ${stage.label}`}
          </p>
          <p className="mt-2 text-[0.9375rem] text-white/70">
            {done ? 'يمكنك مراجعة مشروعك في أي وقت.' : completedText}
          </p>

          <div className="mt-6 hidden md:block">
            <Button to={next} variant="secondary" size="md" className="group">
              {done ? 'عرض مشروعي' : 'متابعة رحلة التملك'}
              <ArrowLeft
                size={18}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
            </Button>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-3 gap-3">
          {[
            { value: GROUP.households, label: 'أسر في المجموعة' },
            { value: `${GROUP.matchScore}%`, label: 'توافق', ltr: true },
            { value: GROUP.region, label: 'المنطقة المستهدفة', text: true },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-[12px] border border-line bg-white px-4 py-5 text-center"
            >
              <div
                className={
                  (s.text ? '' : 'num ') +
                  (s.ltr ? 'ltr ' : '') +
                  'text-[1.375rem] font-bold leading-none text-ink sm:text-[1.5rem]'
                }
              >
                {s.value}
              </div>
              <div className="mt-2 text-[0.8125rem] leading-snug text-muted">{s.label}</div>
            </div>
          ))}
        </section>
      </Screen>

      <StickyBar>
        <Button to={next} size="lg" full className="group">
          {done ? 'عرض مشروعي' : 'متابعة رحلة التملك'}
          <ArrowLeft
            size={18}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
        </Button>
      </StickyBar>
    </>
  )
}
