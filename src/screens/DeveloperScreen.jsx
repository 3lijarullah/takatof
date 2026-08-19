import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2 } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import JourneyProgress from '../components/app/JourneyProgress'
import Screen from '../components/app/Screen'
import SuccessOverlay from '../components/app/SuccessOverlay'
import Sheet from '../components/ui/Sheet'
import { FeaturedDeveloper, AlternativeDeveloper } from '../components/app/DeveloperCard'
import { DEVELOPERS } from '../data/developers'
import { useJourney } from '../lib/journeyStore'
import { num } from '../lib/format'

export default function DeveloperScreen() {
  const navigate = useNavigate()
  const { selectDeveloper } = useJourney()
  const [confirming, setConfirming] = useState(false)
  const [projectsFor, setProjectsFor] = useState(null)

  const [featured, ...alternatives] = DEVELOPERS

  const choose = (id) => {
    setProjectsFor(null)
    setConfirming(true)
    selectDeveloper(id)
    setTimeout(() => navigate('/app/project'), 1150)
  }

  return (
    <>
      <AppHeader title="اختيار المطور" />
      <JourneyProgress />

      <Screen>
        <h1 className="text-[1.625rem] font-bold tracking-tight text-ink sm:text-[1.875rem]">
          اختر المطور المناسب
        </h1>
        <p className="mt-2 max-w-[56ch] text-[0.9375rem] leading-relaxed text-muted">
          المطورون قدّموا عروضهم لمجموعتكم. القرار لكم.
        </p>

        <div className="mt-7">
          <FeaturedDeveloper
            dev={featured}
            disabled={confirming}
            onChoose={() => choose(featured.id)}
            onShowProjects={() => setProjectsFor(featured)}
          />
        </div>

        <section className="mt-9">
          <h2 className="text-[1rem] font-semibold text-muted">بدائل أخرى</h2>
          <div className="mt-3 space-y-3">
            {alternatives.map((d) => (
              <AlternativeDeveloper
                key={d.id}
                dev={d}
                onChoose={() => choose(d.id)}
                onShowProjects={() => setProjectsFor(d)}
              />
            ))}
          </div>
        </section>
      </Screen>

      <Sheet
        open={!!projectsFor}
        onClose={() => setProjectsFor(null)}
        title={projectsFor ? `مشاريع ${projectsFor.name}` : ''}
      >
        {projectsFor ? (
          <div className="space-y-3">
            {projectsFor.pastProjects.map((p) => (
              <div key={p.name} className="flex items-center gap-4 rounded-[12px] bg-warm px-4 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-mint text-primary">
                  <Building2 size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[0.9375rem] font-medium text-ink">{p.name}</div>
                  <div className="num mt-0.5 text-[0.8125rem] text-muted">
                    {p.district} · {num(p.units)} وحدة · {p.year}
                  </div>
                </div>
              </div>
            ))}
            <p className="pt-3 text-[0.8125rem] leading-relaxed text-muted">
              بيانات المشاريع معروضة لأغراض العرض التوضيحي.
            </p>
          </div>
        ) : null}
      </Sheet>

      <SuccessOverlay open={confirming} message="تم اختيار المطور" />
    </>
  )
}
