import { Section } from '../../../components/common/Section'
import { Button } from '../../../components/ui/Button'
export function CTASection() {
  return (
    <Section reveal className="bg-foreground text-background text-center md:py-28">
      <p className="eyebrow mb-5 opacity-60">The margins are open</p>
      <h2 className="mx-auto max-w-[18ch]">Your story is still being written.</h2>
      <p className="mt-8">
        <Button to="/journal#margins" variant="inverse">
          Read the margins
        </Button>
      </p>
    </Section>
  )
}
