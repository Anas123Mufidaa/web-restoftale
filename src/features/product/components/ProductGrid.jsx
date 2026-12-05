import { ProductCard } from './ProductCard'
import { cn } from '../../../utils/cn'
export function ProductGrid({ products, className }) {
  return (
    <div className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6', className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
