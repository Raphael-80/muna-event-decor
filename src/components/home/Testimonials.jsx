import { testimonials } from '../../data/testimonials'

/** Hidden until genuine testimonials are added to data/testimonials.js. */
export default function Testimonials() {
  if (testimonials.length === 0) return null
  const [lead, ...others] = testimonials

  return (
    <section className="py-section">
      <div className="shell">
        <h2 className="sr-only">What clients say</h2>
        <Quote {...lead} className="max-w-[24ch] text-title" />
        {others.length > 0 && (
          <div className="mt-20 grid gap-12 md:grid-cols-2 lg:ml-[33.3%]">
            {others.map((item) => (
              <Quote key={item.name + item.event} {...item} className="text-subheading" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function Quote({ quote, name, event, className }) {
  return (
    <figure>
      <blockquote className={`font-serif italic ${className}`}>“{quote}”</blockquote>
      <figcaption className="mt-5 text-sm">
        <span className="font-semibold">{name}</span>, {event}
      </figcaption>
    </figure>
  )
}
