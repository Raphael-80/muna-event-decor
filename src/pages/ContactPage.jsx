import Button from '../components/common/Button'
import Photo from '../components/common/Photo'
import Placeholder from '../components/common/Placeholder'
import { seo } from '../config/seo'
import { site } from '../config/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { generalMessage, whatsappLink } from '../utils/whatsapp'

export default function ContactPage() {
  usePageMeta(seo['/contact'])
  const { contact, social, showPlaceholders } = site
  const linkClass = 'underline decoration-1 underline-offset-[0.2em] hover:decoration-bronze'

  const rows = [
    {
      label: 'WhatsApp',
      known: true,
      content: (
        <>
          <a href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer" className={linkClass}>
            {contact.whatsapp ? `+${contact.whatsapp.replace(/\D/g, '')}` : 'Start a chat'}
          </a>
          {!contact.whatsapp && showPlaceholders && (
            <span className="mt-1 block font-sans text-sm"><Placeholder>WhatsApp number to be added</Placeholder></span>
          )}
        </>
      ),
    },
    {
      label: 'Email',
      known: contact.email,
      content: contact.email ? (
        <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>{contact.email}</a>
      ) : (
        <Placeholder>Email address</Placeholder>
      ),
    },
    {
      label: 'Location',
      known: contact.location,
      content: contact.location ?? <Placeholder>Business location</Placeholder>,
    },
    {
      label: 'Social',
      known: social.some(({ url }) => url),
      content: (
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {social
            .filter(({ url }) => url || showPlaceholders)
            .map(({ label, url }) => (
              <li key={label}>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer" className={linkClass}>{label}</a>
                ) : (
                  <Placeholder>{label}</Placeholder>
                )}
              </li>
            ))}
        </ul>
      ),
    },
  ].filter(({ known }) => known || showPlaceholders)

  return (
    <div className="grid lg:min-h-svh lg:grid-cols-12">
      <div className="shell order-2 pt-14 pb-section lg:order-1 lg:col-span-8 lg:max-w-none lg:pt-52 lg:pr-[8%]">
        <h1 className="max-w-[9ch] text-hero">Let’s talk about your event.</h1>
        <dl className="mt-14 border-t border-obsidian/25 lg:mt-20">
          {rows.map(({ label, content }) => (
            <div key={label} className="grid gap-1 border-b border-obsidian/25 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline">
              <dt className="text-sm font-semibold">{label}</dt>
              <dd className="font-serif text-subheading">{content}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 max-w-[46ch] text-obsidian/80">
          Already have a date in mind? The booking form collects everything we need to give you a useful first reply.
        </p>
        <Button to="/book" className="mt-6">Book an event</Button>
      </div>
      <Photo
        image="ceremonyAisle"
        priority
        showLabel
        sizes="(min-width: 64rem) 34vw, 100vw"
        className="order-1 h-[42svh] lg:order-2 lg:col-span-4 lg:h-auto"
      />
    </div>
  )
}
