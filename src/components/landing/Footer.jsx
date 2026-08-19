import Logo from '../ui/Logo'
import { NAV_LINKS } from '../../data/landing'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-warm py-12">
      <div className="shell flex flex-col gap-9 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo variant="full" height={64} />
          <p className="mt-5 max-w-[44ch] text-[0.875rem] leading-relaxed text-muted">
            منصة سعودية للتطوير السكني التعاوني — نموذج أولي تفاعلي لأغراض العرض.
          </p>
        </div>

        <nav aria-label="روابط الصفحة" className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.875rem] text-muted transition-colors hover:text-forest"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="shell mt-9 border-t border-line pt-6">
        <p className="text-[0.8125rem] leading-relaxed text-muted">
          © <span className="num">2026</span> تكاتف · TAKATOF. جميع الأرقام والأسماء والمشاريع
          المعروضة تجريبية لأغراض العرض التوضيحي.
        </p>
      </div>
    </footer>
  )
}
