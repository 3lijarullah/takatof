import { NavLink } from 'react-router-dom'
import { Home, Route, House, User } from 'lucide-react'
import { cx } from '../../lib/format'

const ITEMS = [
  { to: '/app', label: 'الرئيسية', icon: Home, end: true },
  { to: '/app/journey', label: 'رحلتي', icon: Route },
  { to: '/app/my-project', label: 'مشروعي', icon: House },
  { to: '/app/account', label: 'حسابي', icon: User },
]

export default function BottomNavigation() {
  return (
    <nav
      aria-label="التنقل السريع"
      className="safe-b fixed inset-x-0 bottom-0 z-[850] border-t border-line bg-white/95 backdrop-blur-xl md:hidden"
    >
      <ul className="mx-auto flex max-w-[30rem] items-stretch justify-around px-2 pt-1.5">
        {ITEMS.map((it) => (
          <li key={it.to} className="flex-1">
            <NavLink
              to={it.to}
              end={it.end}
              className={({ isActive }) =>
                cx(
                  'flex min-h-[3rem] flex-col items-center justify-center gap-1 rounded-[10px] py-1 transition-colors',
                  isActive ? 'text-primary' : 'text-muted',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <it.icon size={21} strokeWidth={isActive ? 2.3 : 1.8} />
                  <span className="text-[0.6875rem] font-medium">{it.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
