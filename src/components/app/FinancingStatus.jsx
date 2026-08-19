import { Check, Loader2 } from 'lucide-react'
import { FINANCING } from '../../data/project'
import { cx } from '../../lib/format'

/** stage: 0 = لم يبدأ · 1 = تم الرفع · 2 = قيد المراجعة · 3 = تم القبول */
export default function FinancingStatus({ stage }) {
  return (
    <ol className="flex items-start">
      {FINANCING.statusSteps.map((s, i) => {
        const index = i + 1
        const done = stage >= index && !(stage === 2 && index === 2)
        const active = stage === index
        const pending = stage < index

        return (
          <li key={s.id} className="flex flex-1 flex-col items-center text-center">
            <div className="flex w-full items-center">
              <span
                className={cx(
                  'h-[2px] flex-1 rounded-full',
                  i === 0 ? 'opacity-0' : stage >= index ? 'bg-primary' : 'bg-line',
                )}
              />
              <span
                className={cx(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                  done
                    ? 'bg-primary text-white'
                    : active
                      ? 'bg-mint text-primary'
                      : 'bg-line text-muted',
                )}
              >
                {done ? (
                  <Check size={15} strokeWidth={3} />
                ) : active ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-white/70" />
                )}
              </span>
              <span
                className={cx(
                  'h-[2px] flex-1 rounded-full',
                  i === FINANCING.statusSteps.length - 1
                    ? 'opacity-0'
                    : stage > index
                      ? 'bg-primary'
                      : 'bg-line',
                )}
              />
            </div>
            <span
              className={cx(
                'mt-2 text-[0.8125rem] leading-snug',
                pending ? 'text-muted' : 'font-medium text-ink',
              )}
            >
              {s.label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
