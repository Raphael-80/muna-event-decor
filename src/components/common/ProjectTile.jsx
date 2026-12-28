import { Link } from 'react-router-dom'
import Photo from './Photo'

export default function ProjectTile({ project, ratio = 'aspect-4/5', sizes, className = '' }) {
  return (
    <Link to={`/portfolio/${project.slug}`} className={`group block ${className}`}>
      <Photo
        image={project.image}
        sizes={sizes}
        showLabel={project.concept}
        className={ratio}
        imageClassName="transition-transform duration-[1400ms] ease-drape group-hover:scale-[1.045]"
      />
      <div className="mt-4 flex items-baseline justify-between gap-6 border-t border-obsidian/20 pt-3 transition-colors duration-500 group-hover:border-obsidian">
        <h3 className="text-subheading">{project.title}</h3>
        <p className="shrink-0 text-sm text-obsidian/75">{project.category}</p>
      </div>
    </Link>
  )
}
