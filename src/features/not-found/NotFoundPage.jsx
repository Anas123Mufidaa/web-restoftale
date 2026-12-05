import { Section } from '../../components/common/Section'
import { Button } from '../../components/ui/Button'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
export default function NotFoundPage() {
  useDocumentTitle('Not found')
  return (
    <Section>
      <h1>Page not found.</h1>
      <p>That page is still unwritten.</p>
      <Button to="/" variant="outline">
        Return home
      </Button>
    </Section>
  )
}
