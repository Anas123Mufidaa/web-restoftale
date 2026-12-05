import { Button } from '../../../components/ui/Button'
import { formatIDR } from '../../../utils/currency'
export function CartSummary({ subtotal }) {
  return (
    <div className="border-foreground mt-8 border-t pt-6">
      <div className="flex items-baseline justify-between gap-6">
        <p className="eyebrow m-0">Subtotal</p>
        <p className="m-0 text-2xl">{formatIDR(subtotal)}</p>
      </div>
      <Button to="/checkout" className="mt-6 w-full">
        Checkout
      </Button>
    </div>
  )
}
