import heroImage from '../../../assets/images/home/home-hero.jpg'

export function CollectionHero() {
  return (
    <section className="relative flex min-h-[50svh] items-end overflow-hidden">
      <img
        src={heroImage}
        alt="Rest of Tale black T-shirts hanging in the studio"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      <div className="page-gutter relative z-[1] w-full pb-10 text-white md:pb-14">
        <p className="eyebrow mb-3 opacity-80">Collection — Chapter 001</p>
        <h1>Unfinished.</h1>
      </div>
    </section>
  )
}
