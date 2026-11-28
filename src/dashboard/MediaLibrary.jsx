import { useRef } from 'react'
import Button from '../components/Button/Button.jsx'
import { useDashboard } from './DashboardContext.jsx'
import './Dashboard.css'

// Frontend-only: files are previewed in the browser and lost on refresh.
// To use cloud storage later, upload in addFiles() and store the returned URL instead.
export default function MediaLibrary() {
  const { media, setMedia } = useDashboard()
  const input = useRef(null)

  const addFiles = (e) => {
    const files = Array.from(e.target.files).filter((f) => f.type.startsWith('image/'))
    setMedia((m) => [...m, ...files.map((f, i) => ({ id: `${Date.now()}-${i}`, name: f.name, url: URL.createObjectURL(f) }))])
    e.target.value = ''
  }
  const remove = (item) => { URL.revokeObjectURL(item.url); setMedia((m) => m.filter((x) => x.id !== item.id)) }

  return (
    <>
      <div className="dash-head">
        <h1>Media Library</h1>
        <Button onClick={() => input.current.click()}>Upload images</Button>
        <input ref={input} type="file" accept="image/*" multiple hidden onChange={addFiles} />
      </div>
      {media.length === 0 ? <p className="empty">No images uploaded yet.</p> : (
        <div className="media-grid">
          {media.map((m) => (
            <figure key={m.id} className="media-item surface" style={{ margin: 0 }}>
              <img src={m.url} alt={m.name} />
              <span>{m.name}</span>
              <button className="small-btn danger" onClick={() => remove(m)}>Delete</button>
            </figure>
          ))}
        </div>
      )}
    </>
  )
}
