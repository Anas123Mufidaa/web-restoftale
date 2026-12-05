import { useState } from 'react'
import { Section } from '../../components/common/Section'
import { EmptyState } from '../../components/common/EmptyState'
import archiveImage from '../../assets/images/archive/chapter-001.webp'
import { CollectionHero } from './components/CollectionHero'
import { CollectionFilter } from './components/CollectionFilter'
import { ProductGrid } from '../product/components/ProductGrid'
import { JournalCard } from '../journal/components/JournalCard'
import { CATEGORIES, PRODUCTS } from '../../data/products'
import { JOURNAL_ENTRIES } from '../../data/journal'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
export default function CollectionPage() {
  useDocumentTitle('Collection')
  const [filter, setFilter] = useState('All')
  const products = filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)
  const campaignNotes = JOURNAL_ENTRIES.filter((entry) => entry.category === 'Campaign Notes')
  return (
    <>
      <CollectionHero />

      <Section>
        <p className="eyebrow text-muted">Unfinished: Chapter 001</p>
        <h2>A state of becoming.</h2>
        <p className="mt-5 max-w-[50ch]">
          An exploration of identity, imperfection, and the quiet rebellion of refusing to become
          what the world expects.
        </p>

        <CollectionFilter categories={CATEGORIES} selected={filter} onSelect={setFilter} />

        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <EmptyState>Nothing here yet.</EmptyState>
        )}
      </Section>

      <Section reveal className="editorial-grid">
        <img
          src={archiveImage}
          alt="Model wearing the Winter Spring Tree suede jacket in a green field"
          className="aspect-video w-full object-cover"
          loading="lazy"
        />
        <div>
          <h3>Related</h3>
          <div className="mt-6 grid grid-cols-1 gap-6">
            {campaignNotes.map((entry) => (
              <JournalCard key={entry.title} entry={entry} />
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
