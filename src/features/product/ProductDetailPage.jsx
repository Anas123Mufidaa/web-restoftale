import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Section } from '../../components/common/Section'
import { Row } from '../../components/common/Row'
import { Button } from '../../components/ui/Button'
import { ProductGallery } from './components/ProductGallery'
import { ColorSelector } from './components/ColorSelector'
import { SizeSelector } from './components/SizeSelector'
import { StockInformation } from './components/StockInformation'
import { RelatedProducts } from './components/RelatedProducts'
import { getProductById, getRelatedProducts } from '../../data/products'
import { useInventory } from '../../context/InventoryContext'
import { useCart } from '../../context/CartContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { formatIDR } from '../../utils/currency'
function ProductNotFound() {
  useDocumentTitle('Product not found')
  return (
    <Section>
      <h1>Product not found.</h1>
      <p className="mt-6">
        <Button to="/collection" variant="outline">
          Back to the collection
        </Button>
      </p>
    </Section>
  )
}
function ProductDetail({ product }) {
  const navigate = useNavigate()
  const { getAvailable } = useInventory()
  const { addItem } = useCart()
  useDocumentTitle(product.name)
  const [selection, setSelection] = useState({
    size: null,
    color: product.colors[0],
  })
  const available = selection.size ? getAvailable(product, selection.size) : 0
  const canAdd = Boolean(selection.size) && available > 0
  const related = getRelatedProducts(product.id)
  const handleAdd = () => {
    if (!canAdd) return
    addItem(product, selection)
    navigate('/cart')
  }
  return (
    <>
      <Section className="editorial-grid">
        <ProductGallery images={product.images} />

        <div>
          <h1 className="text-[clamp(2.75rem,5vw,4.5rem)]">{product.name}</h1>
          <p className="text-lg md:text-xl">
            {formatIDR(product.price)} · {product.collection}
          </p>
          <p>{product.description}</p>

          <ColorSelector
            colors={product.colors}
            selected={selection.color}
            onSelect={(color) =>
              setSelection((current) => ({
                ...current,
                color,
              }))
            }
          />
          <SizeSelector
            product={product}
            selected={selection.size}
            onSelect={(size) =>
              setSelection((current) => ({
                ...current,
                size,
              }))
            }
            getAvailable={getAvailable}
          />
          <StockInformation size={selection.size} available={available} />

          <div className="mt-2 mb-4">
            <Button onClick={handleAdd} disabled={!canAdd}>
              Add to bag
            </Button>
          </div>

          <Row>
            <span>Material</span>
            <span className="text-right">{product.material}</span>
          </Row>
          <Row>
            <span>Fit</span>
            <span className="text-right">{product.fit}</span>
          </Row>
          <Row>
            <span>Shipping</span>
            <span className="text-right">
              [Placeholder] Courier rates are calculated at checkout.
            </span>
          </Row>
        </div>
      </Section>

      <RelatedProducts products={related} />
    </>
  )
}
export default function ProductDetailPage() {
  const { productId } = useParams()
  const product = getProductById(productId)
  if (!product) return <ProductNotFound />
  return <ProductDetail key={product.id} product={product} />
}
