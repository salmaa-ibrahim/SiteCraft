import { useEffect } from 'react'

// Lightweight SEO: sets the page title and meta description per page.
// For richer SEO later, consider react-helmet-async or pre-rendering.
export default function Seo({ title, description, noindex = false }) {
  useEffect(() => {
    document.title = title ? `${title} | SiteCraft` : 'SiteCraft | Web Design & Development Studio'
    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector)
      if (el && value) el.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', document.title)
    setMeta('meta[property="og:description"]', 'content', description)
    let robots = document.querySelector('meta[name="robots"]')
    if (noindex) {
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots) }
      robots.content = 'noindex'
    } else if (robots) robots.remove()
  }, [title, description, noindex])
  return null
}
