import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { images } from '../../data/images'
import Photo from '../common/Photo'

const SWIPE_DISTANCE = 50
const controlClass = 'grid size-12 place-items-center rounded-full border border-soft/30 transition-colors hover:bg-soft hover:text-obsidian'

/**
 * Full-screen viewer. `items` is a list of { image, project } and `index` is the
 * open item. A native dialog provides the focus trap and Escape to close.
 */
export default function Lightbox({ items, index, onChange, onClose, linkToProject = true }) {
  const dialogRef = useRef(null)
  const touchStart = useRef(null)
  const { image, project } = items[index]
  const { width, height } = images[image]
  const move = (step) => onChange((index + step + items.length) % items.length)

  // A layout effect, so the dialog closes before it is removed and focus returns to the photo.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      dialog.close()
    }
  }, [])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  const handleTouchEnd = (event) => {
    const distance = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(distance) > SWIPE_DISTANCE) move(distance < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Photo viewer: ${project.title}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={handleKeyDown}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-obsidian text-soft backdrop:bg-obsidian"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-4 sm:px-8">
          <p aria-live="polite" className="text-sm tabular-nums">
            {index + 1} of {items.length}
          </p>
          <button type="button" autoFocus onClick={onClose} aria-label="Close viewer" className={controlClass}>
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div
          className="relative min-h-0 flex-1"
          onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence initial={false}>
            <m.div
              key={`${project.slug}-${image}`}
              className="absolute inset-0 grid place-items-center px-5 sm:px-8 [container-type:size]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div style={{ width: `min(100cqw, ${(width / height) * 100}cqh)` }}>
                <Photo image={image} natural sizes="100vw" priority showLabel />
              </div>
            </m.div>
          </AnimatePresence>
        </div>

        <div className="flex items-end justify-between gap-6 px-5 py-5 sm:px-8">
          <div>
            <p className="font-serif text-2xl leading-tight">{project.title}</p>
            <p className="mt-1 text-sm text-soft/80">{project.description}</p>
            {linkToProject && (
              <Link to={`/portfolio/${project.slug}`} className="line-link text-sm">View project</Link>
            )}
          </div>
          {items.length > 1 && (
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={controlClass}>
                <ArrowLeft size={20} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next photo" className={controlClass}>
                <ArrowRight size={20} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
