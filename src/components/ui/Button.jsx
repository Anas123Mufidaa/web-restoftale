import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'
const base =
  'inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-[0.6875rem] font-semibold tracking-[0.16em] uppercase no-underline cursor-pointer transition-opacity disabled:opacity-40 disabled:cursor-not-allowed'
const variants = {
  solid: 'bg-foreground text-background border border-foreground',
  outline: 'bg-transparent text-foreground border border-foreground',
  inverse: 'bg-background text-foreground border border-background',
}
export function Button({ to, href, variant = 'solid', className, children, ...props }) {
  const classes = cn(base, variants[variant], className)
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
