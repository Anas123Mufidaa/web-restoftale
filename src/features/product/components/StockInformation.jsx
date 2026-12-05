import { availabilityMessage } from '../../../utils/inventory'
export function StockInformation({ size, available }) {
  return (
    <p aria-live="polite" className="text-muted">
      {availabilityMessage(size, available)}
    </p>
  )
}
