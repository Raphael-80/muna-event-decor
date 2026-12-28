import { Link } from 'react-router-dom'
import { bookingLink, navigation } from '../../config/navigation'
import { site } from '../../config/site'
import { services } from '../../data/services'
import { generalMessage, whatsappLink } from '../../utils/whatsapp'
import Placeholder from './Placeholder'
import Wordmark from './Wordmark'

const currentYear = new Date().getFullYear()
const linkClass = 'inline-block py-1.5 text-soft/80 transition-colors hover:text-soft'

export default function Footer({ inert }) {
  const { contact, social, description, name, showPlaceholders } = site
  const visibleSocial = social.filter(({ url }) => url || showPlaceholders)

  return (
    <footer data-tone="dark" inert={inert} className="border-t border-soft/12 bg-obsidian text-soft">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-14 pt-20 pb-10 lg:grid-cols-12 lg:pt-28">
        <div className="col-span-2 lg:col-span-5">
          <Link to="/" className="inline-block text-[1.5rem] sm:text-[2rem]">
            <Wordmark full />
          </Link>
          <p className="mt-6 max-w-[34ch] text-soft/80">{description}</p>
          <a href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer" className="line-link mt-6">
            Message us on WhatsApp
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="font-sans text-sm font-semibold text-taupe">Explore</h2>
          <ul className="mt-3">
            {[{ label: 'Home', to: '/' }, ...navigation, bookingLink].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className={linkClass}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-2">
          <h2 className="font-sans text-sm font-semibold text-taupe">Services</h2>
          <ul className="mt-3">
            {services.map(({ slug, name: service }) => (
              <li key={slug}>
                <Link to={`/services#${slug}`} className={linkClass}>{service}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-3">
          <h2 className="font-sans text-sm font-semibold text-taupe">Contact</h2>
          <ul className="mt-3 text-soft/80">
            <li className="py-1.5">
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="hover:text-soft">{contact.email}</a>
              ) : (
                <Placeholder>Email address</Placeholder>
              )}
            </li>
            <li className="py-1.5">{contact.location ?? <Placeholder>Business location</Placeholder>}</li>
            {visibleSocial.map(({ label, url }) => (
              <li key={label} className="py-1.5">
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer" className="hover:text-soft">{label}</a>
                ) : (
                  <Placeholder>{label} link</Placeholder>
                )}
              </li>
            ))}
          </ul>
        </div>

        <p className="col-span-2 border-t border-soft/12 pt-6 text-sm text-soft/70 lg:col-span-12">
          © {currentYear} {name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
