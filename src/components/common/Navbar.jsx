import { Menu, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { bookingLink, navigation } from '../../config/navigation'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useNavTone } from '../../hooks/useNavTone'
import MobileMenu from './MobileMenu'
import Wordmark from './Wordmark'

const tones = {
  light: {
    bar: 'border-obsidian/12 bg-soft/72 text-obsidian shadow-[0_10px_40px_-14px_rgb(41_33_31/0.35)]',
    cta: 'bg-obsidian text-soft hover:bg-bronze',
  },
  dark: {
    bar: 'border-soft/18 bg-obsidian/55 text-soft shadow-[0_10px_40px_-14px_rgb(0_0_0/0.6)]',
    cta: 'bg-parchment text-obsidian hover:bg-soft',
  },
}

export default function Navbar({ menuOpen, setMenuOpen }) {
  const { pathname } = useLocation()
  const isDesktop = useMediaQuery('(min-width: 64rem)')
  const tone = tones[useNavTone(pathname)]
  const toggleRef = useRef(null)

  useEffect(() => {
    if (isDesktop) setMenuOpen(false)
  }, [isDesktop, setMenuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen, setMenuOpen])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5">
      <div className="pointer-events-auto relative w-full max-w-[66rem]">
        <nav
          aria-label="Main"
          className={`relative z-10 flex h-16 items-center justify-between rounded-full border pr-2 pl-6 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 sm:pl-8 ${tone.bar}`}
        >
          <Link to="/" onClick={() => setMenuOpen(false)} className="rounded-full py-2">
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-10 lg:flex">
            {navigation.map(({ label, to }) => (
              <li key={to}>
                <NavLink to={to} className="group relative block py-3 text-[0.92rem] font-semibold">
                  {({ isActive }) => (
                    <>
                      {label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-drape group-hover:scale-x-100 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <Link
              to={bookingLink.to}
              onClick={() => setMenuOpen(false)}
              className={`grid h-12 place-items-center rounded-full px-5 text-[0.88rem] font-semibold whitespace-nowrap transition-colors duration-300 sm:px-7 ${tone.cta}`}
            >
              {bookingLink.label}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid size-12 place-items-center rounded-full lg:hidden"
            >
              {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </nav>
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  )
}
