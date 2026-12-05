import { BrandLogo } from '../common/BrandLogo'
import { SITE } from '../../config/siteConfig'
export function Footer() {
  return (
    <footer className="page-gutter bg-foreground text-background flex flex-wrap justify-between gap-12 pt-18 pb-10">
      <div>
        <BrandLogo className="h-[48px] invert" />
        <p className="eyebrow mt-3 opacity-60">{SITE.tagline}</p>
      </div>
      <p className="eyebrow opacity-60">
        © {new Date().getFullYear()} {SITE.name}
        <br />
        Demo store — no real orders or payments.
      </p>
    </footer>
  )
}
