import { OptionButton } from '../../../components/ui/OptionButton'
export function QuantityControl({ qty, onDecrement, onIncrement }) {
  return (
    <span className="flex items-center gap-2">
      <OptionButton onClick={onDecrement} aria-label="Decrease quantity">
        −
      </OptionButton>
      <span aria-live="polite">{qty}</span>
      <OptionButton onClick={onIncrement} aria-label="Increase quantity">
        +
      </OptionButton>
    </span>
  )
}
