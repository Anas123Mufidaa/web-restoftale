import { useId } from 'react'
import { cn } from '../../utils/cn'
export function TextField({ label, error, multiline = false, rows, id, className, ...props }) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const errorId = `${fieldId}-error`
  const Control = multiline ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={fieldId} className="mt-[14px] mb-1 block">
        {label}
      </label>
      <Control
        id={fieldId}
        rows={rows}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn('border-border w-full rounded-none border bg-transparent p-3', className)}
        {...props}
      />
      <div id={errorId} role="alert" className="text-danger min-h-[1em] text-[0.85rem]">
        {error}
      </div>
    </div>
  )
}
