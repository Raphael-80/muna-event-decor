import { useEffect } from 'react'

const setMeta = (selector, content) => document.head.querySelector(selector)?.setAttribute('content', content)

/** Keeps the title and share tags in step with the current page. */
export function usePageMeta({ title, description, noindex = false }) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)

    if (!noindex) return
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.append(robots)
    return () => robots.remove()
  }, [title, description, noindex])
}
