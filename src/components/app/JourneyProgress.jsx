import { Check } from 'lucide-react'
import { JOURNEY_STAGES } from '../../data/journey'
import { useJourney } from '../../lib/journeyStore'
import { cx } from '../../lib/format'

/** مؤشر خفيف أعلى شاشات التطبيق: ماذا أُنجز، أين أنت، ماذا تبقى. */
export default function JourneyProgress({ className }) {
  const { completed, currentIndex, completedCount, totalStages } = useJourney()

  return (
    <div className={cx('border-b border-line bg-white', className)}>
      <div className="mx-auto max-w-[68rem] px-5 py-3.5">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[0.8125rem] font-medium text-muted">رحلة التملك</span>
          <span className="num ltr text-[0.8125rem] text-muted">
            {completedCount} / {totalStages}
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5">
          {JOURNEY_STAGES.map((s, i) => {
            const done = completed[s.id]
            const current = i === currentIndex
            return (
              <div key={s.id} className="group relative flex flex-1 items-center gap-1.5">
                <span
                  className={cx(
                    'flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-full transition-all duration-300',
                    done
                      ? 'bg-primary text-white'
                      : current
                        ? 'bg-white ring-2 ring-primary ring-offset-2 ring-offset-white'
                        : 'bg-line',
                  )}
                >
                  {done ? (
                    <Check size={12} strokeWidth={3.5} />
                  ) : current ? (
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  ) : null}
                </span>
                {i < JOURNEY_STAGES.length - 1 ? (
                  <span
                    className={cx(
                      'h-[2px] flex-1 rounded-full transition-colors duration-300',
                      done ? 'bg-primary' : 'bg-line',
                    )}
                  />
                ) : null}
              </div>
            )
          })}
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-[0.8125rem] text-ink">
            {currentIndex < totalStages ? (
              <>
                أنت الآن في مرحلة{' '}
                <span className="font-semibold">{JOURNEY_STAGES[currentIndex].label}</span>
              </>
            ) : (
              <span className="font-semibold text-success">اكتملت جميع المراحل</span>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}
