import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Link } from 'react-router-dom'
import { images } from '../../data/images'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { splitIntoColumns } from '../../utils/masonry'
import Photo from '../common/Photo'

const ratioOf = ({ image }) => images[image].height / images[image].width

/** A masonry wall with columns of different widths. */
export default function ProjectGallery({ projects, filterKey, onOpen }) {
  const isWide = useMediaQuery('(min-width: 64rem)')
  const isMedium = useMediaQuery('(min-width: 40rem)')
  const weights = isWide ? [1.3, 1, 1.15] : isMedium ? [1.2, 1] : [1]
  const columns = splitIntoColumns(projects, weights, ratioOf)

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={filterKey}
        className="flex items-start gap-5 lg:gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {columns.map(({ weight, items }, column) => (
          <ul
            key={weight}
            className={`min-w-0 space-y-12 lg:space-y-16 ${column === 1 ? 'sm:pt-24' : ''}`}
            style={{ flex: `${weight} 1 0` }}
          >
            {items.map((project, index) => (
              <li key={project.slug} className={!isMedium && index % 2 === 1 ? 'ml-[16%]' : ''}>
                <button
                  type="button"
                  onClick={() => onOpen(project)}
                  aria-label={`Open photos of ${project.title}`}
                  className="group block w-full cursor-zoom-in"
                >
                  <Photo
                    image={project.image}
                    natural
                    showLabel={project.concept}
                    sizes="(min-width: 64rem) 36vw, (min-width: 40rem) 50vw, 92vw"
                    priority={index === 0}
                    imageClassName="transition-transform duration-[1400ms] ease-drape group-hover:scale-[1.04]"
                  />
                </button>
                <h2 className="mt-4 text-subheading">
                  <Link to={`/portfolio/${project.slug}`} className="hover:italic">{project.title}</Link>
                </h2>
                <p className="text-sm text-obsidian/75">{project.category}</p>
              </li>
            ))}
          </ul>
        ))}
      </m.div>
    </AnimatePresence>
  )
}
