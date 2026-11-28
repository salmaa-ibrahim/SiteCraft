import { useState } from 'react'
import Button from '../components/Button/Button.jsx'
import './Dashboard.css'

// Generic grouped form. sections: [{ key, title, fields: [{ name, label, textarea? }] }]
// values: { [sectionKey]: { [fieldName]: string } }
export default function SettingsForm({ title, sections, values, onSave }) {
  const [draft, setDraft] = useState(values)
  const [saved, setSaved] = useState(false)
  const change = (section, name, v) => { setSaved(false); setDraft({ ...draft, [section]: { ...draft[section], [name]: v } }) }

  return (
    <>
      <div className="dash-head"><h1>{title}</h1></div>
      <form onSubmit={(e) => { e.preventDefault(); onSave(draft); setSaved(true) }}>
        {sections.map((s) => (
          <section key={s.key} className="surface" style={{ marginBottom: '1rem' }}>
            <h2 style={{ padding: '1.25rem 1.75rem 0', fontSize: '1.15rem', margin: 0 }}>{s.title}</h2>
            <div className="form-grid">
              {s.fields.map((f) => (
                <label key={f.name} className={f.textarea ? 'full' : ''}>{f.label}
                  {f.textarea
                    ? <textarea rows="3" value={draft[s.key][f.name] ?? ''} onChange={(e) => change(s.key, f.name, e.target.value)} />
                    : <input type="text" value={draft[s.key][f.name] ?? ''} onChange={(e) => change(s.key, f.name, e.target.value)} />}
                </label>
              ))}
            </div>
          </section>
        ))}
        <div className="form-actions"><Button type="submit">Save changes</Button>{saved && <span className="saved-note" role="status">Saved (demo data only)</span>}</div>
      </form>
    </>
  )
}
