import { HeroSection } from './components/HeroSection'
import { ManifestoSection } from './components/ManifestoSection'
import { PhilosophySection } from './components/PhilosophySection'
import { FeaturedSection } from './components/FeaturedSection'
import { JournalSection } from './components/JournalSection'
import { CTASection } from './components/CTASection'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
export default function HomePage() {
  useDocumentTitle()
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <PhilosophySection />
      <FeaturedSection />
      <JournalSection />
      <CTASection />
    </>
  )
}
