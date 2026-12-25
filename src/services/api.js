const API_URL = import.meta.env.VITE_API_URL || ''

async function request(path, options={}) {
  const response = await fetch(`${API_URL}/api/${path}`, {
    credentials: 'include',
    ...options,
    headers: { ...(options.body instanceof FormData ? {} : {'Content-Type':'application/json'}), ...(options.headers||{}) },
  })
  const data = await response.json().catch(()=>({}))
  if(response.status===401 && (path.startsWith('admin/') || path==='settings')) {
    window.dispatchEvent(new Event('sitecraft:session-expired'))
  }
  if(!response.ok) {
    const error=new Error(data.error || `Request failed (${response.status})`)
    error.status=response.status
    throw error
  }
  return data
}
const json=(value)=>JSON.stringify(value)
export const api = {
  get: (path)=>request(path),
  post: (path,value)=>request(path,{method:'POST',body:json(value)}),
  put: (path,value)=>request(path,{method:'PUT',body:json(value)}),
  patch: (path,value)=>request(path,{method:'PATCH',body:json(value)}),
  delete: (path)=>request(path,{method:'DELETE'}),
}
export async function submitLead(lead) {
  return api.post('leads',{...lead,interest:lead.interest||lead.need})
}
async function prepareImageForUpload(file) {
  // Keep small images unchanged. Large phone photos are resized/compressed so
  // they fit safely within the serverless API request-size limit.
  if (file.size <= 2 * 1024 * 1024) return file
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
    throw new Error('This image is too large. Please upload an image smaller than 2 MB.')
  }
  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('This image format cannot be processed by the browser. Please use JPG, PNG, or WebP.')
  }
  try {
    const maxSide = 1920
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const context = canvas.getContext('2d')
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.82))
    if (!blob) throw new Error('Could not optimize this image. Please try another image.')
    if (blob.size > 2 * 1024 * 1024) throw new Error('Image is still too large after compression. Please choose a smaller image.')
    const baseName = file.name.replace(/\.[^.]+$/, '') || 'image'
    return new File([blob], `${baseName}.webp`, { type: 'image/webp' })
  } finally {
    bitmap.close?.()
  }
}

export async function uploadMedia(originalFile) {
  const file = await prepareImageForUpload(originalFile)
  const data=await new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(new Error('Could not read image file.'))
    reader.readAsDataURL(file)
  })
  const result=await api.post('media/upload',{name:file.name,contentType:file.type,data})
  window.dispatchEvent(new Event('sitecraft:content-updated'))
  return result
}
