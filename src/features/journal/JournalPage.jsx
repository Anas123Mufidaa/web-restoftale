import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Section } from '../../components/common/Section'
import { JournalCard } from './components/JournalCard'
import { JOURNAL_ENTRIES } from '../../data/journal'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export default function JournalPage() {
  useDocumentTitle('Journal')
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return undefined
    const frame = window.requestAnimationFrame(() => {
      const article = document.getElementById(hash.slice(1))
      article?.querySelector('details')?.setAttribute('open', '')
      article?.scrollIntoView({ block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <Section>
      <div className="editorial-grid items-end pb-12 md:pb-20">
        <div>
          <p className="eyebrow text-muted mb-4">Rest of Tale — Journal</p>
          <h1>Journal</h1>
        </div>
        <p className="m-0 max-w-[52ch] text-xl font-light md:text-2xl">
          Thoughts, visual studies, and fragments from the process of becoming.
        </p>
      </div>

      <nav className="mb-12 flex flex-wrap gap-x-8 gap-y-4 md:mb-20" aria-label="Journal entries">
        {JOURNAL_ENTRIES.map((entry) => (
          <a key={entry.slug} href={`#${entry.slug}`} className="text-link text-muted">
            {entry.category}
          </a>
        ))}
      </nav>

      <div>
        {JOURNAL_ENTRIES.map((entry) => (
          <JournalCard key={entry.slug} entry={entry} expandable />
        ))}
      </div>
    </Section>
  )
}
