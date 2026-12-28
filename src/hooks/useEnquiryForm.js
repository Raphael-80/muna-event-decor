import { useState } from 'react'
import { emptyEnquiry, validateEnquiry, validateField } from '../utils/enquiryValidation'

export function useEnquiryForm(initialValues) {
  const [values, setValues] = useState({ ...emptyEnquiry, ...initialValues })
  const [errors, setErrors] = useState({})

  const setError = (field, message) =>
    setErrors((current) => {
      const next = { ...current }
      if (message) next[field] = message
      else delete next[field]
      return next
    })

  return {
    values,
    errors,
    /** Changes a value. Once a field shows an error, it is rechecked as you type. */
    update(field, value) {
      setValues((current) => ({ ...current, [field]: value }))
      if (errors[field]) setError(field, validateField(field, value))
    },
    /** Checks a field on leaving it, but does not complain about untouched ones. */
    check(field) {
      if (values[field]) setError(field, validateField(field, values[field]))
    },
    /** Checks everything and returns the errors by field. */
    validate() {
      const found = validateEnquiry(values)
      setErrors(found)
      return found
    },
  }
}
