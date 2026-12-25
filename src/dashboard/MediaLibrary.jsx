import { useRef, useState } from 'react'
import Button from '../components/Button/Button.jsx'
import { useDashboard } from './DashboardContext.jsx'
import { uploadMedia } from '../services/api.js'
import './Dashboard.css'

export default function MediaLibrary() {
  const { media, mediaCollection, mediaLoading, reloadMedia } = useDashboard()
  const input=useRef(null)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  async function addFiles(e) {
    const files=Array.from(e.target.files||[]).filter(f=>f.type.startsWith('image/'))
    setBusy(true);setError('')
    try {
      for(const file of files) await uploadMedia(file)
      await reloadMedia()
    } catch(err) { setError(err.message||'Upload failed.') }
    finally { setBusy(false);e.target.value='' }
  }
  async function remove(item) {
    if(!window.confirm('Delete this image?')) return
    try { await mediaCollection.remove(item.id) }
    catch(err) { setError(err.message||'Could not delete image.') }
  }
  return <>
    <div className="dash-head">
      <h1>Media Library</h1>
      <Button onClick={()=>input.current?.click()} disabled={busy}>{busy?'Uploading…':'Upload images'}</Button>
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={addFiles}/>
    </div>
    <p className="empty">Images are stored in Vercel Blob and their URLs are saved in Neon.</p>
    {error&&<p className="login-error" role="alert">{error}</p>}
    {mediaLoading?<p className="empty">Loading images…</p>:media.length===0?<p className="empty">No images uploaded yet.</p>:(
      <div className="media-grid">{media.map(m=><figure key={m.id} className="media-item surface" style={{margin:0}}>
        <img src={m.url} alt={m.alt||m.name||''}/>
        <span>{m.alt||m.name||'Image'}</span>
        <button className="small-btn" onClick={()=>navigator.clipboard?.writeText(m.url)}>Copy URL</button>
        <button className="small-btn danger" onClick={()=>remove(m)}>Delete</button>
      </figure>)}</div>
    )}
  </>
}
