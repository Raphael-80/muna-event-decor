import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { NavLink } from 'react-router-dom'
import { navigation } from '../../config/navigation'
import { generalMessage, whatsappLink } from '../../utils/whatsapp'

const links = [{ label: 'Home', to: '/' }, ...navigation]

export default function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <m.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] bg-obsidian px-7 pt-5 pb-7 text-soft"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 28px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0 round 28px)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 28px)' }}
            transition={{ duration: 0.45, ease: [0.22, 0.8, 0.2, 1] }}
          >
            <nav aria-label="Mobile">
              <ul>
                {links.map(({ label, to }) => (
                  <li key={to} className="border-b border-soft/12">
                    <NavLink
                      to={to}
                      end={to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `block py-3 font-serif text-[2.35rem] leading-tight tracking-tight ${isActive ? 'text-taupe italic' : ''}`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <a href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer" className="line-link mt-5">
              Message us on WhatsApp
            </a>
          </m.div>
        </>
      )}
    </AnimatePresence>
  )
}
