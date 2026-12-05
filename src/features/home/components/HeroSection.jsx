import heroImage from '../../../assets/images/home/home-hero.jpg'

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100svh-65px)] items-end overflow-hidden md:min-h-[calc(100svh-88px)]">
      <img
        src={heroImage}
        alt="Rest of Tale black T-shirts hanging in the studio"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
      <div className="page-gutter relative z-[1] w-full pb-12 text-white md:pb-20">
        <p className="eyebrow mb-4 opacity-80">Chapter 001 — Unfinished</p>
        <h1 className="max-w-[12ch]">Clothes for stories still unfolding.</h1>
        <p className="mt-5 max-w-[34ch] text-base font-light md:text-lg">
          Made for the quiet, unfinished parts of who we are becoming.
        </p>
      </div>
    </section>
  )
}
