import { Link } from 'react-router-dom'
import { site } from '../../config/site'
import Appear from '../common/Appear'
import ParallaxPhoto from '../common/ParallaxPhoto'

export default function Introduction() {
  return (
    <section className="bg-soft py-section">
      <div className="shell grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <h2 className="text-title lg:col-span-9 lg:col-start-4 lg:row-start-1 lg:max-w-[15ch]">
          More than decoration. It’s an experience.
        </h2>
        <ParallaxPhoto
          image="bloomVessel"
          sizes="(min-width: 64rem) 40vw, 85vw"
          showLabel
          className="mr-[14%] aspect-4/5 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mr-0 lg:-ml-[var(--spacing-gutter)]"
        />
        <Appear className="lg:col-span-5 lg:col-start-7 lg:row-start-2 lg:self-end lg:pb-6">
          <p className="font-serif text-heading italic">{site.philosophy}</p>
          <p className="mt-8 max-w-[52ch] text-obsidian/80">
            People rarely remember a centrepiece. They remember walking in, and how the room made them feel. We design
            for that moment, considering the light, the texture, the flowers and the view from every seat.
          </p>
          <Link to="/about" className="line-link mt-6">Read about our approach</Link>
        </Appear>
      </div>
    </section>
  )
}
