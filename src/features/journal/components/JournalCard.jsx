import { Link } from 'react-router-dom'

export function JournalCard({ entry, expandable = false }) {
  if (expandable) {
    return (
      <article id={entry.slug} className="border-border scroll-mt-24 border-t">
        <details className="group">
          <summary className="cursor-pointer list-none py-8 md:py-12 [&::-webkit-details-marker]:hidden">
            <div className="editorial-grid items-end">
              <img
                src={entry.image}
                alt={entry.imageAlt}
                className="aspect-square h-full w-full object-cover"
                loading="lazy"
              />
              <div>
                <p className="eyebrow text-muted mb-4">{entry.category}</p>
                <h2>{entry.title}</h2>
                <p className="text-muted mt-5 max-w-[48ch] text-base md:text-lg">{entry.body}</p>
                <span className="text-link mt-6 inline-block group-open:hidden">
                  Read entry <span aria-hidden="true">+</span>
                </span>
                <span className="text-link mt-6 hidden underline group-open:inline-block">
                  Close entry <span aria-hidden="true">−</span>
                </span>
              </div>
            </div>
          </summary>
          <div className="editorial-grid pb-12 md:pb-20">
            <div aria-hidden="true" />
            <div className="max-w-[62ch] text-base leading-7 md:text-lg md:leading-8">
              {entry.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </details>
      </article>
    )
  }

  return (
    <Link to={`/journal#${entry.slug}`} className="group block no-underline">
      <img src={entry.image} alt="" className="aspect-[4/5] w-full object-cover" loading="lazy" />
      <div className="pt-5">
        <p className="eyebrow text-muted mb-3">{entry.category}</p>
        <h3 className="group-hover:underline group-hover:underline-offset-4">{entry.title}</h3>
        <p className="text-muted mt-4 max-w-[42ch]">{entry.body}</p>
      </div>
    </Link>
  )
}
