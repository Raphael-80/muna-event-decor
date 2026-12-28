export default function Wordmark({ full = false, className = '' }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.35em] font-serif leading-none ${className}`}>
      <span className="text-[1.85em] font-medium tracking-[-0.03em]">Muna</span>
      <span className={`text-[1.02em] italic ${full ? '' : 'sr-only'}`}>Events &amp; Design</span>
    </span>
  )
}
