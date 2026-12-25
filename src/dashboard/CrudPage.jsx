import { useState } from 'react'
import Button from '../components/Button/Button.jsx'
import ImageUploadField from './ImageUploadField.jsx'
import './Dashboard.css'

// Generic list + add/edit form used by Projects, Leads, Clients and Testimonials.
// columns: [{ key, label, render? }]   fields: [{ name, label, type, options?, full? }]
function toForm(item, fields) {
  return Object.fromEntries(fields.map((f) => [f.name, f.type === 'list' ? (item[f.name] || []).join(', ') : item[f.name] ?? (f.type === 'checkbox' ? false : '')]))
}
function fromForm(form, fields) {
  const out = {}
  fields.forEach((f) => {
    const v = form[f.name]
    out[f.name] = f.type === 'list' ? v.split(',').map((s) => s.trim()).filter(Boolean) : f.type === 'number' ? Number(v) || 0 : v
  })
  return out
}

export default function CrudPage({ title, singular, collection, columns, fields, defaults = {}, sortBy }) {
  const [editing, setEditing] = useState(null) // null | 'new' | item
  const [form, setForm] = useState({})

  const open = (item) => { setEditing(item); setForm(toForm(item === 'new' ? defaults : item, fields)) }
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const base = editing === 'new' ? {} : editing
    setBusy(true)
    setError('')
    try { await collection.save({ ...base, ...fromForm(form, fields) }); setEditing(null) }
    catch (err) { setError(err.message || 'Could not save this item.') }
    finally { setBusy(false) }
  }
  const set = (name, value) => setForm({ ...form, [name]: value })

  if (editing) {
    return (
      <>
        <div className="dash-head"><h1>{editing === 'new' ? `Add New ${singular}` : `Edit ${singular}`}</h1></div>
        <form className="surface form-grid" onSubmit={submit}>
          {error && <p className="full login-error" role="alert">{error}</p>}
          {fields.map((f) => {
            const cls = f.full || f.type === 'textarea' || f.type === 'list' || f.type === 'image' ? 'full' : ''
            if (f.type === 'checkbox') return <label key={f.name} className="check"><input type="checkbox" checked={!!form[f.name]} onChange={(e) => set(f.name, e.target.checked)} />{f.label}</label>
            if (f.type === 'image') return <div key={f.name} className={`image-field-wrap ${cls}`}><ImageUploadField label={f.label} value={form[f.name]} required={f.required} onChange={value => set(f.name, value)} /></div>
            return (
              <label key={f.name} className={cls}>{f.label}{f.type === 'list' && ' (comma separated)'}
                {f.type === 'textarea' ? <textarea rows="4" value={form[f.name]} onChange={(e) => set(f.name, e.target.value)} />
                  : f.type === 'select' ? <select value={form[f.name]} onChange={(e) => set(f.name, e.target.value)}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  : <input type={f.type === 'number' ? 'number' : 'text'} value={form[f.name]} onChange={(e) => set(f.name, e.target.value)} required={f.required} />}
              </label>
            )
          })}
          <div className="full form-actions"><Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save"}</Button><Button type="button" variant="secondary" onClick={() => setEditing(null)}>Cancel</Button></div>
        </form>
      </>
    )
  }

  const rows = sortBy ? [...collection.items].sort((a, b) => Number(a[sortBy]||0) - Number(b[sortBy]||0)) : collection.items
  return (
    <>
      <div className="dash-head"><h1>{title}</h1><Button onClick={() => open('new')}>Add New {singular}</Button></div>
      <div className="surface table-wrap">
        {collection.loading && <p className="empty" style={{padding:"1rem"}}>Loading…</p>}
        {collection.error && <p className="login-error" role="alert">{collection.error}</p>}
        {!collection.loading && rows.length === 0 ? <p className="empty" style={{ padding: '1.5rem' }}>No {title.toLowerCase()} yet.</p> : (
          <table className="table">
            <thead><tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}<th>Actions</th></tr></thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.id}>
                  {columns.map((c) => <td key={c.key} data-label={c.label}>{c.render ? c.render(item) : item[c.key]}</td>)}
                  <td data-label="Actions"><div className="row-actions">
                    <button className="small-btn" onClick={() => open(item)}>Edit</button>
                    <button className="small-btn danger" onClick={() => window.confirm('Delete this item?') && collection.remove(item.id).catch((err) => window.alert(err.message))}>Delete</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
