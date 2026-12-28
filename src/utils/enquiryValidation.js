export const emptyEnquiry = {
  name: '',
  phone: '',
  email: '',
  eventType: '',
  date: '',
  location: '',
  guests: '',
  budget: '',
  notes: '',
}

/** Today in the visitor's own time zone, as YYYY-MM-DD. */
export function todayISO() {
  const now = new Date()
  const pad = (number) => String(number).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

const rules = {
  name: (value) => (value.trim().length < 2 ? 'Enter your full name.' : ''),
  phone: (value) => {
    const digits = value.replace(/\D/g, '')
    if (!digits) return 'Enter a phone number we can reach you on.'
    if (/[^\d\s()+.-]/.test(value) || digits.length < 7 || digits.length > 15)
      return 'Check the phone number. It should have 7 to 15 digits.'
    return ''
  },
  email: (value) =>
    value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
      ? 'Check the email address, or leave it blank.'
      : '',
  eventType: (value) => (value ? '' : 'Choose the type of event.'),
  date: (value) => {
    if (!value) return 'Choose the event date. An estimate is fine.'
    return value < todayISO() ? 'Choose a date that has not passed.' : ''
  },
  location: (value) => (value.trim() ? '' : 'Enter the venue, area or city.'),
  guests: (value) =>
    /^\d{1,6}$/.test(value.trim()) && Number(value) > 0 ? '' : 'Enter the number of guests, such as 80.',
  budget: (value) => (value.trim() ? '' : 'Enter an estimate, or write “Not sure yet”.'),
}

export const validateField = (field, value) => rules[field]?.(value) ?? ''

export function validateEnquiry(values) {
  return Object.fromEntries(
    Object.keys(rules)
      .map((field) => [field, validateField(field, values[field])])
      .filter(([, message]) => message),
  )
}
