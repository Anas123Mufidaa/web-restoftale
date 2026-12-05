import { Section } from '../../components/common/Section'
import { Button } from '../../components/ui/Button'
import { CartItem } from './components/CartItem'
import { CartSummary } from './components/CartSummary'
import { useCart } from '../../context/CartContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
export default function CartPage() {
  useDocumentTitle('Bag')
  const { items, subtotal, increment, decrement } = useCart()
  if (items.length === 0) {
    return (
      <Section>
        <h1>Bag</h1>
        <p>Your bag is empty.</p>
        <Button to="/collection">Browse the collection</Button>
      </Section>
    )
  }
  return (
    <Section className="editorial-grid items-start">
      <div>
        <p className="eyebrow text-muted mb-4">Shopping bag</p>
        <h1>Bag</h1>
      </div>
      <div>
        <ul className="border-border m-0 list-none border-t p-0">
          {items.map((item, index) => (
            <CartItem
              key={`${item.id}-${item.size}-${item.color}`}
              item={item}
              onIncrement={() => increment(index)}
              onDecrement={() => decrement(index)}
            />
          ))}
        </ul>
        <CartSummary subtotal={subtotal} />
      </div>
    </Section>
  )
}
