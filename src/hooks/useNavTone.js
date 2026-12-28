import { useEffect, useState } from 'react'

const NAV_CENTRE = 48

/**
 * Reports whether the navbar is over a dark section, so it can switch colours.
 * Dark sections are marked with data-tone="dark".
 */
export function useNavTone(pathname) {
  const [tone, setTone] = useState('light')

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const overDark = [...document.querySelectorAll('[data-tone="dark"]')].some((section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= NAV_CENTRE && bottom > NAV_CENTRE
      })
      setTone(overDark ? 'dark' : 'light')
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(measure)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  return tone
}
