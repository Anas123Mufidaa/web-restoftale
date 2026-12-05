import { Section } from '../../components/common/Section'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
export default function AboutPage() {
  useDocumentTitle('About')
  return (
    <Section className="editorial-grid">
      <h1>Uncover the untold.</h1>
      <div className="md:mt-24">
        <p className="max-w-[40ch] text-xl font-light md:text-2xl">
          Every person has parts of their story they haven’t told yet, sometimes not even to
          themselves. Rest of Tale is a place for those parts: in clothes, photographs and the words
          people send us.
        </p>
        <p className="text-muted mt-4 max-w-[40ch]">
          [Sample copy. Replace with the brand’s own words.]
        </p>
      </div>
    </Section>
  )
}
