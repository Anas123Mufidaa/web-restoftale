import { Link } from 'react-router-dom'
import { Section } from '../../../components/common/Section'
import { ProductGrid } from '../../product/components/ProductGrid'
import { getFeaturedProducts } from '../../../data/products'
export function FeaturedSection() {
  const products = getFeaturedProducts()
  return (
    <Section reveal>
      <p className="eyebrow text-muted mb-3">02 — Selected pieces</p>
      <div className="flex items-end justify-between gap-6">
        <h2>Featured</h2>
        <Link to="/collection" className="text-link mb-1">
          See the collection
        </Link>
      </div>
      <ProductGrid className="mt-10" products={products} />
    </Section>
  )
}
