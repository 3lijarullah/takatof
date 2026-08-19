import { Check, AlertCircle, Info } from 'lucide-react'
import { num, sarShort } from '../../lib/format'

const FIT = {
  good: { icon: Check, tone: 'bg-success-soft text-success', label: 'مناسبة لمجموعتك' },
  partial: { icon: AlertCircle, tone: 'bg-warn-soft text-warn', label: 'مناسبة جزئيًا' },
  over: { icon: Info, tone: 'bg-[#F1F4F3] text-muted', label: 'خارج النطاق' },
}

export default function LandDetails({ land }) {
  const fit = FIT[land.fit]
  const FitIcon = fit.icon

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[1.375rem] font-bold text-ink">{land.code}</h3>
        <span className="text-[0.875rem] text-muted">
          {land.district}، {land.city}
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5">
        {[
          { k: 'المساحة', v: `${num(land.area)} م²` },
          { k: 'السعر للمتر', v: `${num(land.pricePerMeter)} ر.س` },
          { k: 'القيمة', v: sarShort(land.totalValue) },
          { k: 'الطاقة الاستيعابية', v: `${num(land.capacity)} شقق` },
        ].map((r) => (
          <div key={r.k}>
            <dt className="text-[0.8125rem] text-muted">{r.k}</dt>
            <dd className="num mt-1 text-[1.0625rem] font-semibold text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>

      <div className={`mt-6 rounded-[12px] px-4 py-3.5 ${fit.tone}`}>
        <div className="flex items-center gap-2 text-[0.9375rem] font-semibold">
          <FitIcon size={17} strokeWidth={2.6} />
          {land.fitLabel}
        </div>
        <p className="mt-1.5 text-[0.875rem] leading-relaxed opacity-90">{land.fitNote}</p>
      </div>

      <ul className="mt-6 space-y-2.5">
        {land.highlights.map((h) => (
          <li key={h} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
            {h}
          </li>
        ))}
      </ul>

      <p className="mt-6 border-t border-line pt-4 text-[0.8125rem] leading-relaxed text-muted">
        نوع الاستخدام: {land.type} · معامل بناء <span className="num">{land.far}</span>
      </p>
    </div>
  )
}
