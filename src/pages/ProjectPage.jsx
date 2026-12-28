import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/common/Button'
import Photo from '../components/common/Photo'
import Lightbox from '../components/portfolio/Lightbox'
import { site } from '../config/site'
import { images } from '../data/images'
import { findProject, projects } from '../data/projects'
import { findService } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFoundPage from './NotFoundPage'

export default function ProjectPage() {
  const project = findProject(useParams().slug)
  // The key resets the photo viewer when moving between projects.
  return project ? <Project key={project.slug} project={project} /> : <NotFoundPage />
}

const isWide = (image) => images[image].width > images[image].height

function Project({ project }) {
  const [openIndex, setOpenIndex] = useState(null)
  const service = findService(project.service)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const photos = project.gallery.map((image) => ({ image, project }))
  const [cover, ...others] = project.gallery

  usePageMeta({ title: `${project.title} | ${site.name}`, description: project.description })

  const photoButton = (image, className, photoProps) => (
    <button
      key={image}
      type="button"
      onClick={() => setOpenIndex(project.gallery.indexOf(image))}
      aria-label={`Enlarge photo: ${images[image].alt}`}
      className={`block w-full cursor-zoom-in ${className}`}
    >
      <Photo image={image} showLabel {...photoProps} />
    </button>
  )

  return (
    <article>
      <div className="shell grid gap-x-8 gap-y-10 pt-32 lg:grid-cols-12 lg:pt-40">
        <div className={isWide(cover) ? 'lg:col-span-12' : 'lg:sticky lg:top-40 lg:col-span-5 lg:self-start'}>
          <Link to="/portfolio" className="line-link text-sm">All projects</Link>
          <h1 className="mt-4 text-hero">{project.title}</h1>
          <p className="mt-4 max-w-[34ch] font-serif text-subheading italic">{project.description}</p>
          {!isWide(cover) && <ProjectNotes project={project} service={service} className="mt-10" />}
        </div>
        {photoButton(cover, isWide(cover) ? 'lg:col-span-12' : 'lg:col-span-6 lg:col-start-7', {
          natural: true,
          priority: true,
          sizes: isWide(cover) ? '100vw' : '(min-width: 64rem) 50vw, 100vw',
        })}
        {isWide(cover) && (
          <ProjectNotes project={project} service={service} className="mt-6 lg:col-span-6 lg:col-start-5 lg:mt-14" />
        )}
      </div>

      {others.length > 0 && (
        <div className="shell mt-16 grid gap-6 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          {others.map((image, index) =>
            photoButton(
              image,
              isWide(image)
                ? index % 2 ? 'lg:col-span-7 lg:col-start-6' : 'lg:col-span-8'
                : index % 2 ? 'ml-auto w-[82%] lg:col-span-5 lg:col-start-8 lg:mt-40 lg:w-full' : 'lg:col-span-6',
              { natural: true, sizes: '(min-width: 64rem) 60vw, 100vw' },
            ),
          )}
        </div>
      )}

      <nav aria-label="Next project" className="mt-section border-t border-obsidian/20">
        <Link to={`/portfolio/${next.slug}`} className="group shell flex items-center justify-between gap-8 py-10 lg:py-14">
          <span>
            <span className="text-sm">Next project</span>
            <span className="mt-1 block font-serif text-title group-hover:italic">{next.title}</span>
          </span>
          <Photo image={next.image} sizes="180px" className="hidden aspect-4/5 w-36 shrink-0 sm:block" />
        </Link>
      </nav>

      {openIndex !== null && (
        <Lightbox
          items={photos}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          linkToProject={false}
        />
      )}
    </article>
  )
}

function ProjectNotes({ project, service, className }) {
  return (
    <div className={className}>
      <p className="max-w-[54ch] text-obsidian/85">{project.story}</p>
      <ul className="mt-7 border-t border-obsidian/25 text-[0.95rem]">
        {project.details.map((detail) => (
          <li key={detail} className="border-b border-obsidian/25 py-2.5">{detail}</li>
        ))}
      </ul>
      {project.concept && (
        <p className="mt-5 max-w-[54ch] text-sm text-obsidian/75">
          This is a design concept, not a completed client event.
        </p>
      )}
      <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Button to={`/book?event=${project.service}`}>Plan something similar</Button>
        {service && <Link to={`/services#${service.slug}`} className="line-link">{service.name}</Link>}
      </div>
    </div>
  )
}
