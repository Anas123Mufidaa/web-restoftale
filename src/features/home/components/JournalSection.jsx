import { Link } from 'react-router-dom'
import { Section } from '../../../components/common/Section'
import { JournalCard } from '../../journal/components/JournalCard'
import { JOURNAL_ENTRIES } from '../../../data/journal'
export function JournalSection() {
  const entries = JOURNAL_ENTRIES.slice(0, 3)
  return (
    <Section reveal>
      <p className="eyebrow text-muted mb-3">03 — Journal</p>
      <div className="flex items-end justify-between gap-6">
        <h2>Notes from the margins.</h2>
        <Link to="/journal" className="text-link mb-1 shrink-0">
          Read all
        </Link>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
        {entries.map((entry) => (
          <JournalCard key={entry.title} entry={entry} />
        ))}
      </div>
    </Section>
  )
}
