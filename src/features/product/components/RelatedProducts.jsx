import { Section } from '../../../components/common/Section'
import { ProductGrid } from './ProductGrid'
export function RelatedProducts({ products }) {
  if (!products || products.length === 0) return null
  return (
    <Section reveal>
      <h3>Related</h3>
      <ProductGrid className="mt-6" products={products} />
    </Section>
  )
}
