
import { createContext, useContext, useEffect, useState } from 'react'
import { projects as seedProjects } from '../data/projects.js'
import { testimonials as seedTestimonials } from '../data/testimonials.js'
import { siteContent } from '../data/siteContent.js'
import { services } from '../data/services.js'
import { createLead, deleteLead, getLeads, updateLead } from '../services/api.js'

// Projects, clients and other dashboard data are still local demo state.
// Leads are connected to the real API/database.
const DashboardContext = createContext(null)

function useCollection(initial) {
  const [items, setItems] = useState(initial)

  const save = (item) => setItems((list) => item.id
    ? list.map((i) => (i.id === item.id ? item : i))
    : [...list, { ...item, id: Date.now() }])

  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id))

  return { items, save, remove }
}

function useLeadsCollection() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getLeads()
      .then((leads) => {
        if (active) setItems(leads)
      })
      .catch((error) => {
        console.error('Could not load leads:', error)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [])

  const save = async (item) => {
    if (item.id) {
      const updated = await updateLead(item)
      setItems((list) => list.map((i) => (i.id === updated.id ? updated : i)))
      return
    }

    const created = await createLead(item)
    setItems((list) => [created, ...list])
  }

  const remove = async (id) => {
    await deleteLead(id)
    setItems((list) => list.filter((i) => i.id !== id))
  }

  return { items, save, remove, loading }
}

export function DashboardProvider({ children }) {
  const projects = useCollection(
    seedProjects.map((p) => ({
      ...p,
      client: '',
      status: 'Live',
      order: p.id,
      githubUrl: '',
    }))
  )

  const leads = useLeadsCollection()
  const clients = useCollection([])
  const testimonials = useCollection(seedTestimonials)
  const [media, setMedia] = useState([])

  const [content, setContent] = useState({
    hero: siteContent.hero,
    about: siteContent.about,
    cta: siteContent.cta,
    footer: siteContent.footer,
    services: Object.fromEntries(
      services.flatMap((s, i) => [
        [`title${i}`, s.title],
        [`desc${i}`, s.description],
      ])
    ),
  })

  const [settings, setSettings] = useState({
    general: {
      siteName: 'SiteCraft',
      logo: '',
      favicon: '',
      description: '',
    },
    social: {
      instagram: siteContent.footer.instagram,
      whatsapp: '',
      linkedin: '',
    },
    contact: {
      email: '',
      phone: '',
      hours: '',
    },
    seo: {
      metaTitle: '',
      metaDescription: '',
      shareImage: '',
    },
  })

  return (
    <DashboardContext.Provider
      value={{
        projects,
        leads,
        clients,
        testimonials,
        media,
        setMedia,
        content,
        setContent,
        settings,
        setSettings,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

export const useDashboard = () => useContext(DashboardContext)
