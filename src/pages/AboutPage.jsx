import { Link } from 'react-router-dom'
import RoomComparison from '../components/about/RoomComparison'
import Appear from '../components/common/Appear'
import EnquiryBanner from '../components/common/EnquiryBanner'
import ParallaxPhoto from '../components/common/ParallaxPhoto'
import Photo from '../components/common/Photo'
import Placeholder from '../components/common/Placeholder'
import { seo } from '../config/seo'
import { site } from '../config/site'
import { about } from '../data/about'
import { usePageMeta } from '../hooks/usePageMeta'

export default function AboutPage() {
  usePageMeta(seo['/about'])
  const showStory = about.story.length > 0 || site.showPlaceholders

  return (
    <>
      <section className="relative">
        <Photo image="drapery" priority sizes="100vw" className="h-[56svh] min-h-[22rem]" showLabel />
        <div className="shell">
          <h1 className="max-w-[17ch] pt-10 lg:pt-14 text-hero">We begin with how a room should feel.</h1>
        </div>
      </section>

      <section className="shell grid gap-12 pt-16 pb-section lg:grid-cols-12 lg:gap-8 lg:pt-24">
        <ParallaxPhoto
          image="hangingFlorals"
          showLabel
          sizes="(min-width: 64rem) 33vw, 70vw"
          className="ml-[30%] aspect-square lg:col-span-4 lg:ml-0"
        />
        <Appear className="space-y-6 text-[1.1rem] text-obsidian/85 lg:col-span-5 lg:col-start-7 lg:self-end">
          {about.approach.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Appear>
      </section>

      <section className="bg-soft pt-section pb-12">
        <blockquote className="shell">
          <p className="max-w-[24ch] font-serif text-title italic lg:ml-auto">{site.philosophy}</p>
        </blockquote>
        <div className="mt-16 lg:mt-24">
          <RoomComparison />
        </div>
      </section>

      <section className="shell grid gap-12 py-section lg:grid-cols-12 lg:gap-8">
        <h2 className="text-heading lg:col-span-4">What guides the work</h2>
        <dl className="lg:col-span-8">
          {about.values.map(({ title, text }) => (
            <div key={title} className="grid gap-2 border-t border-obsidian/25 py-7 sm:grid-cols-2 sm:gap-8">
              <dt className="font-serif text-subheading font-medium">{title}</dt>
              <dd className="max-w-[42ch] text-obsidian/80">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {showStory && (
        <section className="shell pb-section">
          <div className="max-w-[62ch] lg:ml-[33.3%]">
            <h2 className="text-heading">Our story</h2>
            <div className="mt-6 space-y-5 text-obsidian/85">
              {about.story.length > 0 ? (
                about.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
              ) : (
                <p>
                  <Placeholder>The official Muna story, supplied by the business owner</Placeholder>
                </p>
              )}
            </div>
            <Link to="/services" className="line-link mt-6">Explore our services</Link>
          </div>
        </section>
      )}

      <EnquiryBanner
        image="lanternSupper"
        heading="Tell us about the occasion."
        text="A date, a place and a rough idea are enough to begin."
      />
    </>
  )
}
