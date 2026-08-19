import { cx } from '../../lib/format'

export default function GroupMember({ member, isYou = false }) {
  return (
    <li className="flex items-center gap-3.5 border-b border-line py-4 last:border-b-0">
      <span
        className={cx(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[0.9375rem] font-semibold',
          isYou ? 'bg-primary text-white' : 'bg-mint text-primary',
        )}
      >
        {member.name.charAt(0)}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-[1rem] font-medium text-ink">{member.name}</span>
          {isYou ? (
            <span className="shrink-0 rounded-full bg-mint px-2 py-0.5 text-[0.6875rem] font-medium text-primary">
              أنت
            </span>
          ) : null}
        </div>
        <p className="mt-0.5 truncate text-[0.875rem] text-muted">{member.traits.join(' · ')}</p>
      </div>

      {member.score ? (
        <span className="num shrink-0 text-[0.9375rem] font-semibold text-success">
          {member.score}%
        </span>
      ) : null}
    </li>
  )
}
