import { categories } from '../../data/projects'

export default function CategoryFilter({ active, onSelect }) {
  return (
    <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-7 gap-y-1">
      {['All', ...categories].map((category) => {
        const isActive = category === active
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
            className={`min-h-11 border-b font-serif text-[1.45rem] leading-none transition-colors duration-300 ${
              isActive ? 'border-obsidian italic' : 'border-transparent text-obsidian/75 hover:text-obsidian'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
