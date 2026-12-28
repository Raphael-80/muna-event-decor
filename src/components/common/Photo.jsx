import { images } from '../../data/images'

const source = (name, width) => `/images/${name}-${width}.webp`

/**
 * A responsive photograph from data/images.js. The wrapper sets the shape, so
 * pass an aspect ratio or height through className. Use `natural` to keep the
 * photograph's own proportions.
 */
export default function Photo({
  image,
  sizes = '100vw',
  priority = false,
  natural = false,
  showLabel = false,
  labelClassName = 'right-3 bottom-3',
  className = '',
  imageClassName = '',
}) {
  const { name, alt, width, height, widths, position = '50% 50%', concept } = images[image]
  const fallbackWidth = widths.findLast((option) => option <= 1200) ?? widths[0]

  return (
    <div
      className={`relative overflow-hidden bg-taupe/35 ${className}`}
      style={natural ? { aspectRatio: `${width} / ${height}` } : undefined}
    >
      <img
        src={source(name, fallbackWidth)}
        srcSet={widths.map((option) => `${source(name, option)} ${option}w`).join(', ')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={`absolute inset-0 size-full object-cover ${imageClassName}`}
        style={{ objectPosition: position }}
      />
      {showLabel && concept && <ConceptLabel className={`absolute ${labelClassName}`} />}
    </div>
  )
}

export function ConceptLabel({ className = '' }) {
  return (
    <span className={`bg-obsidian/75 px-2.5 py-1 text-[0.7rem] font-semibold text-soft ${className}`}>
      Concept image
    </span>
  )
}
