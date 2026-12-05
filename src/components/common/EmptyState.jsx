import { cn } from '../../utils/cn'
export function EmptyState({ children, className }) {
  return <p className={cn('text-muted', className)}>{children}</p>
}
