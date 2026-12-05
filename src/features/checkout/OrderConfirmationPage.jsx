import { Section } from '../../components/common/Section'
import { Button } from '../../components/ui/Button'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { readSessionValue } from '../../services/storageService'
import { STORAGE_KEYS } from '../../config/siteConfig'
export default function OrderConfirmationPage() {
  useDocumentTitle('Thank you')
  const reference = readSessionValue(STORAGE_KEYS.lastOrder, 'RT-TEST')
  return (
    <Section>
      <h1>Thank you.</h1>
      <p>
        Test order <b>{reference}</b> recorded. No payment was taken and nothing will ship.
      </p>
      <Button to="/collection">Keep browsing</Button>
    </Section>
  )
}
