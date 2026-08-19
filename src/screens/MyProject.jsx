import { House, MapPin, Users, CalendarDays, Building2 } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import Screen from '../components/app/Screen'
import ImageSlot from '../components/ui/ImageSlot'
import FinancialSummary from '../components/app/FinancialSummary'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { PROJECT, PROJECT_FACTS, projectNameFor } from '../data/project'
import { GROUP } from '../data/group'
import { useJourney } from '../lib/journeyStore'
import { num } from '../lib/format'

export default function MyProject() {
  const { land, developer, projectApproved, financingConfirmed } = useJourney()

  if (!projectApproved) {
    return (
      <>
        <AppHeader title="مشروعي" showBack={false} />
        <Screen>
          <div className="mt-10 rounded-[16px] border border-dashed border-line bg-white px-6 py-14 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[12px] bg-mint text-primary">
              <House size={24} strokeWidth={1.8} />
            </span>
            <h1 className="mt-5 text-[1.25rem] font-semibold text-ink">لم يُعتمد مشروعك بعد</h1>
            <p className="mx-auto mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">
              أكمل مراحل الرحلة حتى اعتماد المشروع، وستجد هنا كل تفاصيله.
            </p>
            <div className="mt-7 flex justify-center">
              <Button to="/app" size="md">
                متابعة الرحلة
              </Button>
            </div>
          </div>
        </Screen>
      </>
    )
  }

  const facts = [
    { icon: MapPin, label: 'الموقع', value: `${land.district}، ${land.city}` },
    { icon: Building2, label: 'المطور', value: developer.name },
    { icon: Users, label: 'مجموعتك', value: `${num(GROUP.households)} أسر` },
    { icon: CalendarDays, label: 'التسليم المتوقع', value: PROJECT.expectedDelivery },
  ]

  return (
    <>
      <AppHeader title="مشروعي" showBack={false} />

      <Screen>
        <div className="-mx-5 sm:mx-0">
          <ImageSlot
            slot="project"
            overlay="bottom"
            rounded={false}
            className="h-[14rem] w-full sm:h-[19rem] sm:rounded-[16px]"
          >
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h1 className="text-[1.5rem] font-bold text-white sm:text-[1.875rem]">
                {projectNameFor(land)}
              </h1>
              <p className="mt-1 text-[0.9375rem] text-white/80">
                <span className="num">{num(PROJECT.totalUnits)}</span> شقق ·{' '}
                <span className="num">{num(PROJECT.landArea)}</span> م² أرض
              </p>
            </div>
          </ImageSlot>
        </div>

        <div className="mt-6">
          <Badge tone={financingConfirmed ? 'success' : 'warn'}>
            {financingConfirmed ? 'التمويل مؤكد — التنفيذ قيد الإعداد' : 'بانتظار تأكيد التمويل'}
          </Badge>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {facts.map((f) => (
            <li key={f.label} className="flex items-center gap-4 rounded-[12px] border border-line bg-white px-5 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-mint text-primary">
                <f.icon size={19} strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <div className="text-[0.8125rem] text-muted">{f.label}</div>
                <div className="truncate text-[0.9375rem] font-medium text-ink">{f.value}</div>
              </div>
            </li>
          ))}
        </ul>

        <section className="mt-8">
          <dl className="grid grid-cols-3 overflow-hidden rounded-[12px] border border-line bg-white">
            {PROJECT_FACTS.map((f, i) => (
              <div key={f.id} className={'px-4 py-5 text-center' + (i > 0 ? ' border-s border-line' : '')}>
                <dt className="num text-[1.375rem] font-bold leading-none text-primary">
                  {num(f.value)}
                </dt>
                <dd className="mt-2 text-[0.8125rem] leading-snug text-muted">{f.unit}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8">
          <h2 className="text-[1.125rem] font-semibold text-ink">وضعك المالي في المشروع</h2>
          <div className="mt-4">
            <FinancialSummary compact />
          </div>
        </section>
      </Screen>
    </>
  )
}
