import { ChevronDown } from 'lucide-react'

/** A labelled input, select or textarea with its hint and error message. */
export default function Field({ field, form, label, as: Control = 'input', hint, optional = false, className = '', children, ...props }) {
  const error = form.errors[field]
  const describedBy = [hint && `${field}-hint`, error && `${field}-error`].filter(Boolean).join(' ')

  return (
    <div className={className}>
      <label htmlFor={field} className="block text-sm font-semibold">
        {label}
        {optional && <span className="font-normal text-obsidian/75"> (optional)</span>}
      </label>
      <div className="relative">
        <Control
          id={field}
          name={field}
          value={form.values[field]}
          onChange={(event) => form.update(field, event.target.value)}
          onBlur={() => form.check(field)}
          aria-required={!optional}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={`mt-1 block min-h-13 w-full appearance-none rounded-none border-b bg-transparent py-3 text-[1.05rem] outline-none placeholder:text-obsidian/65 focus:border-obsidian focus:shadow-[0_1px_0_0_var(--color-obsidian)] ${
            error ? 'border-obsidian border-dashed' : 'border-obsidian/50'
          }`}
          {...props}
        >
          {children}
        </Control>
        {Control === 'select' && (
          <ChevronDown aria-hidden="true" size={18} strokeWidth={1.5} className="pointer-events-none absolute right-1 bottom-4" />
        )}
      </div>
      {hint && <p id={`${field}-hint`} className="mt-2 text-sm text-obsidian/75">{hint}</p>}
      {error && (
        <p id={`${field}-error`} className="mt-2 bg-obsidian px-3 py-1.5 text-sm font-semibold text-soft">
          {error}
        </p>
      )}
    </div>
  )
}
