import Button from '../common/Button'
import ProjectTile from '../common/ProjectTile'
import Unveil from '../common/Unveil'
import { featuredSlugs, findProject } from '../../data/projects'

/** One entry per featured project: its shape and its place on the 12-column grid. */
const placements = [
  { ratio: 'aspect-4/3 lg:aspect-16/11', sizes: '(min-width: 64rem) 66vw, 100vw', className: '-mx-[var(--spacing-gutter)] sm:mx-0 lg:col-span-8' },
  { ratio: 'aspect-4/5', sizes: '(min-width: 64rem) 32vw, 75vw', className: 'ml-[22%] sm:ml-[40%] lg:col-span-4 lg:ml-0 lg:mt-56' },
  { ratio: 'aspect-4/5', sizes: '(min-width: 64rem) 32vw, 85vw', className: 'mr-[12%] sm:mr-[35%] lg:col-span-4 lg:col-start-1 lg:mr-0' },
  { ratio: 'aspect-4/3', sizes: '(min-width: 64rem) 58vw, 100vw', className: 'lg:col-span-7 lg:col-start-6 lg:mt-40' },
  { ratio: 'aspect-4/5 sm:aspect-16/10', sizes: '(min-width: 64rem) 58vw, 100vw', className: 'lg:col-span-7 lg:col-start-2' },
]

export default function FeaturedProjects() {
  const featured = featuredSlugs.map(findProject).filter(Boolean)

  return (
    <section className="py-section">
      <div className="shell">
        <h2 className="text-title lg:ml-[33.3%]">Rooms with a point of view</h2>
        <div className="mt-14 grid gap-y-16 lg:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24">
          {featured.map((project, index) => {
            const { ratio, sizes, className } = placements[index % placements.length]
            return (
              <Unveil key={project.slug} className={className}>
                <ProjectTile
                  project={project}
                  ratio={ratio}
                  sizes={sizes}
                  className={index % placements.length === 0 ? '*:last:mx-[var(--spacing-gutter)] sm:*:last:mx-0' : ''}
                />
              </Unveil>
            )
          })}
          <div className="self-end lg:col-span-3 lg:col-start-10 lg:pb-14">
            <p className="max-w-[30ch] text-obsidian/80">Tables, ceremonies, stages and small gatherings, all in one place.</p>
            <Button to="/portfolio" className="mt-6">View the portfolio</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
