import { Check } from 'lucide-react'
import { JOURNEY_STAGES } from '../../data/journey'
import { useJourney } from '../../lib/journeyStore'
import { cx } from '../../lib/format'

const NOTES = {
  eligibility: 'تم التحقق من استحقاقك',
  group: 'مطابقة جاهزة بانتظار اعتمادك',
  land: 'اختيار موقع المشروع',
  developer: 'مقارنة عروض المطورين',
  project: 'مراجعة الوحدة والتكلفة',
  financing: 'تأكيد مصدر التمويل',
}

export default function JourneyStages({ allDone = false }) {
  const { completed, currentIndex } = useJourney()

  return (
    <ol className="relative">
      {JOURNEY_STAGES.map((s, i) => {
        const done = allDone || completed[s.id]
        const current = !allDone && i === currentIndex
        const last = i === JOURNEY_STAGES.length - 1

        return (
          <li key={s.id} className="relative flex gap-4 pb-5 last:pb-0">
            {!last ? (
              <span
                className={cx(
                  'absolute right-[0.9375rem] top-9 bottom-0 w-[2px] rounded-full',
                  done ? 'bg-primary' : 'bg-line',
                )}
              />
            ) : null}

            <span
              className={cx(
                'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                done
                  ? 'bg-primary text-white'
                  : current
                    ? 'border-2 border-primary bg-white'
                    : 'border-2 border-line bg-white',
              )}
            >
              {done ? (
                <Check size={16} strokeWidth={3} />
              ) : current ? (
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              ) : (
                <span className="num text-[0.75rem] font-semibold text-muted">{i + 1}</span>
              )}
            </span>

            <div className="pt-0.5">
              <div
                className={cx(
                  'text-[1rem] font-medium',
                  done || current ? 'text-ink' : 'text-muted',
                )}
              >
                {s.label}
              </div>
              <div className="mt-0.5 text-[0.875rem] text-muted">
                {done ? 'مكتملة' : current ? NOTES[s.id] : NOTES[s.id]}
              </div>
            </div>

            {current ? (
              <span className="ms-auto self-start rounded-full bg-mint px-3 py-1 text-[0.75rem] font-medium text-primary">
                الآن
              </span>
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}
