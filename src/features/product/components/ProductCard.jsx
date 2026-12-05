import { Link } from 'react-router-dom'
import { ProductImage } from './ProductImage'
import { formatIDR } from '../../../utils/currency'
import { useInventory } from '../../../context/InventoryContext'
export function ProductCard({ product }) {
  const { productSoldOut } = useInventory()
  const soldOut = productSoldOut(product)
  return (
    <Link to={`/product/${product.id}`} className="block no-underline">
      <div className="bg-background aspect-square overflow-hidden">
        <ProductImage image={product.images[0]} sizes="(min-width: 701px) 45vw, 100vw" />
      </div>
      <div className="space-y-1 pt-4">
        <p className="m-0 text-base">{product.name}</p>
        <p className="text-muted m-0 text-sm">
          {formatIDR(product.price)}
          {soldOut ? ' · Sold out' : ''}
        </p>
      </div>
    </Link>
  )
}
