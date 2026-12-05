import { cn } from '../../utils/cn'
const base =
  'option-button min-w-[48px] min-h-[48px] px-[14px] border border-border cursor-pointer transition-colors disabled:cursor-not-allowed'
export function OptionButton({ pressed = false, disabled = false, className, children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      className={cn(base, disabled && 'line-through opacity-40', className)}
      {...props}
    >
      {children}
    </button>
  )
}
