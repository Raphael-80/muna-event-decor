import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Link } from 'react-router-dom'
import { site } from '../../config/site'
import Button from '../common/Button'
import Photo from '../common/Photo'

const ease = [0.22, 0.8, 0.2, 1]

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const open = (from, delay = 0) =>
    reduceMotion
      ? {}
      : { initial: { clipPath: from }, animate: { clipPath: 'inset(0% 0% 0% 0%)' }, transition: { duration: 1.3, delay, ease } }

  return (
    <section className="relative lg:grid lg:min-h-svh lg:grid-cols-12">
      <div className="relative h-[47svh] min-h-[20rem] lg:order-2 lg:col-span-6 lg:col-start-7 lg:h-auto">
        <m.div className="absolute inset-0" {...open('inset(0% 0% 100% 0%)')}>
          <Photo image="longTable" priority sizes="(min-width: 64rem) 50vw, 100vw" className="size-full" />
        </m.div>
        <p className="absolute right-0 bottom-0 bg-parchment py-2 pr-[var(--spacing-gutter)] pl-4 text-sm lg:pr-6">
          <span className="font-serif text-lg italic">The long table</span>
          <span className="ml-3 text-obsidian/75">Concept image</span>
        </p>
      </div>

      <div className="shell relative z-10 flex flex-col justify-end pt-8 pb-16 lg:order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:max-w-none lg:pt-36 lg:pr-10 lg:pb-14 2xl:pl-[max(var(--spacing-gutter),calc(50vw-47.5rem))]">
        <p className="label text-obsidian/75 lg:mb-auto">{site.descriptor}</p>

        <h1 className="mt-5 max-w-[10ch] text-hero lg:mt-16">We create spaces that become memories.</h1>

        <div className="mt-8 lg:mt-10 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8">
          <div>
            <p className="max-w-[40ch] text-[1.05rem] text-obsidian/80">
              Thoughtfully curated event experiences, where creative vision meets exceptional attention to detail.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Button to="/portfolio">View the portfolio</Button>
              <Link to="/book" className="line-link">Book an event</Link>
            </div>
          </div>
        </div>

        {/* A second, smaller picture bridges the text and the main photograph. */}
        <m.div
          className="absolute top-32 right-0 hidden w-[24%] translate-x-1/2 border-8 border-parchment xl:block"
          {...open('inset(100% 0% 0% 0%)', 0.5)}
        >
          <Photo image="tableSetting" priority sizes="13vw" className="aspect-4/5" />
        </m.div>
      </div>
    </section>
  )
}
