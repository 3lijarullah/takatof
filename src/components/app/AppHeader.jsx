import { useNavigate, useLocation, Link } from 'react-router-dom'
import { ArrowRight, Bell, Home } from 'lucide-react'
import Logo from '../ui/Logo'

export default function AppHeader({ title, showBack = true }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const atRoot = pathname === '/app'

  return (
    <header className="sticky top-0 z-[800] border-b border-line bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[68rem] items-center gap-3 px-5">
        {showBack && !atRoot ? (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="رجوع"
            className="-me-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-forest transition-colors hover:bg-mint"
          >
            <ArrowRight size={21} strokeWidth={1.9} />
          </button>
        ) : (
          <Link to="/" aria-label="تكاتف — الصفحة التعريفية" className="flex shrink-0 items-center">
            <Logo variant="lockup" height={30} />
          </Link>
        )}

        <span className="flex-1 truncate text-[1.0625rem] font-semibold text-forest">
          {title ?? 'تكاتف'}
        </span>

        <button
          type="button"
          aria-label="الإشعارات"
          className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-muted transition-colors hover:bg-mint hover:text-forest"
        >
          <Bell size={19} strokeWidth={1.8} />
          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-primary" />
        </button>

        <Link
          to="/"
          aria-label="الخروج إلى الصفحة التعريفية"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-muted transition-colors hover:bg-mint hover:text-forest"
        >
          <Home size={19} strokeWidth={1.8} />
        </Link>
      </div>
    </header>
  )
}
