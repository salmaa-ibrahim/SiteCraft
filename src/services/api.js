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
export async function uploadMedia(file) {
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
