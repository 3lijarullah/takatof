import { useNavigate } from 'react-router-dom'
import { BadgeCheck, Bell, FileText, HelpCircle, RotateCcw, Shield } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import Screen from '../components/app/Screen'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { USER, GROUP } from '../data/group'
import { useJourney } from '../lib/journeyStore'

const ITEMS = [
  { icon: FileText, label: 'مستنداتي', note: '3 مستندات' },
  { icon: Bell, label: 'الإشعارات', note: 'مفعّلة' },
  { icon: Shield, label: 'الخصوصية والأمان' },
  { icon: HelpCircle, label: 'المساعدة والدعم' },
]

export default function Account() {
  const navigate = useNavigate()
  const { reset } = useJourney()

  const restart = () => {
    reset()
    navigate('/app')
  }

  return (
    <>
      <AppHeader title="حسابي" showBack={false} />

      <Screen>
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-[1.5rem] font-semibold text-white">
            {USER.firstName.charAt(0)}
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-[1.375rem] font-bold text-ink">{USER.fullName}</h1>
            <p className="mt-1 text-[0.875rem] text-muted">
              {USER.region} · أسرة من <span className="num">{USER.familySize}</span> أفراد
            </p>
          </div>
        </div>

        <div className="mt-5">
          <Badge tone="success" icon={BadgeCheck}>
            {USER.eligibilityLabel}
          </Badge>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <div className="rounded-[12px] border border-line bg-white px-5 py-5">
            <div className="num text-[1.5rem] font-bold leading-none text-ink">
              {GROUP.matchScore}%
            </div>
            <div className="mt-2 text-[0.8125rem] text-muted">توافق مجموعتك</div>
          </div>
          <div className="rounded-[12px] border border-line bg-white px-5 py-5">
            <div className="num text-[1.5rem] font-bold leading-none text-ink">
              {GROUP.households}
            </div>
            <div className="mt-2 text-[0.8125rem] text-muted">أسر في المجموعة</div>
          </div>
        </div>

        <ul className="mt-6 overflow-hidden rounded-[16px] border border-line bg-white">
          {ITEMS.map((it) => (
            <li key={it.label}>
              <button
                type="button"
                className="flex w-full items-center gap-4 border-b border-line px-5 py-4 text-right transition-colors last:border-b-0 hover:bg-warm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-mint text-primary">
                  <it.icon size={18} strokeWidth={1.9} />
                </span>
                <span className="flex-1 text-[0.9375rem] text-ink">{it.label}</span>
                {it.note ? <span className="text-[0.8125rem] text-muted">{it.note}</span> : null}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-[16px] border border-line bg-white px-6 py-6">
          <h2 className="text-[0.9375rem] font-semibold text-ink">العرض التوضيحي</h2>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
            أعد ضبط الرحلة من البداية لتجربتها مرة أخرى.
          </p>
          <div className="mt-4">
            <Button onClick={restart} variant="secondary" size="md">
              <RotateCcw size={17} />
              إعادة تشغيل العرض
            </Button>
          </div>
        </div>
      </Screen>
    </>
  )
}
