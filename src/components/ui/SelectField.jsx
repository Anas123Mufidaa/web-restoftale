import { useId } from 'react'
import { cn } from '../../utils/cn'
export function SelectField({ label, id, className, children, ...props }) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  return (
    <div>
      <label htmlFor={fieldId} className="mt-[14px] mb-1 block">
        {label}
      </label>
      <select
        id={fieldId}
        className={cn('border-border w-full rounded-none border bg-transparent p-3', className)}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}
