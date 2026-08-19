import { FINANCIALS, USER_TIER, tierById, tierSavings } from '../../data/project'
import { cx, sar } from '../../lib/format'

/**
 * الملخص المالي لفئة محددة.
 * المدعوم يدفع التكلفة كاملة، وغير المدعوم يدفع فوقها، والضمان مجانًا.
 */
export default function FinancialSummary({ tierId = USER_TIER, compact = false }) {
  const tier = tierById(tierId)
  const s = tierSavings(tier)
  const free = tier.price === 0
  const premium = tier.price - FINANCIALS.unitCost

  return (
    <div className="overflow-hidden rounded-[16px] border border-line bg-white">
      <div className="divide-y divide-line">
        <Row label="حصة الشقة من قيمة الأرض" value={sar(FINANCIALS.landShare)} />
        <Row label="حصة الشقة من تكلفة البناء" value={sar(FINANCIALS.buildShare)} />
        <Row label="تكلفة الشقة" value={sar(FINANCIALS.unitCost)} strong />
        {premium > 0 ? (
          <Row
            label="مساهمة في تمويل وحدة الضمان"
            hint="فوق التكلفة — تُموّل الوحدة المجانية في المشروع"
            value={sar(premium)}
          />
        ) : null}
      </div>

      <div className={cx('px-6 py-6 text-white', free ? 'bg-forest' : 'bg-primary')}>
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[0.9375rem] text-white/75">
            {free ? 'ما تدفعه' : 'سعر شقتك'}
          </span>
          <span className="rounded-[8px] bg-white/15 px-2.5 py-1 text-[0.75rem] font-medium">
            {tier.label}
          </span>
        </div>
        <div className="mt-2 text-[2rem] font-bold leading-none sm:text-[2.25rem]">
          {free ? 'مجانًا' : <span className="num">{sar(tier.price)}</span>}
        </div>
        {!compact ? (
          <p className="mt-3 text-[0.875rem] leading-relaxed text-white/70">
            {free
              ? 'ممولة بالكامل من فارق سعر الوحدتين غير المدعومتين في المشروع.'
              : 'هذا هو المبلغ الذي ستؤكد مصدر تمويله في المرحلة الأخيرة.'}
          </p>
        ) : null}
      </div>

      <div className="border-t border-line bg-mint/50 px-6 py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[0.875rem] text-muted">شقة مماثلة في نفس الحي والمربع</span>
          <span className="num text-[1rem] font-semibold text-muted line-through decoration-muted/50">
            {sar(FINANCIALS.marketPrice)}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[0.9375rem] font-medium text-forest">توفيرك</span>
          <span className="num text-[1.125rem] font-bold text-primary">
            {sar(s.saved)} <span className="ltr">({s.pct}%)</span>
          </span>
        </div>
      </div>
    </div>
  )
}

const Row = ({ label, value, hint, strong }) => (
  <div className="flex items-baseline justify-between gap-4 px-6 py-5">
    <div>
      <div className={cx('text-[0.9375rem]', strong ? 'font-semibold text-ink' : 'text-ink')}>
        {label}
      </div>
      {hint ? <div className="mt-0.5 text-[0.8125rem] text-muted">{hint}</div> : null}
    </div>
    <div
      className={cx(
        'num shrink-0 text-[1.0625rem]',
        strong ? 'font-bold text-forest' : 'font-semibold text-ink',
      )}
    >
      {value}
    </div>
  </div>
)
