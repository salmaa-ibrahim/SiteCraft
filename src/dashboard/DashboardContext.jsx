import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../services/api.js'

const DashboardContext = createContext(null)

function useCollection(resource) {
  const [items,setItems]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  async function reload() {
    setLoading(true); setError('')
    try { const result=await api.get(`admin/${resource}`); setItems(result.items||[]) }
    catch(e) { setError(e.message); throw e }
    finally { setLoading(false) }
  }
  useEffect(()=>{ reload().catch(()=>{}) },[resource])
  async function save(item) {
    const result=item.id
      ? await api.patch(`admin/${resource}/${item.id}`,item)
      : await api.post(`admin/${resource}`,item)
    const saved=result.item
    setItems(list=>item.id?list.map(x=>String(x.id)===String(saved.id)?saved:x):[saved,...list])
    window.dispatchEvent(new Event('sitecraft:content-updated'))
    return saved
  }
  async function remove(id) {
    await api.delete(`admin/${resource}/${id}`)
    setItems(list=>list.filter(x=>String(x.id)!==String(id)))
    window.dispatchEvent(new Event('sitecraft:content-updated'))
  }
  return {items,loading,error,reload,save,remove}
}

export function DashboardProvider({children}) {
  const projects=useCollection('projects')
  const services=useCollection('services')
  const leads=useCollection('leads')
  const clients=useCollection('clients')
  const testimonials=useCollection('testimonials')
  const features=useCollection('features')
  const [media,setMedia]=useState([])
  const [mediaLoading,setMediaLoading]=useState(true)
  const [content,setContent]=useState({hero:{},about:{},services:{},cta:{},footer:{}})
  const [settings,setSettings]=useState({general:{},social:{},contact:{},seo:{}})
  const [saving,setSaving]=useState(false)
  const [contentError,setContentError]=useState('')

  async function reloadMedia() {
    setMediaLoading(true)
    try { const r=await api.get('admin/media'); setMedia(r.items||[]) }
    finally { setMediaLoading(false) }
  }
  async function reloadSettings() {
    const r=await api.get('settings')
    const all=r.settings||{}
    setContent({hero:all.hero||{},about:all.about||{},services:all.services||{},cta:all.cta||{},footer:all.footer||{}})
    setSettings({general:all.general||{},social:all.social||{},contact:all.contact||{},seo:all.seo||{}})
  }
  useEffect(()=>{reloadMedia().catch(()=>{});reloadSettings().catch(e=>setContentError(e.message))},[])
  async function saveContent(next) {
    setSaving(true);setContentError('')
    try { await api.put('settings',next); setContent(next); window.dispatchEvent(new Event('sitecraft:content-updated')) }
    catch(e) { setContentError(e.message); throw e }
    finally { setSaving(false) }
  }
  async function saveSettings(next) {
    setSaving(true);setContentError('')
    try { await api.put('settings',next); setSettings(next); window.dispatchEvent(new Event('sitecraft:content-updated')) }
    catch(e) { setContentError(e.message); throw e }
    finally { setSaving(false) }
  }
  const mediaCollection={
    items:media,loading:mediaLoading,
    async save(item){const r=await api.post('admin/media',item);setMedia(x=>[r.item,...x]);window.dispatchEvent(new Event('sitecraft:content-updated'));return r.item},
    async remove(id){await api.delete(`admin/media/${id}`);setMedia(x=>x.filter(m=>String(m.id)!==String(id)));window.dispatchEvent(new Event('sitecraft:content-updated'))},
    async reload(){await reloadMedia()}
  }
  return <DashboardContext.Provider value={{projects,services,leads,clients,testimonials,features,media,mediaCollection,mediaLoading,reloadMedia,content,setContent:saveContent,settings,setSettings:saveSettings,saving,contentError}}>
    {children}
  </DashboardContext.Provider>
}
export const useDashboard=()=>useContext(DashboardContext)
