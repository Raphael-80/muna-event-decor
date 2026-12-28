import { useMotionValueEvent, useScroll } from 'motion/react'
import { useRef, useState } from 'react'
import { processSteps } from '../../data/process'
import Photo from '../common/Photo'

/**
 * One room, four stages. The photograph stays in place and changes as each step
 * reaches the middle of the screen, so the visitor watches the room transform.
 */
export default function CreativeProcess() {
  const [active, setActive] = useState(0)
  const stepsRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 60%', 'end 60%'] })

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const step = Math.floor(progress * processSteps.length)
    setActive(Math.min(Math.max(step, 0), processSteps.length - 1))
  })

  return (
    <section className="bg-soft pt-section">
      <div className="shell">
        <h2 className="max-w-[14ch] text-title">Watch one room become an occasion</h2>
      </div>

      <div className="mt-12 lg:mt-20 lg:grid lg:grid-cols-12">
        <div className="sticky top-0 z-10 h-[50svh] lg:col-span-8 lg:h-svh">
          {processSteps.map(({ image, title }, index) => (
            <div
              key={title}
              aria-hidden={index !== active}
              className={`absolute inset-0 transition-opacity duration-1000 ${index <= active ? 'opacity-100' : 'opacity-0'}`}
            >
              <Photo image={image} sizes="(min-width: 64rem) 67vw, 100vw" showLabel className="size-full" />
            </div>
          ))}
          <p className="absolute bottom-0 left-0 bg-soft py-2 pr-5 pl-[var(--spacing-gutter)] font-serif text-lg italic">
            {processSteps[active].caption}
          </p>
        </div>

        <ol ref={stepsRef} className="lg:col-span-4 lg:my-[18svh]">
          {processSteps.map(({ title, text }, index) => (
            <li
              key={title}
              className="flex min-h-[48svh] flex-col justify-center px-[var(--spacing-gutter)] lg:min-h-[64svh] lg:pl-[12%]"
            >
              <div>
                <p aria-hidden="true" className="font-serif text-[3.5rem] leading-none text-bronze">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className={`mt-4 text-subheading ${index === active ? 'italic' : ''}`}>{title}</h3>
                <p className="mt-3 max-w-[38ch] text-obsidian/85">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
