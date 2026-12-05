import { useScrollReveal } from '../../hooks/useScrollReveal'
import { cn } from '../../utils/cn'
export function Section({
  as: Tag = 'section',
  reveal = false,
  wrap = true,
  className,
  children,
  ...props
}) {
  const [ref, visible] = useScrollReveal({
    enabled: reveal,
  })
  return (
    <Tag
      ref={reveal ? ref : undefined}
      data-visible={reveal ? visible : undefined}
      className={cn(wrap && 'section-shell', reveal && 'reveal', className)}
      {...props}
    >
      {children}
    </Tag>
  )
}
