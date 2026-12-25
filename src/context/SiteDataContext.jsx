import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../services/api.js'
import { projects as fallbackProjects } from '../data/projects.js'
import { services as fallbackServices } from '../data/services.js'
import { showcaseServices as fallbackShowcase } from '../data/servicesShowcase.js'
import { testimonials as fallbackTestimonials } from '../data/testimonials.js'
import { siteContent as fallbackContent } from '../data/siteContent.js'

const SiteDataContext=createContext(null)
const initial={
  projects:fallbackProjects,services:fallbackServices,showcaseServices:fallbackShowcase,
  testimonials:fallbackTestimonials,features:[],content:fallbackContent,settings:{}
}
function toService(x,i) {
  return {
    ...x,id:x.id||x.slug||String(i),number:x.number||String(i+1).padStart(2,'0'),
    background:x.background||x.backgroundImage||x.background_image||fallbackShowcase[i]?.background||'',
    card:x.card||x.cardImage||x.card_image||fallbackShowcase[i]?.card||'',
    cardFocus:x.cardFocus||x.card_focus||'50% 50%',
    ctaLabel:x.ctaLabel||x.cta_label||'Explore Service',ctaTo:x.ctaTo||x.cta_to||'/services'
  }
}
export function SiteDataProvider({children}) {
  const [data,setData]=useState(initial)
  const [loaded,setLoaded]=useState(false)
  async function refresh() {
    const [p,s,t,f,c,settings]=await Promise.all([
      api.get('public/projects').catch(()=>({items:[]})),
      api.get('public/services').catch(()=>({items:[]})),
      api.get('public/testimonials').catch(()=>({items:[]})),
      api.get('public/features').catch(()=>({items:[]})),
      api.get('public/content').catch(()=>({content:{}})),
      api.get('public/settings').catch(()=>({settings:{}}))
    ])
    const rawContent={...fallbackContent,...(c.content||{})}
    const content = {
  ...rawContent,
  footer: {
    ...fallbackContent.footer,
    ...(rawContent.footer || {})
  }
}
    const projectRows=(p.items||[]).length?(p.items||[]):fallbackProjects
    const serviceRows=(s.items||[]).length?(s.items||[]):fallbackServices
    const showcaseRows=(s.items||[]).length?(s.items||[]).map(toService):fallbackShowcase
    const serviceText=content.services||{}
    const mergedServices=serviceRows.map((item,i)=>({...item,title:serviceText[`title${i}`]||item.title,description:serviceText[`desc${i}`]||item.description}))
    const mergedShowcase=showcaseRows.map((item,i)=>({...item,title:serviceText[`title${i}`]||item.title,description:serviceText[`desc${i}`]||item.description}))
    setData({
      projects:projectRows.map(p=>({...p,screenshots:p.screenshots||{desktop:p.screenshotDesktop||'',mobile:p.screenshotMobile||''}})),
      services:mergedServices,showcaseServices:mergedShowcase,
      testimonials:(t.items||[]).length?(t.items||[]):fallbackTestimonials,
      features:f.items||[],content,settings:settings.settings||{}
    })
    setLoaded(true)
  }
  useEffect(()=>{
    refresh().catch(()=>setLoaded(true))
    const update=()=>refresh().catch(()=>{})
    window.addEventListener('sitecraft:content-updated',update)
    return ()=>window.removeEventListener('sitecraft:content-updated',update)
  },[])
  return <SiteDataContext.Provider value={{...data,loaded,refresh}}>{children}</SiteDataContext.Provider>
}
export const useSiteData=()=>useContext(SiteDataContext)||initial
