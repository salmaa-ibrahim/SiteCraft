import { useEffect, useState } from 'react'
import Button from '../components/Button/Button.jsx'
import ImageUploadField from './ImageUploadField.jsx'
import './Dashboard.css'
export default function SettingsForm({ title, sections, values, onSave, saving=false, error='' }) {
  const [draft,setDraft]=useState(values||{})
  const [saved,setSaved]=useState(false)
  const [busy,setBusy]=useState(false)
  const [localError,setLocalError]=useState('')
  useEffect(()=>setDraft(values||{}),[values])
  const change=(section,name,v)=>{setSaved(false);setDraft(old=>({...old,[section]:{...(old[section]||{}),[name]:v}}))}
  async function submit(e){e.preventDefault();setBusy(true);setSaved(false);setLocalError('');try{await onSave(draft);setSaved(true)}catch(err){setLocalError(err.message||'Could not save changes.')}finally{setBusy(false)}}
  return <>
    <div className="dash-head"><h1>{title}</h1></div>
    {(error||localError)&&<p className="login-error" role="alert">{error||localError}</p>}
    <form onSubmit={submit}>
      {sections.map(s=><section key={s.key} className="surface" style={{marginBottom:'1rem'}}>
        <h2 style={{padding:'1.25rem 1.75rem 0',fontSize:'1.15rem',margin:0}}>{s.title}</h2>
        <div className="form-grid">{s.fields.map(f=>f.type === 'image'
          ? <div key={f.name} className="image-field-wrap full"><ImageUploadField label={f.label} value={draft?.[s.key]?.[f.name]??''} onChange={value=>change(s.key,f.name,value)} /></div>
          : <label key={f.name} className={f.textarea?'full':''}>{f.label}
            {f.textarea?<textarea rows="3" value={draft?.[s.key]?.[f.name]??''} onChange={e=>change(s.key,f.name,e.target.value)}/>:<input type="text" value={draft?.[s.key]?.[f.name]??''} onChange={e=>change(s.key,f.name,e.target.value)}/>}
          </label>
        )}</div>
      </section>)}
      <div className="form-actions"><Button type="submit" disabled={busy||saving}>{busy||saving?'Saving…':'Save changes'}</Button>{saved&&<span className="saved-note" role="status">Changes saved to database.</span>}</div>
    </form>
  </>
}
