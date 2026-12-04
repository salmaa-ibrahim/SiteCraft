
const API_URL = import.meta.env.VITE_API_URL || ''

function apiPath(path) {
  return `${API_URL}${path}`
}

async function request(path, options = {}) {
  const response = await fetch(apiPath(path), {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Request failed.')
  }

  return data
}

export async function submitLead(lead) {
  const data = await request('/api/leads', {
    method: 'POST',
    body: JSON.stringify(lead),
  })

  return data
}

function adminHeaders() {
  const token = sessionStorage.getItem('sitecraft-admin-token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function getLeads() {
  const data = await request('/api/leads', { headers: adminHeaders() })
  return data.leads || []
}

export async function createLead(lead) {
  const data = await request('/api/leads', {
    method: 'POST',
    body: JSON.stringify(lead),
  })
  return data.lead
}

export async function updateLead(lead) {
  const data = await request(`/api/leads/${lead.id}`, {
    method: 'PUT',
    headers: adminHeaders(),
    body: JSON.stringify(lead),
  })

  return data.lead
}

export async function deleteLead(id) {
  await request(`/api/leads/${id}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  })
}
