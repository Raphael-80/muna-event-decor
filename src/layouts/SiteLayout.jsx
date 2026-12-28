import { useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router-dom'
import Footer from '../components/common/Footer'
import Navbar from '../components/common/Navbar'

export default function SiteLayout() {
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const mainRef = useRef(null)
  const previousPath = useRef(pathname)
  const [menuOpen, setMenuOpen] = useState(false)

  // Move focus to the new page so keyboard and screen reader users start there.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[70] -translate-y-24 bg-obsidian px-5 py-3 text-soft focus:translate-y-0"
      >
        Skip to content
      </a>
      <div
        aria-hidden="true"
        className={`fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-bronze transition-transform duration-700 ${
          navigation.state === 'loading' ? 'scale-x-75' : 'scale-x-0'
        }`}
      />
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main" ref={mainRef} tabIndex={-1} inert={menuOpen}>
        <Outlet />
      </main>
      <Footer inert={menuOpen} />
      <ScrollRestoration />
    </>
  )
}
