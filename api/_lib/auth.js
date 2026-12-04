
import { createHmac, timingSafeEqual } from 'node:crypto'

const TOKEN_TTL_SECONDS = 60 * 60 * 24

function base64url(value) {
  return Buffer.from(value).toString('base64url')
}

function decode(value) {
  return Buffer.from(value, 'base64url').toString('utf8')
}

function sign(input) {
  return createHmac('sha256', process.env.ADMIN_AUTH_SECRET || '')
    .update(input)
    .digest('base64url')
}

export function createAdminToken(email) {
  const payload = {
    email,
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS,
  }

  const encoded = base64url(JSON.stringify(payload))
  return `${encoded}.${sign(encoded)}`
}

export function verifyAdminToken(token) {
  if (!token || !process.env.ADMIN_AUTH_SECRET) return null

  const [encoded, signature] = token.split('.')
  if (!encoded || !signature) return null

  const expected = sign(encoded)

  try {
    if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null
  } catch {
    return null
  }

  try {
    const payload = JSON.parse(decode(encoded))
    if (payload.role !== 'admin' || !payload.email || payload.exp < Math.floor(Date.now() / 1000)) {
      return null
    }
    return payload
  } catch {
    return null
  }
}

export function requireAdmin(req) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  const session = verifyAdminToken(token)

  if (!session) {
    const error = new Error('Unauthorized')
    error.status = 401
    throw error
  }

  return session
}
