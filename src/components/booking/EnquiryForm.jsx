import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { site } from '../../config/site'
import { findService, services } from '../../data/services'
import { useEnquiryForm } from '../../hooks/useEnquiryForm'
import { todayISO } from '../../utils/enquiryValidation'
import { formatEnquiry, whatsappLink } from '../../utils/whatsapp'
import Button from '../common/Button'
import EnquiryReady from './EnquiryReady'
import Field from './Field'

export default function EnquiryForm() {
  const [searchParams] = useSearchParams()
  const form = useEnquiryForm({ eventType: findService(searchParams.get('event'))?.name ?? '' })
  const formRef = useRef(null)
  const [message, setMessage] = useState(null)
  const errorCount = Object.keys(form.errors).length

  const handleSubmit = (event) => {
    event.preventDefault()
    const errors = form.validate()

    if (Object.keys(errors).length > 0) {
      const firstInvalid = [...formRef.current.elements].find(({ name }) => errors[name])
      firstInvalid?.focus()
      return
    }

    const enquiry = formatEnquiry(form.values)
    window.open(whatsappLink(enquiry), '_blank', 'noopener')
    setMessage(enquiry)
  }

  if (message) return <EnquiryReady message={message} onEdit={() => setMessage(null)} />

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit}>
      <fieldset>
        <legend className="font-serif text-heading">About you</legend>
        <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <Field field="name" form={form} label="Full name" autoComplete="name" className="sm:col-span-2" />
          <Field field="phone" form={form} label="Phone number" type="tel" autoComplete="tel" />
          <Field field="email" form={form} label="Email address" type="email" autoComplete="email" optional />
        </div>
      </fieldset>

      <fieldset className="mt-16">
        <legend className="font-serif text-heading">About the event</legend>
        <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <Field field="eventType" form={form} label="Event type" as="select">
            <option value="">Choose one</option>
            {services.map(({ slug, name }) => (
              <option key={slug} value={name}>{name}</option>
            ))}
          </Field>
          <Field field="date" form={form} label="Event date" type="date" min={todayISO()} />
          <Field field="location" form={form} label="Event location" placeholder="Venue, area or city" className="sm:col-span-2" />
          <Field field="guests" form={form} label="Estimated guest count" inputMode="numeric" placeholder="80" />
          <Field field="budget" form={form} label="Estimated budget" placeholder="An amount or a range" />
          <Field
            field="notes"
            form={form}
            label="Additional information"
            as="textarea"
            rows={5}
            optional
            hint="Colours, themes, references, or anything you already know you want."
            className="sm:col-span-2"
          />
        </div>
      </fieldset>

      <div className="mt-12">
        <p role="alert" className="font-semibold">
          {errorCount > 0 && `${errorCount} ${errorCount === 1 ? 'answer needs' : 'answers need'} attention before you continue.`}
        </p>
        <Button type="submit" className="mt-4 w-full sm:w-auto">Continue on WhatsApp</Button>
        <p className="mt-5 max-w-[52ch] text-sm text-obsidian/80">
          This opens WhatsApp with your answers written out. Nothing is sent until you press send there. It is an
          enquiry, not a confirmed booking.
        </p>
        {!site.contact.whatsapp && site.showPlaceholders && (
          <p className="mt-3 max-w-[52ch] text-sm text-obsidian/80">
            [Muna’s WhatsApp number has not been added yet, so WhatsApp will ask you to choose a contact.]
          </p>
        )}
      </div>
    </form>
  )
}
