import { Link } from 'react-router-dom'
import { QuantityControl } from './QuantityControl'
import { ProductImage } from '../../product/components/ProductImage'
import { getProductById } from '../../../data/products'
import { formatIDR } from '../../../utils/currency'

export function CartItem({ item, onIncrement, onDecrement }) {
  const product = getProductById(item.id)

  return (
    <li className="border-border grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-b py-6 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:gap-6">
      <Link
        to={`/product/${item.id}`}
        aria-label={`View ${item.name}`}
        className="bg-background aspect-square overflow-hidden"
      >
        <ProductImage image={product.images[0]} sizes="120px" />
      </Link>

      <div className="min-w-0">
        <Link to={`/product/${item.id}`} className="text-lg no-underline hover:underline">
          {item.name}
        </Link>
        <p className="eyebrow text-muted mt-2 mb-4">
          {item.color} · {item.size}
        </p>
        <QuantityControl qty={item.qty} onIncrement={onIncrement} onDecrement={onDecrement} />
      </div>

      <p className="col-start-2 m-0 text-right sm:col-start-3 sm:row-start-1">
        {formatIDR(item.price * item.qty)}
      </p>
    </li>
  )
}
