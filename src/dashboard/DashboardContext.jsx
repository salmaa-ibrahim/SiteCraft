import { createContext, useContext, useState } from 'react'
import { projects as seedProjects } from '../data/projects.js'
import { testimonials as seedTestimonials } from '../data/testimonials.js'
import { siteContent } from '../data/siteContent.js'
import { services } from '../data/services.js'

// All dashboard data lives here as local mock state (resets on refresh).
// To go live, replace the useState seeds with API calls (see services/api.js).
const DashboardContext = createContext(null)

function useCollection(initial) {
  const [items, setItems] = useState(initial)
  const save = (item) => setItems((list) => item.id
    ? list.map((i) => (i.id === item.id ? item : i))
    : [...list, { ...item, id: Date.now() }])
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id))
  return { items, save, remove }
}

const sampleLeads = [
  { id: 1, name: 'Ahmed Mohamed', business: 'Coffee Shop', email: '', whatsapp: '', interest: 'Business Website', message: 'Sample lead. Real submissions will appear here.', status: 'New' },
]

export function DashboardProvider({ children }) {
  const projects = useCollection(seedProjects.map((p) => ({ ...p, client: '', status: 'Live', order: p.id, githubUrl: '' })))
  const leads = useCollection(sampleLeads)
  const clients = useCollection([])
  const testimonials = useCollection(seedTestimonials)
  const [media, setMedia] = useState([])
  const [content, setContent] = useState({
    hero: siteContent.hero, about: siteContent.about, cta: siteContent.cta, footer: siteContent.footer,
    services: Object.fromEntries(services.flatMap((s, i) => [[`title${i}`, s.title], [`desc${i}`, s.description]])),
  })
  const [settings, setSettings] = useState({
    general: { siteName: 'SiteCraft', logo: '', favicon: '', description: '' },
    social: { instagram: siteContent.footer.instagram, whatsapp: '', linkedin: '' },
    contact: { email: '', phone: '', hours: '' },
    seo: { metaTitle: '', metaDescription: '', shareImage: '' },
  })

  return (
    <DashboardContext.Provider value={{ projects, leads, clients, testimonials, media, setMedia, content, setContent, settings, setSettings }}>
      {children}
    </DashboardContext.Provider>
  )
}

export const useDashboard = () => useContext(DashboardContext)
