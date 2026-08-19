import { Check, Landmark, ShieldCheck, Wallet } from 'lucide-react'
import { cx } from '../../lib/format'

const ICONS = { bank: Landmark, gov: ShieldCheck, other: Wallet }

export default function FinancingSource({ source, selected, onToggle, disabled }) {
  const Icon = ICONS[source.icon]

  return (
    <button
      type="button"
      onClick={() => onToggle(source.id)}
      aria-pressed={selected}
      disabled={disabled}
      className={cx(
        'flex w-full items-start gap-4 rounded-[12px] border bg-white px-5 py-4 text-right transition-all duration-200',
        selected ? 'border-primary bg-mint/50' : 'border-line hover:border-primary/40',
        disabled && 'opacity-60',
      )}
    >
      <span
        className={cx(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] transition-colors',
          selected ? 'bg-primary text-white' : 'bg-mint text-primary',
        )}
      >
        <Icon size={19} strokeWidth={1.9} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[1rem] font-medium text-ink">{source.title}</span>
        <span className="mt-1 block text-[0.875rem] leading-relaxed text-muted">
          {source.description}
        </span>
      </span>

      <span
        className={cx(
          'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors',
          selected ? 'border-primary bg-primary text-white' : 'border-line bg-white',
        )}
      >
        {selected ? <Check size={14} strokeWidth={3.5} /> : null}
      </span>
    </button>
  )
}
