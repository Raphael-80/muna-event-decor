import { site } from '../config/site'

/**
 * Builds a WhatsApp link. Without a configured number, WhatsApp opens with the
 * message ready and asks the visitor to choose a contact.
 */
export function whatsappLink(message = '') {
  const number = site.contact.whatsapp?.replace(/\D/g, '') ?? ''
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${text}`
}

export const generalMessage = `Hello ${site.name}, I would like to ask about styling an event.`

export function formatEnquiry(values) {
  const lines = [
    ['Name', values.name],
    ['Phone', values.phone],
    ['Email', values.email],
    ['Event type', values.eventType],
    ['Date', formatDate(values.date)],
    ['Location', values.location],
    ['Guests', values.guests],
    ['Budget', values.budget],
  ]
    .map(([label, value]) => [label, value.trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `*${label}:* ${value}`)

  const notes = values.notes.trim() ? `\n\n*More about the event:*\n${values.notes.trim()}` : ''

  return `Hello ${site.name}, I would like to enquire about an event.\n\n${lines.join('\n')}${notes}`
}

function formatDate(value) {
  if (!value) return ''
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
