import EnquiryForm from '../components/booking/EnquiryForm'
import Photo from '../components/common/Photo'
import { seo } from '../config/seo'
import { usePageMeta } from '../hooks/usePageMeta'

export default function BookingPage() {
  usePageMeta(seo['/book'])

  return (
    <div className="lg:grid lg:grid-cols-12">
      <div className="shell pt-32 pb-12 lg:col-span-5 lg:max-w-none lg:pt-44 lg:pr-0">
        <div className="lg:sticky lg:top-32">
          <h1 className="max-w-[9ch] text-title">Tell us what you’re planning.</h1>
          <p className="mt-6 max-w-[38ch] text-obsidian/80">
            Share what you know so far. If some details are undecided, your best estimate is enough.
          </p>
          <Photo
            image="tableSetting"
            sizes="(min-width: 64rem) 22vw, 1px"
            showLabel
            className="mt-12 hidden aspect-4/5 max-h-[46svh] lg:block"
          />
        </div>
      </div>
      <div className="bg-soft px-[var(--spacing-gutter)] py-16 lg:col-span-6 lg:col-start-7 lg:min-h-svh lg:px-[clamp(3rem,6vw,7rem)] lg:pt-44 lg:pb-32">
        <EnquiryForm />
      </div>
    </div>
  )
}
