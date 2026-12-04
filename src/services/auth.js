
const KEY = 'sitecraft-auth-session'
const TOKEN_KEY = 'sitecraft-admin-token'
const API_URL = import.meta.env.VITE_API_URL || ''

export async function login(email, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Incorrect admin email or password.')
  }

  sessionStorage.setItem(KEY, JSON.stringify(data.session))
  sessionStorage.setItem(TOKEN_KEY, data.token)

  return data.session
}

export function logout() {
  sessionStorage.removeItem(KEY)
  sessionStorage.removeItem(TOKEN_KEY)
}

export function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY))
  } catch {
    return null
  }
}

export function isAdminSession() {
  return getSession()?.role === 'admin' && !!sessionStorage.getItem(TOKEN_KEY)
}
