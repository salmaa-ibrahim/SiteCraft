// Frontend-only demo authentication.
// IMPORTANT: This is not secure production authentication. Replace with Supabase,
// Firebase, or a backend before using real customer/admin data.
const KEY = 'sitecraft-auth-session'

const ADMIN_EMAIL = 'semsemaa127@gmail.com'
const ADMIN_PASSWORD = '123456789'

export async function login(email, password) {
  await new Promise((r) => setTimeout(r, 350))

  const normalizedEmail = email.trim().toLowerCase()

  if (!normalizedEmail.includes('@')) {
    throw new Error('Please enter a valid email address.')
  }

  // Admin credentials are intentionally fixed for this frontend/demo version.
  if (normalizedEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const session = { email: ADMIN_EMAIL, name: 'Salma', role: 'admin' }
    sessionStorage.setItem(KEY, JSON.stringify(session))
    return session
  }

  // Customers can use the account area with a local demo session.
  if (password.length >= 6) {
    const session = { email: normalizedEmail, name: normalizedEmail.split('@')[0], role: 'customer' }
    sessionStorage.setItem(KEY, JSON.stringify(session))
    return session
  }

  throw new Error('Incorrect email or password. Customer passwords must be at least 6 characters.')
}

export function logout() {
  sessionStorage.removeItem(KEY)
}

export function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY))
  } catch {
    return null
  }
}

export function isAdminSession() {
  return getSession()?.role === 'admin'
}
