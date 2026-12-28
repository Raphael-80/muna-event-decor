import Button from './Button'
import { images } from '../../data/images'
import Photo, { ConceptLabel } from './Photo'

/** The closing call to action. Text sits in the dark, the photograph fades out of it. */
export default function EnquiryBanner({
  heading = 'Your next celebration deserves a thoughtful design.',
  text = 'Tell us what you are planning. We will reply on WhatsApp to talk it through.',
  image = 'candlelitArch',
  to = '/book',
  action = 'Book an event',
}) {
  return (
    <section data-tone="dark" className="relative isolate overflow-hidden bg-obsidian text-soft">
      <div className="relative -z-10 h-[62svh] mask-b-from-55% lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%] lg:mask-b-from-100% lg:mask-l-from-45%">
        <Photo image={image} sizes="(min-width: 64rem) 58vw, 100vw" className="size-full bg-transparent" />
      </div>
      {images[image].concept && (
        <ConceptLabel className="absolute top-3 right-3 lg:top-auto lg:bottom-3" />
      )}
      <div className="shell -mt-16 pb-20 lg:mt-0 lg:flex lg:min-h-[92svh] lg:flex-col lg:justify-end lg:pt-40 lg:pb-24">
        <h2 className="max-w-[13ch] text-title lg:text-[clamp(3.5rem,5.4vw,6rem)] lg:leading-[0.97]">{heading}</h2>
        <p className="mt-6 max-w-[38ch] text-soft/80">{text}</p>
        <div className="mt-9">
          <Button to={to} variant="light">
            {action}
          </Button>
        </div>
      </div>
    </section>
  )
}
