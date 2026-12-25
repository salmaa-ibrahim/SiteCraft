import { useEffect } from 'react'
import { useSiteData } from '../../context/SiteDataContext.jsx'

export default function Seo({ title, description, noindex = false }) {
  const { settings } = useSiteData()
  const general = settings.general || {}
  const seo = settings.seo || {}
  useEffect(() => {
    const siteName = general.siteName || 'SiteCraft'
    const pageTitle = title ? `${title} | ${siteName}` : (seo.metaTitle || `${siteName} | Web Design & Development Studio`)
    const pageDescription = description || seo.metaDescription || general.description || ''
    document.title = pageTitle
    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector)
      if (el && value) el.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', 'content', pageDescription)
    setMeta('meta[property="og:title"]', 'content', pageTitle)
    setMeta('meta[property="og:description"]', 'content', pageDescription)
    setMeta('meta[property="og:image"]', 'content', seo.shareImage || '')
    let robots = document.querySelector('meta[name="robots"]')
    if (noindex) {
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots) }
      robots.content = 'noindex'
    } else if (robots) robots.remove()
    const icon = general.favicon
    if (icon) {
      let link = document.querySelector('link[rel="icon"]')
      if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link) }
      link.href = icon
    }
  }, [title, description, noindex, general.siteName, general.description, general.favicon, seo.metaTitle, seo.metaDescription, seo.shareImage])
  return null
}
