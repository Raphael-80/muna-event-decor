import { Link } from 'react-router-dom'
import { findProject } from '../../data/projects'
import Button from '../common/Button'
import Photo from '../common/Photo'
import Unveil from '../common/Unveil'

const layouts = {
  // Photograph runs off the left edge.
  left: {
    photo: 'mr-[10%] lg:col-span-6 lg:mr-0 lg:-ml-[var(--spacing-gutter)]',
    ratio: 'aspect-4/5 lg:aspect-5/6',
    text: 'lg:col-span-5 lg:col-start-8 lg:self-center',
  },
  // Narrower photograph on the right, text aligned to its foot.
  right: {
    photo: 'ml-[18%] lg:order-2 lg:col-span-5 lg:col-start-8 lg:ml-0',
    ratio: 'aspect-4/5',
    text: 'lg:col-span-5 lg:col-start-2 lg:self-end',
  },
}

export default function ServiceSection({ service, layout }) {
  return layout === 'panorama' ? <Panorama service={service} /> : <Split service={service} layout={layouts[layout]} />
}

function Split({ service, layout }) {
  return (
    <section id={service.slug} className="shell grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
      <Unveil className={layout.photo}>
        <Photo image={service.image} sizes="(min-width: 64rem) 50vw, 90vw" showLabel className={layout.ratio} />
      </Unveil>
      <ServiceText service={service} className={layout.text} />
    </section>
  )
}

function Panorama({ service }) {
  return (
    <section id={service.slug} className="py-14 lg:py-20">
      <Photo
        image={service.image}
        sizes="100vw"
        className="aspect-4/3 lg:aspect-auto lg:h-[88svh]"
        showLabel
        labelClassName="right-3 top-3 lg:top-auto lg:bottom-3"
      />
      <div className="shell">
        <ServiceText
          service={service}
          className="relative -mt-16 bg-soft p-7 sm:p-12 lg:-mt-36 lg:w-7/12 lg:p-16"
        />
      </div>
    </section>
  )
}

function ServiceText({ service, className }) {
  const project = service.project && findProject(service.project)

  return (
    <div className={className}>
      <h2 className="text-title">{service.name}</h2>
      <p className="mt-6 max-w-[52ch] text-obsidian/85">{service.description}</p>
      <h3 className="mt-9 font-sans text-sm font-semibold">This may include</h3>
      <ul className="mt-2 font-serif text-xl leading-snug">
        {service.mayInclude.map((item) => (
          <li key={item} className="border-b border-obsidian/20 py-2.5">{item}</li>
        ))}
      </ul>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Button to={`/book?event=${service.slug}`} aria-label={`Enquire about ${service.name.toLowerCase()}`}>
          Enquire
        </Button>
        {project && (
          <Link to={`/portfolio/${project.slug}`} className="line-link">
            See “{project.title}”
          </Link>
        )}
      </div>
    </div>
  )
}
