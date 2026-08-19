import { FINANCIALS } from '../../data/project'
import { sar } from '../../lib/format'

export default function FinancialSummary({ compact = false }) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-line bg-white">
      <div className="divide-y divide-line">
        <Row label="تكلفة شقتك" value={sar(FINANCIALS.unitCost)} />
        <Row
          label="التمويل العقاري المدعوم"
          hint={`${FINANCIALS.subsidizedPct}% من قيمة الشقة`}
          value={sar(FINANCIALS.subsidizedFinancing)}
          tone="muted"
        />
      </div>

      <div className="bg-primary px-6 py-6 text-white">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[0.9375rem] text-white/75">المتبقي عليك</span>
          <span className="text-[0.8125rem] text-white/60">
            <span className="num ltr">{FINANCIALS.remainingPct}%</span> دفعة أولى
          </span>
        </div>
        <div className="num mt-2 text-[2rem] font-bold leading-none sm:text-[2.25rem]">
          {sar(FINANCIALS.remaining)}
        </div>
        {!compact ? (
          <p className="mt-3 text-[0.875rem] leading-relaxed text-white/70">
            هذا هو المبلغ الذي ستُطالب بتأكيد مصدر تمويله في المرحلة الأخيرة.
          </p>
        ) : null}
      </div>
    </div>
  )
}

const Row = ({ label, value, hint, tone }) => (
  <div className="flex items-baseline justify-between gap-4 px-6 py-5">
    <div>
      <div className="text-[0.9375rem] text-ink">{label}</div>
      {hint ? <div className="mt-0.5 text-[0.8125rem] text-muted">{hint}</div> : null}
    </div>
    <div
      className={
        'num shrink-0 text-[1.0625rem] font-semibold ' +
        (tone === 'muted' ? 'text-muted' : 'text-ink')
      }
    >
      {value}
    </div>
  </div>
)
