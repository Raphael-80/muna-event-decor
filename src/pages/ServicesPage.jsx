import EnquiryBanner from '../components/common/EnquiryBanner'
import ServiceSection from '../components/services/ServiceSection'
import { seo } from '../config/seo'
import { images } from '../data/images'
import { services } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'

/** Wide photographs run full width; the rest alternate sides. */
function assignLayouts(list) {
  let side = 'right'
  return list.map((service) => {
    const { width, height } = images[service.image]
    if (width > height * 1.2) return { service, layout: 'panorama' }
    side = side === 'left' ? 'right' : 'left'
    return { service, layout: side }
  })
}

const sections = assignLayouts(services)

export default function ServicesPage() {
  usePageMeta(seo['/services'])

  return (
    <>
      <section className="shell grid gap-12 pt-36 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-52 lg:pb-28">
        <div className="lg:col-span-7">
          <h1 className="max-w-[11ch] text-hero">Every occasion has its own atmosphere.</h1>
          <p className="mt-8 max-w-[46ch] text-[1.05rem] text-obsidian/80">
            No two events ask for the same thing, so nothing here is a fixed package. Find the closest starting point
            and we will design from there.
          </p>
        </div>
        <nav aria-label="Services on this page" className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <ul className="border-t border-obsidian/25">
            {services.map(({ slug, name }) => (
              <li key={slug} className="border-b border-obsidian/25">
                <a href={`#${slug}`} className="block py-2.5 font-serif text-xl transition-[padding] duration-500 ease-drape hover:pl-3 hover:italic">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {sections.map(({ service, layout }) => (
        <ServiceSection key={service.slug} service={service} layout={layout} />
      ))}

      <div className="h-section" />
      <EnquiryBanner
        image="roomDressed"
        heading="Let’s design yours."
        text="Share the date, the place and what you have in mind. No detail is too early to mention."
      />
    </>
  )
}
