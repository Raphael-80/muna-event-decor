import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import Photo from '../common/Photo'

/** A menu of services. On large screens, pointing at a name changes the photograph. */
export default function ServicesIndex() {
  const [activeSlug, setActiveSlug] = useState(services[0].slug)

  return (
    <section data-tone="dark" className="bg-obsidian py-section text-soft">
      <div className="shell lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <h2 className="text-heading">What we design for</h2>
          <ul className="mt-10 border-t border-soft/20 lg:mt-14">
            {services.map(({ slug, name, summary, image }) => {
              const isActive = slug === activeSlug
              return (
                <li key={slug} className="border-b border-soft/20">
                  <Link
                    to={`/services#${slug}`}
                    onMouseEnter={() => setActiveSlug(slug)}
                    onFocus={() => setActiveSlug(slug)}
                    className="flex items-center gap-5 py-4 lg:grid lg:grid-cols-[1fr_15rem] lg:gap-8 lg:py-5"
                  >
                    <Photo image={image} sizes="96px" className="h-28 w-22 shrink-0 lg:hidden" />
                    <span className="contents max-lg:block">
                      <span
                        className={`block font-serif text-[1.65rem] leading-tight transition-[color,translate] duration-500 ease-drape lg:text-[clamp(2.1rem,3vw,3.1rem)] lg:leading-none ${
                          isActive ? 'lg:translate-x-4 lg:italic' : 'lg:text-soft/65'
                        }`}
                      >
                        {name}
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-soft/75 lg:mt-0">{summary}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-28 aspect-4/5 max-h-[calc(100svh-9rem)] w-full overflow-hidden">
            {services.map(({ slug, image }) => (
              <div
                key={slug}
                aria-hidden={slug !== activeSlug}
                className={`absolute inset-0 transition-opacity duration-700 ${slug === activeSlug ? 'opacity-100' : 'opacity-0'}`}
              >
                <Photo image={image} sizes="33vw" showLabel className="size-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
