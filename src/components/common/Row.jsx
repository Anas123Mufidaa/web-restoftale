import { cn } from '../../utils/cn'
export function Row({ as: Tag = 'div', className, children, ...props }) {
  return (
    <Tag
      className={cn(
        'border-border flex items-center justify-between gap-4 border-b py-5',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
