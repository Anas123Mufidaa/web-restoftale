import { Link } from 'react-router-dom'
import { Section } from '../../components/common/Section'
import { Row } from '../../components/common/Row'
import { ARCHIVE_CHAPTERS } from '../../data/archive'
import { getProductById } from '../../data/products'
import { useInventory } from '../../context/InventoryContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
export default function ArchivePage() {
  useDocumentTitle('Archive')
  const { productSoldOut } = useInventory()
  return (
    <Section>
      <h1>Archive</h1>
      <p className="text-muted">Past releases stay here, even when sold out.</p>

      {ARCHIVE_CHAPTERS.map((chapter) => (
        <div key={chapter.chapter} className="editorial-grid mt-12 md:mt-20">
          <img
            src={chapter.image}
            alt={chapter.imageAlt}
            className="aspect-[4/5] h-full w-full object-cover"
          />
          <div>
            <p className="eyebrow text-muted">
              Chapter {chapter.chapter} · {chapter.year}
            </p>
            <h2>{chapter.title}</h2>
            <p>{chapter.statement}</p>

            {chapter.productIds.map((id) => {
              const product = getProductById(id)
              if (!product) return null
              return (
                <Row key={id}>
                  <Link to={`/product/${id}`} className="hover:underline">
                    {product.name}
                  </Link>
                  {productSoldOut(product) && <span className="text-muted">Sold out</span>}
                </Row>
              )
            })}
          </div>
        </div>
      ))}
    </Section>
  )
}
