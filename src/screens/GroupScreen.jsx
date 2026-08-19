import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import JourneyProgress from '../components/app/JourneyProgress'
import Screen from '../components/app/Screen'
import StickyBar from '../components/app/StickyBar'
import SuccessOverlay from '../components/app/SuccessOverlay'
import GroupMember from '../components/app/GroupMember'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'
import { GROUP, USER } from '../data/group'
import { useJourney } from '../lib/journeyStore'

export default function GroupScreen() {
  const navigate = useNavigate()
  const { approveGroup } = useJourney()
  const [confirming, setConfirming] = useState(false)

  const you = { id: 'you', name: USER.firstName, traits: ['منشئ الطلب', 'الرياض'], score: null }

  const approve = () => {
    setConfirming(true)
    approveGroup()
    setTimeout(() => navigate('/app/land'), 1150)
  }

  const cta = (
    <Button onClick={approve} size="lg" full disabled={confirming}>
      اعتماد المجموعة
    </Button>
  )

  return (
    <>
      <AppHeader title="تكوين المجموعة" />
      <JourneyProgress />

      <Screen hasCta>
        <h1 className="max-w-[20ch] text-[1.75rem] font-bold leading-tight tracking-tight text-ink sm:text-[2rem]">
          وجدنا لك مجموعة متوافقة
        </h1>

        <div className="mt-6 flex items-center gap-5 rounded-[16px] bg-primary px-6 py-6 text-white">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] bg-white/15">
            <Users size={26} strokeWidth={1.8} />
          </span>
          <div>
            <div className="num ltr text-[2.25rem] font-bold leading-none">{GROUP.matchScore}%</div>
            <div className="mt-1.5 text-[0.9375rem] text-white/75">درجة توافق المجموعة</div>
          </div>
        </div>

        <p className="mt-5 max-w-[60ch] text-[1rem] leading-[1.85] text-muted">
          تم بناء المطابقة على الاحتياج السكني، الموقع، القدرة المالية وحجم الأسرة.
        </p>

        <section className="mt-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[1.125rem] font-semibold text-ink">أفراد المجموعة</h2>
            <span className="num text-[0.875rem] text-muted">{GROUP.households} أسر</span>
          </div>

          <ul className="mt-3 rounded-[16px] border border-line bg-white px-5">
            <GroupMember member={you} isYou />
            {GROUP.members.map((m) => (
              <GroupMember key={m.id} member={m} />
            ))}
          </ul>
        </section>

        <Accordion
          className="mt-5"
          title="لماذا هذه المجموعة؟"
          subtitle="أساس المطابقة بالتفصيل"
        >
          <p className="text-[0.9375rem] leading-[1.85] text-muted">
            درجة التوافق ليست متوسطًا حسابيًا لدرجات الأفراد، بل قياس لتقارب المجموعة ككل على أربعة
            محاور. كلما ارتفع التقارب، سهُل الاتفاق على الأرض والمطور ومواصفات الوحدة.
          </p>
          <ul className="mt-4 space-y-3">
            {GROUP.matchBasis.map((b) => (
              <li key={b.label} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <div>
                  <div className="text-[0.9375rem] font-medium text-ink">{b.label}</div>
                  <div className="text-[0.875rem] text-muted">{b.detail}</div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line pt-4 text-[0.875rem] leading-relaxed text-muted">
            الأسر الست تطوّر مشروعًا واحدًا وتحصل كل أسرة على شقة فيه — وهذا ما يمنح الطلب حجمه
            التفاوضي أمام ملاك الأراضي والمطورين.
          </p>
        </Accordion>

        <div className="mt-8 hidden md:block">{cta}</div>
      </Screen>

      <StickyBar>{cta}</StickyBar>

      <SuccessOverlay open={confirming} message="تم اعتماد المجموعة" />
    </>
  )
}
