import { useId } from 'react'
import { cn } from '../../utils/cn'
export function Checkbox({ label, id, className, ...props }) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  return (
    <label htmlFor={fieldId} className={cn('mt-[14px] flex items-start gap-2', className)}>
      <input id={fieldId} type="checkbox" className="mt-1 w-auto" {...props} />
      <span>{label}</span>
    </label>
  )
}
