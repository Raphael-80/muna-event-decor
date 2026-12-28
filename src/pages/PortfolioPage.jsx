import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EnquiryBanner from '../components/common/EnquiryBanner'
import CategoryFilter from '../components/portfolio/CategoryFilter'
import Lightbox from '../components/portfolio/Lightbox'
import ProjectGallery from '../components/portfolio/ProjectGallery'
import { seo } from '../config/seo'
import { categories, projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'

const toParam = (category) => category.toLowerCase().replace(/\s+/g, '-')

export default function PortfolioPage() {
  usePageMeta(seo['/portfolio'])
  const [searchParams, setSearchParams] = useSearchParams()
  const [openIndex, setOpenIndex] = useState(null)

  // The filter lives in the address, so a filtered view can be shared.
  const active = categories.find((category) => toParam(category) === searchParams.get('category')) ?? 'All'
  const visible = active === 'All' ? projects : projects.filter(({ category }) => category === active)
  const photos = visible.flatMap((project) => project.gallery.map((image) => ({ image, project })))

  const selectCategory = (category) =>
    setSearchParams(category === 'All' ? {} : { category: toParam(category) }, {
      replace: true,
      preventScrollReset: true,
    })

  return (
    <>
      <section className="shell pt-32 pb-10 lg:pt-44">
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-hero lg:col-span-7">Portfolio</h1>
          {projects.some(({ concept }) => concept) && (
            <p className="mt-5 max-w-[44ch] text-sm text-obsidian/80 lg:col-span-4 lg:col-start-9 lg:mt-0">
              Images marked “Concept image” are design visuals, shown until our event photographs are added. They are
              not client events.
            </p>
          )}
        </div>
        <div className="mt-9 border-t border-obsidian/25 pt-4">
          <CategoryFilter active={active} onSelect={selectCategory} />
        </div>
      </section>

      <section aria-label="Projects" className="shell pb-section">
        {visible.length > 0 ? (
          <ProjectGallery
            projects={visible}
            filterKey={active}
            onOpen={(project) => setOpenIndex(photos.findIndex((photo) => photo.project === project))}
          />
        ) : (
          <p className="py-16 text-lg">Nothing in this category yet. Choose “All” to see every project.</p>
        )}
      </section>

      {openIndex !== null && (
        <Lightbox items={photos} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}

      <EnquiryBanner
        image="longTable"
        heading="Picture yours here."
        text="If something on this page is close to what you have in mind, tell us which one."
      />
    </>
  )
}
