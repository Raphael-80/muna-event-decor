import { site } from '../../config/site'

/** A visible note for details the business has not supplied yet. */
export default function Placeholder({ children }) {
  if (!site.showPlaceholders) return null
  return <span className="border-b border-dashed border-current">[{children}]</span>
}
