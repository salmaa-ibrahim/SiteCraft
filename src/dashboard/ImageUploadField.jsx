import { useRef, useState } from 'react'
import { uploadMedia } from '../services/api.js'

export default function ImageUploadField({ label, value = '', onChange, required = false }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function chooseFile(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.')
      event.target.value = ''
      return
    }
    setBusy(true)
    try {
      const result = await uploadMedia(file)
      const url = result?.item?.url || result?.url
      if (!url) throw new Error('The image uploaded, but no image URL was returned.')
      onChange(url)
    } catch (err) {
      setError(err.message || 'Image upload failed. Please try again.')
    } finally {
      setBusy(false)
      event.target.value = ''
    }
  }

  return <div className="image-upload-field">
    <label className="image-upload-label">{label}{required ? ' *' : ''}</label>
    <div className="image-upload-controls">
      <input
        type="text"
        value={value || ''}
        onChange={event => onChange(event.target.value)}
        placeholder="Image URL (or upload an image below)"
        required={required}
      />
      <button type="button" className="small-btn" onClick={() => input.current?.click()} disabled={busy}>
        {busy ? 'Uploading…' : 'Choose image'}
      </button>
      <input ref={input} type="file" accept="image/*" hidden onChange={chooseFile} />
    </div>
    {error && <p className="login-error" role="alert">{error}</p>}
    {value && <div className="image-upload-preview"><img src={value} alt="Selected image preview" onError={event => { event.currentTarget.style.display = 'none' }} /><button type="button" className="small-btn danger" onClick={() => onChange('')}>Remove image</button></div>}
    <small className="image-upload-hint">Choose an image from your phone or computer, or paste an image URL.</small>
  </div>
}
