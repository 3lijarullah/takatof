import { Check, Star, ChevronLeft } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { cx, num } from '../../lib/format'

export function FeaturedDeveloper({ dev, onChoose, onShowProjects, disabled }) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-primary/25 bg-white">
      <div className="border-b border-line bg-mint/50 px-6 py-5">
        <Badge tone="brand" icon={Star}>
          توصية تكاتف
        </Badge>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[1.5rem] font-bold text-ink">{dev.name}</h3>
            <p className="mt-1 text-[0.9375rem] text-muted">{dev.tagline}</p>
          </div>
          <span className="num flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.9375rem] font-semibold text-ink">
            <Star size={15} className="fill-[#E8B54B] text-[#E8B54B]" />
            {dev.rating}
          </span>
        </div>
      </div>

      <div className="px-6 py-6">
        <h4 className="text-[1rem] font-semibold text-ink">لماذا نوصي به؟</h4>
        <ul className="mt-4 space-y-3">
          {dev.reasons.map((r) => (
            <li key={r} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
              <Check size={17} strokeWidth={3} className="mt-1 shrink-0 text-success" />
              {r}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-6">
          {dev.stats.map((s) => (
            <div key={s.label}>
              <div className="num ltr text-[1.25rem] font-bold leading-none text-ink">{s.value}</div>
              <div className="mt-1.5 text-[0.75rem] leading-snug text-muted">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-baseline justify-between border-t border-line pt-5 text-[0.9375rem]">
          <span className="text-muted">تكلفة البناء المعروضة</span>
          <span className="num font-semibold text-ink">{num(dev.costPerMeter)} ر.س / م²</span>
        </div>
        <div className="mt-2.5 flex items-baseline justify-between text-[0.9375rem]">
          <span className="text-muted">مدة التنفيذ</span>
          <span className="font-semibold text-ink">{dev.duration}</span>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <Button onClick={onChoose} size="lg" full disabled={disabled}>
            اختيار هذا المطور
          </Button>
          <Button onClick={onShowProjects} variant="ghost" size="md" full>
            عرض المشاريع السابقة
            <ChevronLeft size={17} />
          </Button>
        </div>
      </div>
    </div>
  )
}

export function AlternativeDeveloper({ dev, selected, onChoose, onShowProjects }) {
  return (
    <div
      className={cx(
        'rounded-[12px] border bg-white px-5 py-4 transition-colors',
        selected ? 'border-primary' : 'border-line',
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h4 className="truncate text-[1.0625rem] font-medium text-ink">{dev.name}</h4>
          <p className="num mt-0.5 text-[0.8125rem] text-muted">
            {num(dev.costPerMeter)} ر.س / م² · {dev.duration}
          </p>
        </div>
        <span className="num flex shrink-0 items-center gap-1.5 text-[0.875rem] font-medium text-muted">
          <Star size={14} className="fill-[#E8B54B] text-[#E8B54B]" />
          {dev.rating}
        </span>
      </div>

      <div className="mt-3 flex gap-2">
        <Button onClick={onChoose} variant="secondary" size="sm">
          اختيار
        </Button>
        <Button onClick={onShowProjects} variant="quiet" size="sm">
          المشاريع السابقة
        </Button>
      </div>
    </div>
  )
}
