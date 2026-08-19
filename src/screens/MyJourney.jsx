import { ArrowLeft } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import Screen from '../components/app/Screen'
import JourneyStages from '../components/app/JourneyStages'
import Button from '../components/ui/Button'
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

export default function MyJourney() {
  const { currentIndex, completedCount, totalStages } = useJourney()
  const done = currentIndex >= totalStages
  const next = done ? '/app/complete' : NEXT_PATH[JOURNEY_STAGES[currentIndex].id]

  return (
    <>
      <AppHeader title="رحلتي" showBack={false} />

      <Screen>
        <h1 className="text-[1.625rem] font-bold tracking-tight text-ink">رحلة التملك</h1>
        <p className="num mt-2 text-[0.9375rem] text-muted">
          {completedCount} من {totalStages} مراحل مكتملة
        </p>

        <div className="mt-7 rounded-[16px] border border-line bg-white p-6">
          <JourneyStages allDone={done} />
        </div>

        <div className="mt-6">
          <Button to={next} size="lg" full className="group">
            {done ? 'عرض مشروعي' : 'متابعة من حيث توقفت'}
            <ArrowLeft
              size={18}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
          </Button>
        </div>
      </Screen>
    </>
  )
}
