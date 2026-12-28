import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import Photo, { ConceptLabel } from './Photo'
import { images } from '../../data/images'

/** A photograph that drifts slightly inside its frame while scrolling past. */
export default function ParallaxPhoto({ image, sizes, className = '', showLabel = false }) {
  const frame = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-5%', '5%'])

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <m.div className="absolute inset-x-0 -inset-y-[6%]" style={{ y }}>
        <Photo image={image} sizes={sizes} className="size-full" />
      </m.div>
      {showLabel && images[image].concept && <ConceptLabel className="absolute right-3 bottom-3" />}
    </div>
  )
}
