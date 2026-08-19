import { Link } from 'react-router-dom'
import { cx } from '../../lib/format'

const base =
  'inline-flex items-center justify-center gap-2 rounded-[12px] font-medium transition-all duration-200 select-none disabled:cursor-not-allowed'

const variants = {
  primary:
    'bg-primary text-white hover:bg-primary-dark active:scale-[0.99] disabled:bg-line disabled:text-muted',
  forest: 'bg-forest text-white hover:bg-primary active:scale-[0.99]',
  secondary:
    'bg-white text-forest border border-line hover:border-primary/45 hover:bg-mint/50 active:scale-[0.99] disabled:text-muted',
  light:
    'border border-white/40 text-white hover:bg-white hover:text-forest backdrop-blur-[2px] active:scale-[0.99]',
  ghost: 'text-primary hover:bg-mint/70',
  quiet: 'text-muted hover:text-forest',
}

const sizes = {
  sm: 'h-11 px-5 text-[0.9375rem]',
  md: 'h-[3rem] px-6 text-[1rem]',
  lg: 'h-[3.25rem] px-7 text-[1.0625rem]',
}

export default function Button({
  as,
  to,
  href,
  variant = 'primary',
  size = 'md',
  full,
  className,
  children,
  ...rest
}) {
  const cls = cx(base, variants[variant], sizes[size], full && 'w-full', className)

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  const Tag = as || 'button'
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  )
}
